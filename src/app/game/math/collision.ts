import { GameEntity } from "../core/entities/game-entity";

export class Collision {

    public static circleCircle(a: GameEntity, b: GameEntity): boolean {
        const radius = a.radius + b.radius

        return a.position.dst2(b.position) <= radius * radius
    }

}