import promptSync from 'prompt-sync';
import { createDeck, shuffleDeck } from "./logic/deck";
import { checkWinner, dealerTurn, isBlackjack, playerHit, playerStand, printGameState, revealDealerCard, startRound } from "./logic/game";
import { Card } from "./models/card";
import { createDealer, Dealer, Player } from "./models/player";
import { canPlay, checkBet, doubleBet, placeBet, printBalance, updateBalance } from './logic/economy';
import { loadOrCreatePlayer, savePlayerData } from "./logic/persistence";

const prompt = promptSync();
function chooseMove(numOfHit: number): string {
    console.log("\nChoose your next move:");
    console.log("Press 1 for stand");
    console.log("Press 2 for hit");
    if (numOfHit === 1) {
        console.log("Press 3 for double");
    }
    let move: string = prompt("> ");
    return move;
}

const player: Player = loadOrCreatePlayer();
const dealer: Dealer = createDealer();
const deck: Card[] = shuffleDeck(createDeck());

function playRound(player: Player, dealer: Dealer, deck: Card[]) {
    let numOfHit: number = 1;
    if (player.bet === 0) {
        placeBet(player);
    }
    else {
        console.log("do you want to change the bet?(y/n)");
        let changeBet: string = prompt("> ");
        while (changeBet.toLocaleLowerCase() != "y" && changeBet.toLocaleLowerCase() != "n") {
            console.log("No valid answer - please try again.")
            console.log("do you want to change the bet?(y/n)");
            changeBet = prompt("> ");
        }
        if (changeBet.toLocaleLowerCase() === "y") {
            placeBet(player);
        }
        else {
            if (!checkBet(player, player.bet)) {
                placeBet(player);
            }
            else {
                player.balance -= player.bet;
            }
        }
    }
    startRound(player, dealer, deck);
    printGameState(player, dealer);
    if (isBlackjack(player.hand) === true) {
        if (dealer.hand[0].value === 10 || dealer.hand[0].name === 'A') {
            revealDealerCard(dealer);
            printGameState(player, dealer);
        }
        let winner: "player" | "dealer" | "draw" = checkWinner(player, dealer);
        updateBalance(player, winner);
        savePlayerData(player);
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
            if (!checkBet(player, player.bet)) {
                move = chooseMove(numOfHit);
            }
            else {
                doubleBet(player);
            }
        }
        if (move === '3' && numOfHit != 1) {
            console.log("\nNo valid answer, please try again");
            move = chooseMove(numOfHit);
        }
        numOfHit++;
        while (move != '1') {
            playerHit(player, deck);
            printGameState(player, dealer);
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
    playerStand(player);
    printGameState(player, dealer);
    revealDealerCard(dealer);
    dealerTurn(dealer, deck);
    printGameState(player, dealer);
    let winner: "player" | "dealer" | "draw" = checkWinner(player, dealer);
    updateBalance(player, winner);
    savePlayerData(player);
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

let exit: string = "r";
while (exit !== "e") {
    if (canPlay(player) === false) {
        console.log("Balance is empty - Goodbye");
        player.bet = 0;
        savePlayerData(player);
        break;
    }
    playRound(player, dealer, deck);
    dealer.revealed = false;
    printBalance(player);
    console.log("\npress r for restart \npress e to exit");
    exit = prompt("> ").toLowerCase();
    if (exit === "e") {
        player.bet = 0;
        savePlayerData(player);
        break;
    }
    if (exit === "r") {
        continue;
    }
}