import { WaveConfig } from "../../config/wave-config"
import { EventBus } from "../../events/event-bus"
import { GameEventMap } from "../../events/game-event-map"
import { EnemyStats } from "../../models/enemy-stats"
import { WaveState } from "../../models/wave-state"
import { GameTime } from "../game-time"
import { EnemyManager } from "./enemy-manager"

export class WaveManager {

    private _wave: number = 1

    private _state: WaveState = 'preparation'

    private readonly preparationDuration = 5

    private preparationTimer = this.preparationDuration

    private spawnTimer: number = 0
    private spawnInterval: number = 1.5

    private enemiesToSpawn: number = 0
    private spawnedEnemies: number = 0

    private enemyStats: EnemyStats = WaveConfig.getEnemyStats(1)

    constructor(
        private readonly enemyManager: EnemyManager,
        private readonly worldWidth: number,
        private readonly worldHeight: number,
        private readonly eventBus: EventBus<GameEventMap>
    ) { }

    public update(): void {
        switch (this._state) {
            case 'preparation':
                this.updatePreparation()
                break
            case 'spawning':
                this.updateSpawning()
                break
        }
    }

    private updatePreparation(): void {
        this.preparationTimer = Math.max(0, this.preparationTimer - GameTime.delta)

        if (this.preparationTimer <= 0) {
            this.startSpawning()
        }
    }

    private updateSpawning(): void {
        this.spawnTimer += GameTime.delta

        while (this.spawnTimer >= this.spawnInterval && this.spawnedEnemies < this.enemiesToSpawn) {
            this.enemyManager.spawnRandom(this.worldWidth, this.worldHeight, this.enemyStats)

            this.spawnedEnemies++

            this.spawnTimer -= this.spawnInterval
        }

        if (this.spawnedEnemies >= this.enemiesToSpawn) {
            this._state = 'preparation'
            this.nextWave()
        }
    }

    private nextWave(): void {
        this._wave++

        this.preparationTimer = this.preparationDuration

        this.spawnedEnemies = 0
        this.enemiesToSpawn = 0

        this.spawnTimer = 0
    }

    private startSpawning(): void {

        this.enemiesToSpawn = WaveConfig.getEnemyCount(this.wave)

        this.enemyStats = WaveConfig.getEnemyStats(this.wave)

        this.spawnInterval = WaveConfig.getSpawnInterval(this.wave)

        this.spawnedEnemies = 0

        this.spawnTimer = this.spawnInterval

        this._state = 'spawning'

        this.eventBus.emit('wave-started', { wave: this._wave })
    }

    public get wave(): number {
        return this._wave
    }

    public get state(): WaveState {
        return this._state
    }

    public get remainingPreparation(): number {
        return this.preparationTimer
    }

    public get remainingToSpawn(): number {
        return this.enemiesToSpawn - this.spawnedEnemies
    }
}