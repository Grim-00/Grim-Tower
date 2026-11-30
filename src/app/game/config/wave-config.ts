import { EnemyStats } from "../models/enemy-stats"
import { BASIC_ENEMY_STATS } from "./enemy-config"

export class WaveConfig {

    public static getEnemyCount(wave: number): number {
        return Math.min(100, 5 + (wave - 1) * 2)
    }

    public static getSpawnInterval(wave: number): number {
        return Math.max(0.25, 1.5 * Math.pow(0.97, wave - 1))
    }

    public static getEnemyStats(wave: number): EnemyStats {
        const level = wave - 1

        return {
            maxHealth: Math.round(BASIC_ENEMY_STATS.maxHealth * Math.pow(1.12, level)),

            damage: Math.round(BASIC_ENEMY_STATS.damage * Math.pow(1.08, level)),

            speed: Math.min(100, BASIC_ENEMY_STATS.speed + level * 0.5),

            radius: BASIC_ENEMY_STATS.radius,

            reward: Math.round(BASIC_ENEMY_STATS.reward * Math.pow(1.05, level))
        }
    }
}