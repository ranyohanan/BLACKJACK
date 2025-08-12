"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.printBalance = printBalance;
exports.placeBet = placeBet;
exports.updateBalance = updateBalance;
exports.doubleBet = doubleBet;
exports.canPlay = canPlay;
exports.checkBet = checkBet;
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
function printBalance(player) {
    console.log(player.name, "- current balance:", player.balance);
}
function placeBet(player) {
    printBalance(player);
    if (canPlay(player) === false) {
        console.log("Balance is empty - Goodbye");
        return;
    }
    console.log("place your bet please: ");
    let playerBet = parseFloat(prompt("> "));
    if (isNaN(playerBet) || playerBet <= 0) {
        console.log("Ilegal bet, try again.");
        placeBet(player);
    }
    else if (playerBet > player.balance) {
        console.log("bet is higher then your balance");
        placeBet(player);
    }
    else {
        player.balance -= playerBet;
        player.bet = playerBet;
    }
}
function updateBalance(player, result) {
    if (result === "player") {
        if (player.status === "blackjack") {
            player.balance += player.bet;
            player.balance += 1.5 * player.bet;
        }
        else {
            player.balance += 2 * player.bet;
        }
    }
    if (result === "draw") {
        player.balance += player.bet;
    }
}
function doubleBet(player) {
    player.balance -= player.bet;
    player.bet += player.bet;
}
function canPlay(player) {
    if (player.balance <= 0) {
        return false;
    }
    return true;
}
function checkBet(player, bet) {
    if (player.balance < bet) {
        console.log("bet is higher than your cash.");
        return false;
    }
    return true;
}
//# sourceMappingURL=economy.js.map