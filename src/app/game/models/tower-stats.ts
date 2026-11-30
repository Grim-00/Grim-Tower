export interface TowerStats {
    maxHealth: number
    damage: number
    attackSpeed: number
    attackRange: number
    projectileSpeed: number
}

export type TowerStat = keyof TowerStats