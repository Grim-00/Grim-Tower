import { Runstate } from "./run-state";
import { UpgradeId } from "./upgrade-definition";
import { WaveState } from "./wave-state";

export interface UpgradeSnapshot {
    id: UpgradeId
    name: string
    level: number

    currentValue: number
    nextValue: number

    nextCost: number | null

    purchaseQuantity: number
    purchaseCost: number

    canBuy: boolean
}

export interface GameSnapshot {
    runState: Runstate

    wave: number
    waveState: WaveState
    remainingPreparation: number

    kills: number

    energy: number
    manaOrbs: number
    manaOrbsEarned: number

    health: number
    maxHealth: number

    damage: number
    attackSpeed: number
    attackRange: number

    upgrades: UpgradeSnapshot[]
}