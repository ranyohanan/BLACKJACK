"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDeck = createDeck;
exports.shuffleDeck = shuffleDeck;
exports.drawCard = drawCard;
exports.resetDeck = resetDeck;
exports.isDeckEmpty = isDeckEmpty;
const names = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const suits = ["\u2660", "\u2665", "\u2666", "\u2663"];
function createDeck() {
    const deck = [];
    for (let i = 0; i < 4; i++) {
        for (const name of names) {
            for (const suit of suits) {
                let value = parseInt(name);
                if (['J', 'Q', 'K'].includes(name)) {
                    value = 10;
                }
                if (name === 'A') {
                    value = 11;
                }
                const card = {
                    name, suit, value
                };
                deck.push(card);
            }
        }
    }
    return deck;
}
function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const toSwap = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[toSwap]] = [deck[toSwap], deck[i]];
    }
    return deck;
}
function drawCard(deck) {
    const card = deck.pop();
    if (!card) {
        throw new Error("Cannot draw from an empty deck");
    }
    return card;
}
function resetDeck() {
    let newDeck = createDeck();
    newDeck = shuffleDeck(newDeck);
    return newDeck;
}
function isDeckEmpty(deck) {
    if (deck.length === 0) {
        return true;
    }
    return false;
}
//# sourceMappingURL=deck.js.map