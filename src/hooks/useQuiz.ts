import { useMemo, useState } from 'react'
import type { Move } from '../types/move'
import type { CardState } from '../types/card'
import { syncCards, cardKey } from '../engine/cards'
import { loadCards, saveCards } from '../engine/storage'
import { pickNextDue } from '../engine/quiz'
import { isCorrect } from '../engine/answer'
import { review } from '../engine/leitner'

export interface Result {
    correct: boolean
    given: string
    expected: string
}

export function useQuiz(moves: Move[]) {
    const moveById = useMemo(() => new Map(moves.map((m) => [m.id, m])), [moves])
    const [cards, setCards] = useState<CardState[]>(() => syncCards(moves, loadCards()))
    // Using the current state because otherwise the card would be swapped immediately after submission
    const [current, setCurrent] = useState<CardState | undefined>(() => pickNextDue(cards, new Date()))
    const [result, setResult] = useState<Result | null>(null)
    const move = current ? moveById.get(current.moveId) : undefined

    function submit(given: string) {
        if (!current || !move) return
        const expected = move[current.field] ?? ''
        const correct = isCorrect(given, expected, current.field)
        const updated = review(current, correct, new Date())
        const key = cardKey(current.moveId, current.field)
        const next = cards.map((c) =>
            cardKey(c.moveId, c.field) === key ? updated : c
        )
        setCards(next)
        saveCards(next)
        setResult({ correct, given, expected })
    }

    function advance() {
        setResult(null)
        setCurrent(pickNextDue(cards, new Date()))
    }

    return { current, move, result, submit, advance }
}
