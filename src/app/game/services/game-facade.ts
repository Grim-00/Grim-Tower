import { computed, inject, Injectable, NgZone, OnDestroy, signal } from "@angular/core";
import { GameEngine } from "../core/game-engine";
import { Wallet } from "../economy/wallet";
import { GameSnapshot } from "../models/upgrade-snapshot";
import { UpgradeAmount, UpgradeId } from "../models/upgrade-definition";

@Injectable({ providedIn: 'root' })
export class GameFacade implements OnDestroy {

    private readonly zone = inject(NgZone)

    private engine: GameEngine | null = null
    private canvas: HTMLCanvasElement | null = null
    private uiTimer: ReturnType<typeof setInterval> | null = null

    private readonly manaOrbWallet = new Wallet()

    //private
    private readonly _snapshot = signal<GameSnapshot | null>(null)
    private readonly _buyAmount = signal<UpgradeAmount>(1)

    //public
    public readonly snapshot = this._snapshot.asReadonly()
    public readonly buyAmount = this._buyAmount.asReadonly()

    //computed
    public readonly energy = computed(
        () => this.snapshot()?.energy ?? 0
    )

    public readonly manaOrbs = computed(
        () => this.snapshot()?.manaOrbs ?? 0
    )

    public readonly wave = computed(
        () => this.snapshot()?.wave ?? 1
    )

    public readonly upgrades = computed(
        () => this.snapshot()?.upgrades ?? []
    )

    public readonly runState = computed(
        () => this.snapshot()?.runState ?? 'idle'
    )

    public readonly healthPercentage = computed(() => {
        const snapshot = this.snapshot()

        if (!snapshot || snapshot.maxHealth <= 0) return 0

        return Math.max(0, Math.min(100, snapshot.health / snapshot.maxHealth * 100))
    })

    public attachCanvas(canvas: HTMLCanvasElement): void {
        if (this.canvas === canvas && this.engine) return

        this.releaseEngine()

        this.canvas = canvas

        this.createRun()

        this.zone.runOutsideAngular(() => {
            this.uiTimer = setInterval(() => {
                this.refreshSnapshot()
            }, 100)
        })
    }

    

    private createRun(): void {
        if(!this.canvas) return

        this.engine?.dispose()

        this.engine = new GameEngine(this.canvas, this.manaOrbWallet)

        this._buyAmount.set(1)

        this.zone.runOutsideAngular(() => {
            this.engine?.start()
        })

        this.refreshSnapshot()
    }

    private refreshSnapshot() {
        const snapshot = this.engine ? this.engine.getSnapshot(this._buyAmount()) : null

        this.zone.run(() => {
            this._snapshot.set(snapshot)
        })
    }

    public setBuyAmount(amount: UpgradeAmount): void {
        this._buyAmount.set(amount)

        this.refreshSnapshot()
    }

    public buyUpgrade(id: UpgradeId): number {
        const purchased = this.engine?.buyUpgrade(id, this._buyAmount()) ?? 0

        this.refreshSnapshot()

        return purchased
    }

    public togglePause(): void {
        if(!this.engine) return

        if(this.engine.runState === 'running') {
            this.engine.pause()
        } else if(this.engine.runState === 'paused') {
            this.engine.resume()
        }

        this.refreshSnapshot()
    }

    public restartRun(): void {
        if(this.engine?.runState !== 'defeat') return

        this.createRun()
    }

    private releaseEngine() {
        if(this.uiTimer !== null) {
            clearInterval(this.uiTimer)
            this.uiTimer = null
        }

        this.engine?.dispose()

        this.engine = null
        this.canvas = null
        this._snapshot.set(null)
    }

    public detatchCanvas(canvas: HTMLCanvasElement): void {
        if(this.canvas !== canvas) return

        this.releaseEngine()
    }

    ngOnDestroy(): void {
        this.releaseEngine()
    }

}


