import fs from 'fs';
import promptSync from 'prompt-sync';
import { createPlayer, Player } from '../models/player';
import path from 'path';

type storedPlayer = {
    name: string,
    balance: number,
    bet: number,
}

const prompt = promptSync();
const file = path.join(__dirname, '..', 'data', 'player_data.json');

export function savePlayerData(player: Player) {
    let playersArray: storedPlayer[];

    if (fs.existsSync(file)) {
        playersArray = JSON.parse(fs.readFileSync(file, "utf8"));
        let index = playersArray.findIndex(p => p.name === player.name);
        if (index != -1) {
            playersArray[index].balance = player.balance;
            playersArray[index].bet = player.bet;
        }
        else {
            playersArray.push({
                name: player.name,
                bet: player.bet,
                balance: player.balance
            });
        }
    }
    else {
        playersArray = [];
        playersArray.push({
            name: player.name,
            bet: player.bet,
            balance: player.balance
        });
    }
    fs.writeFileSync(file, JSON.stringify(playersArray, null, 2), "utf8");
}

export function loadPlayerData(name: string): Player | null {
    if (!fs.existsSync(file)) {
        return null;
    }
    const playersArray: storedPlayer[] = JSON.parse(fs.readFileSync(file, "utf8"));
    const selectedPlayer = playersArray.findIndex(p => p.name === name);
    if (selectedPlayer != -1) {
        let player: Player = createPlayer(name);
        player.balance = playersArray[selectedPlayer].balance;
        player.bet = playersArray[selectedPlayer].bet;
        return player;
    }
    return null;
}

export function getAllPlayers(): Player[] {
    let playersArray: Player[] = [];
    if (fs.existsSync(file)) {
        const fileArray: storedPlayer[] = JSON.parse(fs.readFileSync(file, "utf8"));
        for (let i = 0; i < fileArray.length; i++) {
            let player: Player = createPlayer(fileArray[i].name);
            player.balance = fileArray[i].balance;
            player.bet = fileArray[i].bet;
            playersArray.push(player);
        }
    }
    return playersArray;
}

export function playerExists(name: string): boolean {
    let fileArray: storedPlayer[] = [];
    if (fs.existsSync(file)) {
        fileArray = JSON.parse(fs.readFileSync(file, "utf8"));
        if (fileArray.find(p => p.name === name)) {
            return true;
        }
        return false;
    }
    return false;
}

export function deletePlayer(name: string): void {
    if (playerExists(name) === false) {
        return;
    }
    let fileArray: storedPlayer[] = JSON.parse(fs.readFileSync(file, "utf8"));
    const playerIndex: number = fileArray.findIndex(p => p.name === name);
    fileArray.splice(playerIndex, 1);
    fs.writeFileSync(file, JSON.stringify(fileArray, null, 2), "utf8");
}

function askToLoadPlayer(): boolean {
    let answer: string = "";
    while (answer.toLowerCase() != "y" && answer.toLowerCase() != "n") {
        console.log("Load previous player? (y/n):");
        answer = prompt("> ");
    }
    if (answer.toLowerCase() == "y") {
        return true;
    }
    return false;
}

export function loadOrCreatePlayer(): Player {
    if (!askToLoadPlayer()) {
        console.log("Enter your name:");
        let name: string = prompt("> ");
        while (playerExists(name) == true) {
            console.log("name is unavilable - please choose a different name:");
            name = prompt("> ");
        }
        let player: Player = createPlayer(name);
        savePlayerData(player);
        return player;
    }
    console.log("Enter your player name:");
    let name: string = prompt("> ");
    const loadedPlayer = loadPlayerData(name);
    if (loadedPlayer === null) {
        console.log("No player found - Creating a new player");
        let player: Player = createPlayer(name);
        savePlayerData(player);
        return player;
    }
    console.log("Welcome back ", loadedPlayer.name);
    return loadedPlayer;
}