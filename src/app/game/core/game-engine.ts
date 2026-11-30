import { timestamp } from "rxjs"
import { GameTime } from "./game-time"
import { Tower } from "./entities/tower"
import { EnemyManager } from "./managers/enemy-manager"
import { ProjectileManager } from "./managers/projectile-manager"
import { CombatSystem } from "../systems/combat-system"
import { WaveManager } from "./managers/wave-manager"
import { Runstate } from "../models/run-state"
import { EventBus } from "../events/event-bus"
import { GameEventMap } from "../events/game-event-map"
import { EconomySystem } from "../systems/economy-system"
import { Wallet } from "../economy/wallet"
import { UpgradeManager } from "./managers/upgrade-manager"
import { UpgradeAmount, UpgradeId } from "../models/upgrade-definition"
import { GameSnapshot } from "../models/upgrade-snapshot"

/** Manages the game update and rendering loop on a 2D canvas. */
export class GameEngine {
    private readonly ctx: CanvasRenderingContext2D

    private animationFrameId: number | null = null
    private lastTime: number | null = null // Previous frame timestamp
    private running: boolean = false

    //entities
    private readonly tower: Tower

    //managers
    private readonly enemyManager: EnemyManager
    private readonly projectileManager: ProjectileManager
    private readonly waveManager: WaveManager
    private readonly upgradeManager: UpgradeManager

    //systems
    private readonly combatSystem: CombatSystem
    private readonly economySystem: EconomySystem

    //event bus
    private readonly eventBus = new EventBus<GameEventMap>()

    private _runState: Runstate = 'idle'
    private kills = 0

    /**
     * Creates a game engine for the provided canvas.
     *
     * @param canvas - The canvas used to render the game.
     * @throws Error if a 2D rendering context is unavailable.
     */
    constructor(
        private readonly canvas: HTMLCanvasElement,
        permanentWallet: Wallet
    ) {
        const ctx = canvas.getContext('2d')

        if (!ctx) {
            throw new Error('Failed to get canvas context')
        }

        this.ctx = ctx

        this.tower = new Tower(canvas.width / 2, canvas.height / 2)
        this.enemyManager = new EnemyManager(this.tower)
        this.waveManager = new WaveManager(this.enemyManager, canvas.width, canvas.height, this.eventBus)

        this.projectileManager = new ProjectileManager()

        this.combatSystem = new CombatSystem(this.enemyManager, this.projectileManager, this.tower, this.eventBus)
        this.economySystem = new EconomySystem(this.eventBus, permanentWallet)
        this.upgradeManager = new UpgradeManager(this.tower, this.economySystem)

        //! temp
        this.eventBus.on('enemy-killed', (payload) => {
            this.kills++
        })

        this.eventBus.on('wave-started', (payload) => {
            console.log(
                'Wave started:',
                payload.wave
            )
        })
    }

    /**
     * Starts the game loop if it is not already running.
     */
    public start(): void {
        if (this.running) return

        if (this._runState === 'defeat') return

        this._runState = 'running'

        this.running = true
        this.lastTime = null

        GameTime.reset()

        this.animationFrameId = requestAnimationFrame(this.gameLoop)
    }

