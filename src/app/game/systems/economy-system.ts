import { Wallet } from "../economy/wallet";
import { EventBus } from "../events/event-bus";
import { GameEventMap } from "../events/game-event-map";

export class EconomySystem {

    private readonly runWallet = new Wallet()

    private readonly unsubscribe: () => void

    private _manaOrbsEarned: number = 0

    constructor(
        eventBus: EventBus<GameEventMap>,
        private readonly manaOrbWallet: Wallet
    ) {
        this.unsubscribe = eventBus.on('enemy-killed', (payload) => {
            this.rewardEnemyKill(payload.reward)
        })
    }

    public canAffordRunUpgrade(cost: number): boolean {
        return this.runWallet.canAfford(cost)
    }

    public trySpendEnergy(cost: number): boolean {
        return this.runWallet.trySpend(cost)
    }

    public dispose(): void {
        this.unsubscribe()
    }

    private rewardEnemyKill(reward: number): void {
        this.runWallet.add(reward)
        const manaOrbReward = 1

        this.manaOrbWallet.add(manaOrbReward)

        this._manaOrbsEarned += manaOrbReward
    }

    public get energy(): number {
        return this.runWallet.balance
    }

    public get manaOrbs(): number {
        return this.manaOrbWallet.balance
    }

    public get manaOrbsEarned(): number {
        return this._manaOrbsEarned
    }
}