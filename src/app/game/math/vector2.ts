/**
 * Represents a mutable two-dimensional vector with x and y components.
 *
 * @remarks
 * Can represent a position, direction, or displacement in 2D space.
 * Methods that modify components return the same instance for chaining.
 * Use `cpy()` to create an independent copy before modifying a vector.
 */
export class Vector2 {
    /**
     * Creates a vector with the specified components, defaulting to the zero vector.
     *
     * @param x - The horizontal component. Defaults to 0.
     * @param y - The vertical component. Defaults to 0.
     */
    constructor(
        public x: number = 0,
        public y: number = 0
    ) { }

    /**
     * Replaces both components of this vector.
     *
     * @param x - The new horizontal component.
     * @param y - The new vertical component.
     * @returns This vector after modification.
     */
    public set(x: number, y: number): Vector2 {
        this.x = x
        this.y = y

        return this
    }

    /**
     * Adds another vector to this vector component by component.
     *
     * @param vector - The vector to add.
     * @returns This vector after modification.
     */
    public add(vector: Vector2): Vector2 {
        this.x += vector.x
        this.y += vector.y

        return this
    }

    /**
     * Subtracts another vector from this vector component by component.
     *
     * @param vector - The vector to subtract.
     * @returns This vector after modification.
     */
    public sub(vector: Vector2): Vector2 {
        this.x -= vector.x
        this.y -= vector.y

        return this
    }

    /**
     * Multiplies both components of this vector by a scalar.
     *
     * @param scalar - The scale factor to apply.
     * @returns This vector after modification.
     */
    public scl(scalar: number): Vector2 {
        this.x *= scalar
        this.y *= scalar

        return this
    }

    /**
     * Calculates the Euclidean length (magnitude) of this vector.
     *
     * @returns The distance from the origin to this vector's coordinates.
     */
    public len(): number {
        return Math.hypot(this.x, this.y)
    }

    /**
     * Normalizes this vector to unit length while preserving its direction.
     * A zero vector remains unchanged.
     *
     * @returns This vector after normalization.
     */
    public nor(): Vector2 {
        const length = this.len()

        if (length > 0) {
            this.x /= length
            this.y /= length

        }

        return this
    }

    /**
     * Calculates the Euclidean distance between this vector and another,
     * treating both as points in 2D space.
     *
     * @param vector - The point to measure the distance to.
     * @returns The non-negative distance between the two points.
     */
    public dst(vector: Vector2): number {
        return Math.hypot(vector.x - this.x, vector.y - this.y)
    }

    public dst2(vector: Vector2): number {
        const dx = vector.x - this.x
        const dy = vector.y - this.y

        return dx * dx + dy * dy
    }

    /**
     * Creates an independent copy of this vector.
     *
     * @returns A new vector with the same components.
     */
    public cpy(): Vector2 {
        return new Vector2(this.x, this.y)
    }
}
