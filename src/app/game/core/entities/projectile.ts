import { Vector2 } from "../../math/vector2";
import { GameTime } from "../game-time";
import { GameEntity } from "./game-entity";

export class Projectile extends GameEntity {

    private readonly direction: Vector2

    private speed: number
    private _damage: number

    private remaningLifeTime: number = 3

    private readonly movement = new Vector2()

    constructor(
        origin: Vector2,
        target: Vector2,
        speed: number,
        damage: number
    ) {
        super(origin.x, origin.y, 4)

        this.speed = speed
        this._damage = damage
        this.direction = target.cpy().sub(origin).nor()

    }

    public override update(): void {
        if(!this.active) return

        this.remaningLifeTime -= GameTime.delta

        if(this.remaningLifeTime <= 0) {
            this.destroy()
            return
        }

        this.movement.set(this.direction.x, this.direction.y).scl(this.speed * GameTime.delta)

        this.position.add(this.movement)
    }
    public override draw(ctx: CanvasRenderingContext2D): void {
        ctx.beginPath()
        ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)

        ctx.fillStyle = '#e2f3ff'
        ctx.fill()
    }

    public get damage(): number {
        return this._damage
    }

    
}
