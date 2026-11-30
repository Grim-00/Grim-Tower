import { Tower } from "../core/entities/tower";
import { EnemyManager } from "../core/managers/enemy-manager";
import { ProjectileManager } from "../core/managers/projectile-manager";
import { EventBus } from "../events/event-bus";
import { GameEventMap } from "../events/game-event-map";
import { Collision } from "../math/collision";

export class CombatSystem {
    constructor(
        private readonly enemyManager: EnemyManager,
        private readonly projectileManager: ProjectileManager,
        private readonly tower: Tower,
        private readonly eventBus: EventBus<GameEventMap>
    ) { }

    public update(): void {
        this.updateCollisions()
        this.updateTowerAttack()
    }

    private updateCollisions(): void {
        for(const projectile of this.projectileManager.activeProjectiles) {
            if(!projectile.active) continue

            for(const enemy of this.enemyManager.activeEnemies) {
                if(!enemy.active) continue

                if(Collision.circleCircle(projectile, enemy)) {
                    enemy.takeDamage(projectile.damage)

                    projectile.destroy()

                    if(!enemy.active) {
                        this.eventBus.emit('enemy-killed', {
                            reward: enemy.reward
                        })
                    }

                    break
                }
            }
        }
    }

    private updateTowerAttack(): void {
        if(!this.tower.canAttack()) return

        const target = this.enemyManager.findClosestEnemy(this.tower.position, this.tower.attackRange)

        if(!target) return

        this.projectileManager.spawn(this.tower.position, target.position, this.tower.projectileSpeed, this.tower.damage)

        this.tower.attack()
    }


}