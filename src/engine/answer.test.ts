import { describe, it, expect } from "vitest"
import { isCorrect } from "./answer"

// for most of these checks they use examples of improper notation from the Wavu Wiki formatting guide
describe('isCorrect', () => {
    // testing for each startup case
    it.each([
        ['16', 'i16', true],
        [' 13 ', 'i13', true],
        [' 1 2 ', 'i12', true],
        ['i15', 'i15', true],
        ['11', 'i12', false], // incorrect numbers
        ['i10', 'i5', false],
        ['H10', 'i10', false], // incorrect prefix
        ['23~25', 'i23~25', true],
        ['13 29~30', 'i13 i29~30', true],
        ['12', ',i12', true],
    ] as const)('isCorrect(%s, %s, \'startup\') -> %s', (given, expected, result) => {
        expect(isCorrect(given, expected, 'startup')).toBe(result)
    })

    // testing for each block, hit, and counterHit case
    it.each([
        ['+13cg', '+13cg', true],
        ['13cg', '+13cg', true],
        ['13', '+13cg', false], // missing suffix
        [' + 1 3 c g', '+13cg', true],
        ['+12cg', '+13cg', false], // incorrect number
        ['12cg', '+13cg', false],
        ['12', '+13cg', false],
        ['-13c', '-13c', true],
        ['13 29~30', '-13c', false],
        ['-5~14', '-5~+14', true],
        ['20a(11)', '+20a (+11)', true],
        ['13 59a', '+13 +59a', true],
        ['0', '+0', true],
    ] as const)('isCorrect(%s, %s, \'hit\') -> %s', (given, expected, result) => {
        expect(isCorrect(given, expected, 'hit')).toBe(result)
    })

    // testing for each hitLevel case
    it.each([
        ['m', 'm', true],
        ['M', 'm', false],
        ['M', 'M', true],
        [' h ', 'h', true],
        ['m', 'h', false],
    ] as const)('isCorrect(%s, %s, \'block\') -> %s', (given, expected, result) => {
        expect(isCorrect(given, expected, 'hitLevel')).toBe(result)
    })

    // testing for each name case
    it.each([
        ['devils steel pedal', "Devil's Steel Pedal", true],
        ['DEVIL FIST', 'Devil Fist', true],
        ['banana', 'Devil Fist', false],
        ['devil', 'Devil Fist', false],
    ] as const)('isCorrect(%s, %s, \'name\') -> %s', (given, expected, result) => {
        expect(isCorrect(given, expected, 'name')).toBe(result)
    })
})
