import { Vector2 } from "../../math/vector2";
import { Projectile } from "../entities/projectile";

export class ProjectileManager {
    private projectiles: Projectile[] = []

    public spawn(origin: Vector2, target: Vector2, speed: number, damage: number): void {
        const projectile = new Projectile(origin, target, speed, damage)
        this.projectiles.push(projectile)
    }

    public update(): void {
        for (const projectile of this.projectiles) {
            projectile.update()
        }
    }

    public draw(ctx: CanvasRenderingContext2D): void {
        for (const projectile of this.projectiles) {
            if (projectile.active) {
                projectile.draw(ctx)
            }
        }
    }

    public get activeProjectiles(): readonly Projectile[] {
        return this.projectiles
    }

    public removeInactive(): void {
        this.projectiles = this.projectiles.filter(
            projectile => projectile.active
        )
    }

    public clear(): void {
        this.projectiles = []
    }

    public count(): number {
        return this.projectiles.length
    }

}