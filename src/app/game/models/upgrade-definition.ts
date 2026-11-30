import { TowerStat } from "./tower-stats"

export type UpgradeAmount = number | 'max'

export interface UpgradeQuote {
    quantity: number
    cost: number
}

export type UpgradeId = 
    | 'damage'
    | 'attack-speed'
    | 'attack-range'
    | 'max-health'

export interface UpgradeDefinition {
    id: UpgradeId
    name: string
    stat: TowerStat
    baseCost: number
    costMultiplier: number
    increment: number
}