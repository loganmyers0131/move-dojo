import type { CardState } from '../types/card'

// versioned just in case the saves are updated at some points
const KEY = 'move-dojo-cards-v1'

// uses the browsers local storage to save the users cards as JSON
export function loadCards(): CardState[] {
    try {
        const raw = localStorage.getItem(KEY)
        return raw ? (JSON.parse(raw) as CardState[]): []
    } catch {
        return []
    }
}

export function saveCards(cards: CardState[]): void {
    try {
        localStorage.setItem(KEY, JSON.stringify(cards))
    } catch {
        // ignoring errors for now on a failed save because a failed save shouldn't interrupt the app'
    }
}
