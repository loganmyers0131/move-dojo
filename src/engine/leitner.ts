import type { CardState } from '../types/card'

const INTERVAL_DAYS = [1, 2, 4, 8, 16]   // Follows the index of the boxes
const DAY_MS = 24 * 60 * 60 * 1000;   // The time in a day in ms

// check if the card is due depending on how long since it was last reviewed
export function isDue(card: CardState, now: Date): boolean {
    const due = new Date(card.lastReviewed).getTime() + INTERVAL_DAYS[card.box - 1] * DAY_MS
    return now.getTime() >= due;
}

// when a card is answered wrong return it to box 1 so that you can re-review it quickly
export function review(card: CardState, correct: boolean, now: Date): CardState {
    const box = correct ? (Math.min(card.box + 1, 5) as CardState['box']) : 1
    return { ...card, box, lastReviewed: now.toISOString() }
}
