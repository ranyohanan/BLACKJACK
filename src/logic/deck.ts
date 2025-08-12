import { Card } from '../models/card';

const names: string[] = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const suits: string[] = ["\u2660", "\u2665", "\u2666", "\u2663"]; // "\u2660" = spade , "\u2665" = heart , "\u2666" = diamond , "\u2663" = club

export function createDeck(): Card[] {
    const deck: Card[] = [];
    for (let i = 0; i < 4; i++) {
        for (const name of names) {
            for (const suit of suits) {
                let value: number = parseInt(name);
                if (['J', 'Q', 'K'].includes(name)) {
                    value = 10;
                }
                if (name === 'A') {
                    value = 11;
                }
                const card: Card = {
                    name, suit, value
                }
                deck.push(card);
            }
        }
    }
    return deck;
}

export function shuffleDeck(deck: Card[]): Card[] {
    for (let i = deck.length - 1; i > 0; i--) {
        const toSwap: number = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[toSwap]] = [deck[toSwap], deck[i]];
    }
    return deck;
}

export function drawCard(deck: Card[]): Card {
    const card = deck.pop();
    if (!card) {
        throw new Error("Cannot draw from an empty deck");
    }
    return card;
}

export function resetDeck(): Card[] {
    let newDeck: Card[] = createDeck();
    newDeck = shuffleDeck(newDeck);
    return newDeck;
}

export function isDeckEmpty(deck: Card[]): boolean {
    if (deck.length === 0) {
        return true;
    }
    return false;
}

