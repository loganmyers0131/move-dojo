import type { Move } from '../types/move'
import rawMoves from './moves.json'

// Checks the JSON file before building so that the quiz doesn't break trying to read a bad entry
export const moves: Move[] = rawMoves
