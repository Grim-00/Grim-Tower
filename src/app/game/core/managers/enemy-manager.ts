import { BASIC_ENEMY_STATS } from "../../config/enemy-config";
import { Vector2 } from "../../math/vector2";
import { EnemyStats } from "../../models/enemy-stats";
import { Enemy } from "../entities/enemy";
import { Tower } from "../entities/tower";

export class EnemyManager {
    private enemies: Enemy[] = []

    constructor(
        private readonly tower: Tower
    ) { }

    public update(): void {
        for (const enemy of this.enemies) {
            enemy.update()
        }

        this.removeInactive()
    }

    public draw(ctx: CanvasRenderingContext2D): void {
        for (const enemy of this.enemies) {
            enemy.draw(ctx)
        }
    }

    public clear(): void {
        this.enemies = []
    }

    public spawn(x: number, y: number, stats: EnemyStats = BASIC_ENEMY_STATS): void {
        const enemy = new Enemy(x, y, this.tower, stats)
        this.enemies.push(enemy)
    }

    public spawnRandom(width: number, height: number, stats: EnemyStats = BASIC_ENEMY_STATS): void {
        const margin = stats.radius + 18
        const side = Math.floor(Math.random() * 4)

        let x = 0
        let y = 0

        switch (side) {
            case 0: //top
                x = Math.random() * width
                y = -margin
                break
            case 1: //right
                x = width + margin
                y = Math.random() * height
                break
            case 2: //bottom
                x = Math.random() * width
                y = height + margin
                break
            case 3: //left
                x = -margin
                y = Math.random() * height
                break
        }

        this.spawn(x, y, stats)
    }

    public findClosestEnemy(position: Vector2, range: number): Enemy | null {
        let closestEnemy: Enemy | null = null
        let closestDistance = range * range

        for (const enemy of this.enemies) {

            if(!enemy.active) continue

            const distance = position.dst2(enemy.position)

            if(distance <= closestDistance) {
                closestEnemy = enemy
                closestDistance = distance
            }
        }

        return closestEnemy
    }

    public get count(): number {
        return this.enemies.length
    }

    public get activeEnemies(): readonly Enemy[] {
        return this.enemies
    }

    public removeInactive(): void {
        this.enemies = this.enemies.filter(enemy => enemy.active)
    }


}