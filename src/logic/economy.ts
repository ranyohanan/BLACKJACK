import promptSync from 'prompt-sync';
import { Player } from "../models/player";

const prompt = promptSync();

export function printBalance(player: Player) {
    console.log(player.name, "- current balance:", player.balance);
}

export function placeBet(player: Player) {
    printBalance(player);
    if (canPlay(player) === false) {
        console.log("Balance is empty - Goodbye");
        return;
    }
    console.log("place your bet please: ");
    let playerBet: number = parseFloat(prompt("> "));
    if (isNaN(playerBet) || playerBet <= 0) {
        console.log("Ilegal bet, try again.")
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

export function updateBalance(player: Player, result: "player" | "dealer" | "draw") {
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

export function doubleBet(player: Player) {
    player.balance -= player.bet;
    player.bet += player.bet;
}

export function canPlay(player: Player): boolean {
    if (player.balance <= 0) {
        return false;
    }
    return true;
}

export function checkBet(player: Player, bet: number): boolean {
    if (player.balance < bet) {
        console.log("bet is higher than your cash.");
        return false;
    }
    return true;
}