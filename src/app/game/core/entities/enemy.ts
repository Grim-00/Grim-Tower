import { Vector2 } from "../../math/vector2";
import { EnemyStats } from "../../models/enemy-stats";
import { GameTime } from "../game-time";
import { GameEntity } from "./game-entity";
import { Tower } from "./tower";

export class Enemy extends GameEntity {

    private readonly speed: number
    private readonly damage: number

    private readonly _maxHealth: number
    private _health: number

    private readonly _reward: number


    private readonly direction = new Vector2()


    constructor(
        x: number,
        y: number,
        private readonly target: Tower,
        stats: EnemyStats
    ) {
        super(x, y, 12)

        this.speed = stats.speed
        this.damage = stats.damage

        this._maxHealth = stats.maxHealth
        this._health = stats.maxHealth

        this._reward = stats.reward
    }

    public override update(): void {
        if (!this.active || !this.target.active) return

        const distance = this.position.dst(this.target.position)

        const contactDistance = this.radius + this.target.radius

        const movement = this.speed * GameTime.delta

        const remaningDistance = distance - contactDistance

        if (remaningDistance <= movement) {
            this.attack()
            return
        }

        this.direction
            .set(
                this.target.position.x,
                this.target.position.y
            )
            .sub(this.position)
            .nor()

        this.position.add(this.direction.scl(movement))
    }

    public override draw(ctx: CanvasRenderingContext2D): void {
        ctx.beginPath()
        ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = '#df6666'
        ctx.fill()

        this.drawHealthBar(ctx)
    }

    private attack(): void {
        this.target.takeDamage(this.damage)
        this.destroy()
    }

    public get health(): number {
        return this._health
    }

    public get maxHealth(): number {
        return this._maxHealth
    }

    public get reward(): number {
        return this._reward
    }

    public takeDamage(damage: number): void {
        if (!this.active) return

        this._health = Math.max(0, this._health - damage)

        if (this._health <= 0) {
            this.destroy()
        }
    }

    private drawHealthBar(
        ctx: CanvasRenderingContext2D
    ): void {

        const width = 24;
        const height = 4;

        const x = this.position.x - width / 2;
        const y = this.position.y - this.radius - 8;

        const healthPercentage =
            this.health / this.maxHealth;

        ctx.fillStyle = '#422828';
        ctx.fillRect(x, y, width, height);

        ctx.fillStyle = '#65c98a';
        ctx.fillRect(
            x,
            y,
            width * healthPercentage,
            height
        );
    }

}