    /**
     * Stops the game loop and resets its timing state.
     */
    public stop(): void {
        this.running = false

        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId)
            this.animationFrameId = null
        }

        if (this._runState !== 'defeat') {
            this._runState = 'idle'
        }

        this.lastTime = null
        GameTime.reset()
    }

    public dispose(): void {
        this.stop()
        this.economySystem.dispose()
    }

    public buyUpgrade(id: UpgradeId, amount: number | 'max' = 1): number {
        if(this._runState !== 'running') return 0

        return this.upgradeManager.buyMany(id, amount)
    }

    public getSnapshot(amount: UpgradeAmount = 1): GameSnapshot {
        return {
            runState: this._runState,
            
            wave: this.waveManager.wave,
            waveState: this.waveManager.state,

            remainingPreparation: this.waveManager.remainingPreparation,
            kills: this.kills,
            energy: this.economySystem.energy,
            manaOrbs: this.economySystem.manaOrbs,
            manaOrbsEarned: this.economySystem.manaOrbsEarned,

            health: this.tower.health,
            maxHealth: this.tower.maxHealth,

            damage: this.tower.damage,
            attackSpeed: this.tower.attackSpeed,
            attackRange: this.tower.attackRange,

            upgrades: this.upgradeManager.getSnapshots(amount)
        }
    }

    /**
     * Updates timing and game state, renders a frame, and schedules the next frame.
     *
     * @param timestamp - The frame timestamp in milliseconds supplied by requestAnimationFrame.
     */
    private gameLoop = (timestamp: number): void => {
        if (!this.running) return

        const delta = this.lastTime === null
            ? 0
            : (timestamp - this.lastTime) / 1000

        this.lastTime = timestamp
        GameTime.update(delta)

        this.update()
        this.render()

        if (this.running) {
            this.animationFrameId = requestAnimationFrame(this.gameLoop)
        }

    }
    

    /**
     * Updates the game state before rendering each frame.
     */
    private update(): void {
        if (!this.tower.active) return
        if (this._runState !== 'running') return


        this.tower.update()
        this.enemyManager.update()
        this.projectileManager.update()
        this.combatSystem.update()

        this.enemyManager.removeInactive()
        this.projectileManager.removeInactive()

        if (this.tower.active) {
            this.waveManager.update()
        }
        if (!this.tower.active) {
            this._runState = 'defeat'
        }
    }

    public pause(): void {
        if (this._runState === 'running') {
            this._runState = 'paused'
        }
    }

    public resume(): void {
        if (this._runState === 'paused') {
            this._runState = 'running'
        }
    }


    /**
     * Draws the game scene and debug information for the current frame.
     */
    private render(): void {
        this.drawBackground()

        this.tower.draw(this.ctx)
        this.enemyManager.draw(this.ctx)
        this.projectileManager.draw(this.ctx)

        this.drawDebugInfo()
    }

    /**
     * Fills the canvas with the game background color.
     */
    private drawBackground(): void {
        this.ctx.fillStyle = '#1f1e33'

        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)
    }

    /**
     * Displays the frame rate and frame duration on the canvas.
     */
    private drawDebugInfo(): void {
        this.ctx.font = '14px monospace'
        this.ctx.fillStyle = '#ffffff'

        this.ctx.fillText(`FPS: ${GameTime.fps}`, 10, 20)
        this.ctx.fillText(`Delta: ${(GameTime.delta * 1000).toFixed(2)} ms`, 10, 40)
        this.ctx.fillText(
            `HP: ${this.tower.health}/${this.tower.maxHealth}`,
            10,
            60
        );

        this.ctx.fillText(
            `Enemies: ${this.enemyManager.count}`,
            10,
            80
        );

        this.ctx.fillText(
            `Projectiles: ${this.projectileManager.count()}`,
            10,
            100
        );

        this.ctx.fillText(
            `Wave: ${this.waveManager.wave}`,
            10, 120
        )

        this.ctx.fillText(
            `State: ${this.waveManager.state}`,
            10, 140
        )

        if (this.waveManager.state === 'preparation') {

            this.ctx.fillText(
                `Next wave: ${this.waveManager.remainingPreparation.toFixed(1)
                }s`,
                10, 160
            )

        }

        this.ctx.fillText(
            `Kills: ${this.kills}`,
            10,
            180
        )

        this.ctx.fillText(
            `Run currency: ${this.economySystem.energy}`,
            10,
            200
        )

        this.ctx.fillText(
            `Permanent currency: ${this.economySystem.manaOrbs}`,
            10,
            220
        )

        this.ctx.fillText(
            `Permanent earned: ${this.economySystem.manaOrbsEarned}`,
            10,
            240
        )
    }

    public get runState(): Runstate {
        return this._runState
    }

}
