import { BASIC_TOWER_STATS } from "../../config/tower-config";
import { TowerStat, TowerStats } from "../../models/tower-stats";
import { GameTime } from "../game-time";
import { GameEntity } from "./game-entity";

export class Tower extends GameEntity {

    private attackCooldown: number = 0

    private readonly baseStats: Readonly<TowerStats>

    private readonly runBonuses: Partial<TowerStats> = {}

    private _health: number = 4


    constructor(
        x: number, 
        y: number,
        baseStats: Readonly<TowerStats> = BASIC_TOWER_STATS
    ) {
        super(x, y, 30)
        this.baseStats = { ...baseStats }

        this._health = this.maxHealth
    }

    public override update(): void {
        this.attackCooldown = Math.max(0, this.attackCooldown - GameTime.delta)
    }

    public override draw(ctx: CanvasRenderingContext2D): void {
        this.drawRange(ctx)

        //tower
        ctx.beginPath()
        ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = '#70b5ef'
        ctx.fill()
    }

    public takeDamage(damage: number): void {
        this._health = Math.max(0, this._health - damage)

        if(this._health <= 0) this.destroy()
    }

    public canAttack(): boolean {
        return this.active && this.attackCooldown <= 0
    }

    public attack(): void {
        this.attackCooldown = 1 / this.attackSpeed
    }

    public getStat(stat: TowerStat): number {
        const base = this.baseStats[stat]

        const bonus = this.runBonuses[stat] ?? 0

        return base + bonus
    }

    public setRunBonus(stat: TowerStat, value: number) {
        const previousMaxHealth = this.maxHealth

        this.runBonuses[stat] = value

        if(stat === 'maxHealth' && this.active) {
            const difference = this.maxHealth - previousMaxHealth

            this._health = Math.max(0, Math.min(this.maxHealth, this._health + difference))
        }
    }
    

    private drawRange(ctx: CanvasRenderingContext2D): void {
        ctx.beginPath()

        ctx.arc(this.position.x, this.position.y, this.attackRange, 0, Math.PI * 2)

        ctx.strokeStyle = '#364b63'
        ctx.lineWidth = 1
        ctx.stroke()
    }

    public get maxHealth(): number {
        return this.getStat('maxHealth')
    }

    public get damage(): number {
        return this.getStat('damage')
    }

    public get attackSpeed(): number {
        return this.getStat('attackSpeed')
    }

    public get attackRange(): number {
        return this.getStat('attackRange')
    }

    public get projectileSpeed(): number {
        return this.getStat('projectileSpeed')
    }

    public get health(): number {
        return this._health
    }

}