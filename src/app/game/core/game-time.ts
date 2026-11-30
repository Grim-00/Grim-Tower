export class GameTime {

    private static readonly MAX_DELTA = 0.05

    private static _delta: number = 0
    private static _fps: number = 0
    

    private static frameCount: number = 0
    private static elapsedTime: number = 0

    public static get delta(): number {
        return GameTime._delta
    }
    
    public static get fps(): number {
        return GameTime._fps
    }
    
    public static update(delta: number): void {
        this._delta = Math.min(delta, this.MAX_DELTA)

        this.frameCount++
        this.elapsedTime += delta

        if (this.elapsedTime >= 1) {
            this._fps = Math.round(this.frameCount / this.elapsedTime)
            this.frameCount = 0
            this.elapsedTime = 0
        }
    }

    public static reset(): void {
        this._delta = 0
        this._fps = 0
        this.frameCount = 0
        this.elapsedTime = 0
    }
}