import { Card } from '../models/card';
import { Player, Dealer } from '../models/player';
import { drawCard, isDeckEmpty, resetDeck } from './deck';


export function startRound(player: Player, dealer: Dealer, deck: Card[]) {
    player.hand = [];
    dealer.hand = [];
    let cardsLeftForPlayer: number = 2;
    let cardsLeftForDealer: number = 2;
    while (cardsLeftForDealer != 0 && cardsLeftForPlayer != 0) {
        if (isDeckEmpty(deck)) {
            deck = resetDeck();
        }
        const playerCard: Card = drawCard(deck);
        player.hand.push(playerCard);
        cardsLeftForPlayer -= 1;
        if (isDeckEmpty(deck)) {
            deck = resetDeck();
        }
        const dealerCard: Card = drawCard(deck);
        dealer.hand.push(dealerCard);
        cardsLeftForDealer -= 1;
    }
    player.status = "playing";
    player.points = calculatePoints(player.hand);
    dealer.status = "playing";
    dealer.points = calculatePoints(dealer.hand);
    if (player.points === 21) {
        player.status = "blackjack";
    }
    if (dealer.points === 21) {
        dealer.status = "blackjack";
    }
}

function calculatePoints(hand: Card[]): number {
    let sum: number = 0;
    let numOfAces: number = 0;
    for (const card of hand) {
        if (card.name === 'A') {
            numOfAces += 1;
        }
        sum += card.value;
    }
    while (numOfAces != 0 && sum > 21) {
        sum -= 10;
        numOfAces -= 1;
    }
    return sum;
}

export function playerHit(player: Player, deck: Card[]) {
    if (isDeckEmpty(deck)) {
        deck = resetDeck();
    }
    player.hand.push(drawCard(deck));
    player.points = calculatePoints(player.hand);
    if (player.points > 21) {
        player.status = "bust";
    }
}

export function playerStand(player: Player) {
    player.status = "stand";
}

export function dealerTurn(dealer: Dealer, deck: Card[]) {
    let dealerHit: number = 0;
    while (dealer.points < 17) {
        dealer.hand.push(drawCard(deck));
        dealer.points = calculatePoints(dealer.hand);
        dealerHit++;
    }

    if (dealer.points > 21) {
        dealer.status = "bust";
    }
    else if (dealer.points === 21 && dealerHit === 0) {
        dealer.status = "blackjack";
    }
    else {
        dealer.status = "stand";
    }
}

export function checkWinner(player: Player, dealer: Dealer): "player" | "dealer" | "draw" {
    if (isBlackjack(player.hand) === true) {
        if (isBlackjack(dealer.hand) === true) {
            return "draw";
        }
        return "player";
    }
    if (player.status === "stand") {
        if (dealer.status === "blackjack") {
            return "dealer";
        }
        if (dealer.status === "stand") {
            if (dealer.points > player.points) {
                return "dealer";
            }
            if (dealer.points < player.points) {
                return "player";
            }
            return "draw";
        }
        else { //dealer bust
            return "player";
        }
    }
    return "dealer";
}

export function isBlackjack(hand: Card[]): boolean {
    if (hand.length === 2 && calculatePoints(hand) === 21) {
        return true;
    }
    return false;
}

// export function isRoundOver(player: Player, dealer: Dealer): boolean {
//     if (player.status != "playing" && dealer.status != "playing") return true;
//     return false;
// }

export function revealDealerCard(dealer: Dealer) {
    dealer.revealed = true;
}

export function printGameState(player: Player, dealer: Dealer) {
    console.log("\n", player.name, ":");
    console.log("\n hand-");
    for (let i = 0; i < player.hand.length; i++) {
        console.log(" [", player.hand[i].name, player.hand[i].suit, "] ");
    }
    console.log("- ", player.points, "points");
    console.log("\nStatus -", player.status);
    console.log("\n-------------------------------");
    console.log("\n\n", dealer.name, ":");
    console.log("\n hand-");
    if (dealer.revealed === true) {
        for (let i = 0; i < dealer.hand.length; i++) {
            console.log(" [", dealer.hand[i].name, dealer.hand[i].suit, "] ");
        }
        console.log("- ", dealer.points, "points");
    }
    else {
        console.log(" [", dealer.hand[0].name, dealer.hand[0].suit, "] ");
        console.log(" [ ??? ]");
    }
    console.log("\nStatus -", dealer.status);
    console.log("\n-------------------------------");
}