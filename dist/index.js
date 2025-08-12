"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const deck_1 = require("./logic/deck");
const game_1 = require("./logic/game");
const player_1 = require("./models/player");
const economy_1 = require("./logic/economy");
const persistence_1 = require("./logic/persistence");
const prompt = (0, prompt_sync_1.default)();
function chooseMove(numOfHit) {
    console.log("\nChoose your next move:");
    console.log("Press 1 for stand");
    console.log("Press 2 for hit");
    if (numOfHit === 1) {
        console.log("Press 3 for double");
    }
    let move = prompt("> ");
    return move;
}
const player = (0, persistence_1.loadOrCreatePlayer)();
const dealer = (0, player_1.createDealer)();
const deck = (0, deck_1.shuffleDeck)((0, deck_1.createDeck)());
function playRound(player, dealer, deck) {
    let numOfHit = 1;
    if (player.bet === 0) {
        (0, economy_1.placeBet)(player);
    }
    else {
        console.log("do you want to change the bet?(y/n)");
        let changeBet = prompt("> ");
        while (changeBet.toLocaleLowerCase() != "y" && changeBet.toLocaleLowerCase() != "n") {
            console.log("No valid answer - please try again.");
            console.log("do you want to change the bet?(y/n)");
            changeBet = prompt("> ");
        }
        if (changeBet.toLocaleLowerCase() === "y") {
            (0, economy_1.placeBet)(player);
        }
        else {
            if (!(0, economy_1.checkBet)(player, player.bet)) {
                (0, economy_1.placeBet)(player);
            }
            else {
                player.balance -= player.bet;
            }
        }
    }
    (0, game_1.startRound)(player, dealer, deck);
    (0, game_1.printGameState)(player, dealer);
    if ((0, game_1.isBlackjack)(player.hand) === true) {
        if (dealer.hand[0].value === 10 || dealer.hand[0].name === 'A') {
            (0, game_1.revealDealerCard)(dealer);
            (0, game_1.printGameState)(player, dealer);
        }
        let winner = (0, game_1.checkWinner)(player, dealer);
        (0, economy_1.updateBalance)(player, winner);
        (0, persistence_1.savePlayerData)(player);
        if (winner === "player") {
            console.log("\nits a Blackjack! ", player.name, " you won! congratulations");
        }
        else {
            console.log("\nits a tie! no winner");
        }
        return;
    }
    let move = chooseMove(numOfHit);
    while (move != '1' && move != '2' && move != '3') {
        console.log("\nNo valid answer, please try again");
        move = chooseMove(numOfHit);
    }
    if (move === '2' || move === '3') {
        if (move === '3' && numOfHit === 1) {
            if (!(0, economy_1.checkBet)(player, player.bet)) {
                move = chooseMove(numOfHit);
            }
            else {
                (0, economy_1.doubleBet)(player);
            }
        }
        if (move === '3' && numOfHit != 1) {
            console.log("\nNo valid answer, please try again");
            move = chooseMove(numOfHit);
        }
        numOfHit++;
        while (move != '1') {
            (0, game_1.playerHit)(player, deck);
            (0, game_1.printGameState)(player, dealer);
            if (player.status === "bust") {
                break;
            }
            move = chooseMove(numOfHit);
            while (move != '1' && move != '2') {
                console.log("\nNo valid answer, please try again");
                move = chooseMove(numOfHit);
            }
        }
        if (player.status === "bust") {
            console.log("\nYou bust! dealer won!");
            return;
        }
    }
    numOfHit++;
    (0, game_1.playerStand)(player);
    (0, game_1.printGameState)(player, dealer);
    (0, game_1.revealDealerCard)(dealer);
    (0, game_1.dealerTurn)(dealer, deck);
    (0, game_1.printGameState)(player, dealer);
    let winner = (0, game_1.checkWinner)(player, dealer);
    (0, economy_1.updateBalance)(player, winner);
    (0, persistence_1.savePlayerData)(player);
    if (winner === "player") {
        console.log("\n", player.name, " you won! congratulations");
    }
    else if (winner === "dealer") {
        console.log("\ndealer won! better luck next time");
    }
    else {
        console.log("\nits a tie! no winner");
    }
    return;
}
let exit = "r";
while (exit !== "e") {
    if ((0, economy_1.canPlay)(player) === false) {
        console.log("Balance is empty - Goodbye");
        player.bet = 0;
        (0, persistence_1.savePlayerData)(player);
        break;
    }
    playRound(player, dealer, deck);
    dealer.revealed = false;
    (0, economy_1.printBalance)(player);
    console.log("\npress r for restart \npress e to exit");
    exit = prompt("> ").toLowerCase();
    if (exit === "e") {
        player.bet = 0;
        (0, persistence_1.savePlayerData)(player);
        break;
    }
    if (exit === "r") {
        continue;
    }
}
//# sourceMappingURL=index.js.map