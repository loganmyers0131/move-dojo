import type { QuestionField } from '../types/card'

export function normalize(value: string, field: QuestionField): string {
    let val = value.trim().toLowerCase().replace(/\s+/g, '')   // remove whitespace and normalize the case
    // depending on the field, normalize it into a simpler result so the grader isn't so strict
    if (field == 'startup') val = val.replace(/^i/, '')
    if (field == 'name') val = val.replace(/^\+/, '')
    // TODO! add more field checks and replaces
    return val
}

export function isCorrect(given: string, expected: string, field: QuestionField): boolean {
    return normalize(given, field) === normalize(expected, field)
}
