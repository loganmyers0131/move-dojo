// Kept every field a string because sometimes there is notation like an "i" or "~" to notate special things
export interface Move {
    id: string;
    character: string;
    num?: string;
    name?: string;
    altNames?: string[];
    input: string;
    hitLevel?: string;
    damage?: string;
    range?: string;
    startup: string;
    block: string;
    hit?: string;
    counterHit?: string;
    states?: string;
    recovery: string;
    notes: string;
}
