type GameEventListener<T> = (payload: T) => void

type EventListeners<TEvents extends object> = {
    [K in keyof TEvents]?: Set<GameEventListener<TEvents[K]>>
}

export class EventBus<TEvents extends object> {
    private readonly listeners: EventListeners<TEvents> = {}

    public on<K extends keyof TEvents>(event: K, listener: GameEventListener<TEvents[K]>): () => void {
        let eventListeners = this.listeners[event]

        if(!eventListeners) {
            eventListeners = new Set<GameEventListener<TEvents[K]>>()

            this.listeners[event] = eventListeners
        }

        eventListeners.add(listener)

        return () => {
            eventListeners.delete(listener)
        }
    }

    public emit<K extends keyof TEvents>(event: K, payload: TEvents[K]): void {
        const eventListeners = this.listeners[event]

        if(!eventListeners) return

        for(const listener of [...eventListeners]) {
            listener(payload)
        }
    }
}

