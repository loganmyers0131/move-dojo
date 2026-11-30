import type { CardState, QuestionField } from "../types/card"
import type { Move } from "../types/move"

export const FIELDS: QuestionField[] = [
    'name', 'hitLevel', 'startup', 'block', 'hit', 'counterHit',
]

// A card is identified by its ID and field
export function cardKey(moveId: string, field: QuestionField): string {
    return `${moveId}|${field}`
}

// Saved progress of a card always favors the local data and ignores new cards of the same key
export function syncCards(moves: Move[], saved: CardState[]): CardState[] {
    const moveById = new Map(moves.map((m) => [m.id, m]))
    const kept = saved.filter((c) => moveById.get(c.moveId)?.[c.field])

    const existing = new Set(saved.map((c) => cardKey(c.moveId, c.field)))
    const fresh: CardState[] = []

    for (const move of moves) {
        for (const field of FIELDS) {
            if (!move[field]) continue
            if (existing.has(cardKey(move.id, field))) continue
            fresh.push({
                moveId: move.id,
                field,
                box: 1,
                lastReviewed: new Date(0).toISOString(),   // sets the date to a very long time ago so the new card is always due
            })
        }
    }
    return [...kept, ...fresh]
}
