export class Wallet {
    private _balance: number

    constructor(initialBalance: number = 0) {
        this.validateAmount(initialBalance)

        this._balance = initialBalance
    }

    /**
     * Validates the currency amount provided. 
     * @param amount - The amount to validate.
     * @throws Error if the amount is not a safe integer or is negative.
     */
    private validateAmount(amount: number): void {
        if(!Number.isSafeInteger(amount) || amount < 0) {
            throw new Error(`Invalid currency amount: ${amount}`)
        }
    }

    public add(amount: number): void {
        this.validateAmount(amount)

        const newBalance = this._balance + amount

        this.validateAmount(newBalance)

        this._balance = newBalance
    }

    public canAfford(amount: number): boolean {
        this.validateAmount(amount)

        return this._balance >= amount
    }

    public trySpend(amount: number): boolean {
        if(!this.canAfford(amount)) return false
        
        this._balance -= amount

        return true
    }

    public get balance(): number {
        return this._balance
    }

}