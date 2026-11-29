import { describe, it, expect } from "vitest"
import { syncCards } from "./cards"
import { isDue } from "./leitner"
import type { Move } from '../types/move'
import type { CardState } from '../types/card'

const NOW = new Date('2026-11-29T12:00:00Z')

function makeMove(overrides: Partial<Move> = {}): Move {
    return {
        id: 'Kazuya-f,F+2',
        character: 'Kazuya',
        num: '54',
        name: 'Devil Fist',
        input: 'f,F+2',
        hitLevel: 'm',
        damage: '20',
        startup: 'i16',
        block: '-9',
        hit: '+13cg',
        recovery: 't51 r35',
        notes: '',
        ...overrides,
    }
}

describe('syncCards', () => {
    it('creates one card per field that has a value', () => {
        const cards = syncCards([makeMove()], [], NOW)
        expect(cards.map((c) => c.field)).toEqual([
            'name', 'hitLevel', 'startup', 'block', 'hit',
        ])
    })

    it('skips fields that are missing or empty', () => {
        const cards = syncCards([makeMove({ hit: '', name: undefined })], [], NOW)
        const fields = cards.map((c) => c.field)
        expect(fields).not.toContain('hit')
        expect(fields).not.toContain('name')
        expect(fields).not.toContain('counterHit')
    })

    it('creates a counterHit card when the move has one', () => {
        const cards = syncCards([makeMove({ counterHit: '+29a(+23)'})], [], NOW)
        expect(cards.map((c) => c.field)).toContain('counterHit')
    })

    it('creates cards for every move', () => {
        const moves = [makeMove(), makeMove({ id: 'Kazuya-f,F+3' })]
        expect(syncCards(moves, [], NOW)).toHaveLength(10)
    })

    it('starts new cards in box 1 and due immediately', () => {
        const cards = syncCards([makeMove()], [], NOW)
        for (const card of cards) {
            expect(card.box).toBe(1)
            expect(isDue(card, NOW)).toBe(true)
        }
    })

    it('does not create duplicates when run twice', () => {
        const one = syncCards([makeMove()], [], NOW)
        const two = syncCards([makeMove()], one, NOW)
        expect(two).toHaveLength(one.length)
    })

    it('keeps the progress of an existing saved card', () => {
        const saved: CardState[] = [
            {
                moveId: 'Kazuya-f,F+2',
                field: 'startup',
                box: 4,
                lastReviewed: '2026-11-20T00:00:00.000Z',
            },
        ]
        const cards = syncCards([makeMove()], saved, NOW)
        const startup = cards.find((c) => c.field === 'startup')
        expect(startup?.box).toBe(4)
        expect(startup?.lastReviewed).toBe('2026-11-20T00:00:00.000Z')
    })

    it('adds cards for a newly added move without touching saved ones', () => {
        const first = syncCards([makeMove()], [], NOW)
        const moves = [makeMove(), makeMove({ id: 'Kazuya-f,F+3' })]
        const result = syncCards(moves, first, NOW)
        expect(result).toHaveLength(10)
        expect(result.slice(0, 5)).toEqual(first)
    })
})
