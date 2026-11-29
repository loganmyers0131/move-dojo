import type { QuestionField } from '../types/card'

// depending on the field, normalize it into a simpler result so the grader isn't so strict
export function normalize(value: string, field: QuestionField): string {
    let val = value.trim().replace(/\s+/g, '')
    if (field === 'name') {
        return val.toLowerCase().replace(/[^a-z0-9]/g, '')
    }
    if (field !== 'hitLevel') {
        val = val.toLowerCase()
    }

    if (field === 'startup') {
        return val.replace(/^,/, '').replace(/i/g, '') // remove leading commas and number prefix
    }
    return val.replace(/\+/g, '') // default for all other fields
}

export function isCorrect(given: string, expected: string, field: QuestionField): boolean {
    return normalize(given, field) === normalize(expected, field)
}
