import { UPGRADE_DEFINITIONS } from "../../config/upgrade-config";
import { UpgradeAmount, UpgradeId, UpgradeQuote } from "../../models/upgrade-definition";
import { UpgradeSnapshot } from "../../models/upgrade-snapshot";
import { EconomySystem } from "../../systems/economy-system";
import { Tower } from "../entities/tower";

export class UpgradeManager {
    private readonly levels: Record<UpgradeId, number> = {
        'damage': 0,
        'attack-speed': 0,
        'attack-range': 0,
        'max-health': 0
    }

    constructor(
        private readonly tower: Tower,
        private readonly economySystem: EconomySystem
    ) { }

    public getLevel(id: UpgradeId): number {
        return this.levels[id]
    }

    public getCost(id: UpgradeId, level: number = this.getLevel(id)): number | null {
        const definition = UPGRADE_DEFINITIONS[id]

        const cost = Math.ceil(definition.baseCost * Math.pow(definition.costMultiplier, level))

        return Number.isSafeInteger(cost) && cost > 0 ? cost : null
    }

    public getBonus(id: UpgradeId): number {
        const definition = UPGRADE_DEFINITIONS[id]

        return this.getLevel(id) * definition.increment
    }

    public canAfford(id: UpgradeId): boolean {
        const cost = this.getCost(id)

        if (cost === null) return false

        return this.economySystem.canAffordRunUpgrade(cost)
    }

    public getQuote(id: UpgradeId, amount: UpgradeAmount): UpgradeQuote {
        if (amount !== 'max' && (!Number.isSafeInteger(amount) || amount < 0)) {
            return { cost: 0, quantity: 0 }
        }

        const limit = amount === 'max' ? Infinity : amount

        const currentLevel = this.getLevel(id)

        let remainingEnergy = this.economySystem.energy

        let quantity = 0
        let totalCost = 0

        while(quantity < limit) {
            const cost = this.getCost(id, currentLevel + quantity)

            if(cost === null || cost > remainingEnergy) break

            remainingEnergy -= cost
            totalCost += cost

            quantity++
        }

        return {
            quantity,
            cost: totalCost
        }
    }

    public buy(id: UpgradeId): boolean {
        return this.buyMany(id, 1) === 1

    }

    public buyMany(id: UpgradeId, amount: UpgradeAmount): number {
        
        const quote = this.getQuote(id, amount)

        if(quote.quantity === 0) return 0

        if(!this.economySystem.trySpendEnergy(quote.cost)) return 0
        
        this.levels[id] += quote.quantity

        const definition = UPGRADE_DEFINITIONS[id]

        this.tower.setRunBonus(definition.stat, this.getBonus(id))

        return quote.quantity
    }

    public getSnapshots(amount: UpgradeAmount): UpgradeSnapshot[] {
        return Object.values(UPGRADE_DEFINITIONS).map(definition => {
            const id = definition.id

            const quote = this.getQuote(id, amount)

            const currentValue = this.tower.getStat(definition.stat)

            return {
                id,
                name: definition.name,
                level: this.getLevel(id),
                currentValue,

                nextValue: currentValue + definition.increment * quote.quantity,
                nextCost: this.getCost(id),

                purchaseQuantity: quote.quantity,
                purchaseCost: quote.cost,
                canBuy: quote.quantity > 0
            }
        })
    }

}