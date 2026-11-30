import { useMemo, useState } from 'react'
import type { Move } from '../types/move'
import type { CardState, QuestionField } from '../types/card'
import { syncCards, cardKey, FIELDS } from '../engine/cards'
import { loadCards, saveCards } from '../engine/storage'
import { pickNextDue, filterByFields } from '../engine/quiz'
import { isCorrect } from '../engine/answer'
import { review } from '../engine/leitner'

export interface Result {
    correct: boolean
    given: string
    expected: string
}

function pickFrom(cards: CardState[], fields: QuestionField[]): CardState | undefined {
    return pickNextDue(filterByFields(cards, fields), new Date())
}

export function useQuiz(moves: Move[]) {
    const moveById = useMemo(() => new Map(moves.map((m) => [m.id, m])), [moves])
    const [cards, setCards] = useState<CardState[]>(() => syncCards(moves, loadCards()))
    const [fields, setFields] = useState<QuestionField[]>(FIELDS)
    // Using the current state because otherwise the card would be swapped immediately after submission
    const [current, setCurrent] = useState<CardState | undefined>(() => pickFrom(cards, fields))
    const [result, setResult] = useState<Result | null>(null)
    const move = current ? moveById.get(current.moveId) : undefined

    function toggleField(field: QuestionField) {
        const next = fields.includes(field) ? fields.filter((f) => f !== field) : [...fields, field]
        setFields(next)
        setResult(null)
        setCurrent(pickFrom(cards, next))
    }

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
        setCurrent(pickFrom(cards, fields))
    }

    return { current, move, result, fields, toggleField, submit, advance }
}
