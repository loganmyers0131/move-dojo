import type { CardState, QuestionField } from '../types/card'
import { isDue } from './leitner'

// Pick the lowest box first so the less known cards are tested first
export function pickNextDue(cards: CardState[],
                            now: Date,
                            random: () => number = Math.random, // uses a random number so the order of study changes between days
    ): CardState | undefined {
    const due = cards.filter((c) => isDue(c, now))
    if (due.length === 0) return undefined

    const lowestBox = Math.min(...due.map((c) => c.box))
    const pool = due.filter((c) => c.box === lowestBox)

    return pool[Math.floor(random() * pool.length)]
}

export const QUESTION_LABELS: Record<QuestionField, string> = {
    name: 'Name',
    hitLevel: 'Hit Level',
    startup: 'Startup',
    block: 'Frame advantage on block',
    hit: 'Frame advantage on hit',
    counterHit: 'Frame advantage on counter hit',
}

export function filterByFields(cards: CardState[], fields: QuestionField[]): CardState[] {
    return cards.filter((c) => fields.includes(c.field))
}
