import { Vector2 } from "../../math/vector2";

export abstract class GameEntity {

    private _position: Vector2;
    
    private _radius: number;
    
    private _active: boolean = true;
    
    constructor(
        x: number,
        y: number,
        radius: number
    ) {
        this._position = new Vector2(x, y)
        this._radius = radius
    }

    public abstract update(): void

    public abstract draw(ctx: CanvasRenderingContext2D): void

    public destroy(): void {
        this._active = false;
    }

    public get position(): Vector2 {
        return this._position;
    }

    public get radius(): number {
        return this._radius;
    }
   
    public get active(): boolean {
        return this._active;
    }

}