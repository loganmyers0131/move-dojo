import { expect, it } from "vitest";
import type { CardState } from "../types/card";
import { filterByFields, pickNextDue } from "./quiz";

const NOW = new Date('2026-11-29T12:00:00.000Z')

const card = (moveId: string, box: CardState['box']): CardState => ({
    moveId, field: 'startup', box, lastReviewed: '2026-01-01T00:00:00.000Z'
})

it('returns undefined when nothing is due', () => {
    expect(pickNextDue([], NOW)).toBeUndefined()
})

it('only picks from the lowest due box', () => {
    const cards = [card('a', 3), card('b', 1), card('c', 1)]
    for (const r of [0, 0.5, 0.99]) {
        expect(pickNextDue(cards, NOW, () => r)?.box).toBe(1)
    }
})

it('uses the random value to choose within the box', () => {
    const cards = [card('a', 1), card('b', 1)]
    expect(pickNextDue(cards, NOW, () => 0)?.moveId).toBe('a')
    expect(pickNextDue(cards, NOW, () => 0.99)?.moveId).toBe('b')
})

it('ignores cards that are not due', () => {
    const notDue = { ...card('a', 1), lastReviewed: NOW.toISOString() }
    const cards = [notDue, card('b', 3)]
    expect(pickNextDue(cards, NOW, () => 0)?.moveId).toBe('b')
})

it('filterByFields keeps only the selected card types', () => {
    const cards: CardState[] = [
        { moveId: 'a', field: 'startup', box: 1, lastReviewed: '2026-01-01T00:00:00.000Z'},
        { moveId: 'a', field: 'block', box: 1, lastReviewed: '2026-01-01T00:00:00.000Z'},
    ]
    expect(filterByFields(cards, ['block']).map((c) => c.field)).toEqual(['block'])
    expect(filterByFields(cards, [])).toEqual([])
})
