"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startRound = startRound;
exports.playerHit = playerHit;
exports.playerStand = playerStand;
exports.dealerTurn = dealerTurn;
exports.checkWinner = checkWinner;
exports.isBlackjack = isBlackjack;
exports.revealDealerCard = revealDealerCard;
exports.printGameState = printGameState;
const deck_1 = require("./deck");
function startRound(player, dealer, deck) {
    player.hand = [];
    dealer.hand = [];
    let cardsLeftForPlayer = 2;
    let cardsLeftForDealer = 2;
    while (cardsLeftForDealer != 0 && cardsLeftForPlayer != 0) {
        if ((0, deck_1.isDeckEmpty)(deck)) {
            deck = (0, deck_1.resetDeck)();
        }
        const playerCard = (0, deck_1.drawCard)(deck);
        player.hand.push(playerCard);
        cardsLeftForPlayer -= 1;
        if ((0, deck_1.isDeckEmpty)(deck)) {
            deck = (0, deck_1.resetDeck)();
        }
        const dealerCard = (0, deck_1.drawCard)(deck);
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
function calculatePoints(hand) {
    let sum = 0;
    let numOfAces = 0;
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
function playerHit(player, deck) {
    if ((0, deck_1.isDeckEmpty)(deck)) {
        deck = (0, deck_1.resetDeck)();
    }
    player.hand.push((0, deck_1.drawCard)(deck));
    player.points = calculatePoints(player.hand);
    if (player.points > 21) {
        player.status = "bust";
    }
}
function playerStand(player) {
    player.status = "stand";
}
function dealerTurn(dealer, deck) {
    let dealerHit = 0;
    while (dealer.points < 17) {
        dealer.hand.push((0, deck_1.drawCard)(deck));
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
function checkWinner(player, dealer) {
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
        else {
            return "player";
        }
    }
    return "dealer";
}
function isBlackjack(hand) {
    if (hand.length === 2 && calculatePoints(hand) === 21) {
        return true;
    }
    return false;
}
function revealDealerCard(dealer) {
    dealer.revealed = true;
}
function printGameState(player, dealer) {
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
//# sourceMappingURL=game.js.map