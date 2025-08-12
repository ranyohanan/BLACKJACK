"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.savePlayerData = savePlayerData;
exports.loadPlayerData = loadPlayerData;
exports.getAllPlayers = getAllPlayers;
exports.playerExists = playerExists;
exports.deletePlayer = deletePlayer;
exports.loadOrCreatePlayer = loadOrCreatePlayer;
const fs_1 = __importDefault(require("fs"));
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const player_1 = require("../models/player");
const path_1 = __importDefault(require("path"));
const prompt = (0, prompt_sync_1.default)();
const file = path_1.default.join(__dirname, '..', 'data', 'player_data.json');
function savePlayerData(player) {
    let playersArray;
    if (fs_1.default.existsSync(file)) {
        playersArray = JSON.parse(fs_1.default.readFileSync(file, "utf8"));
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
    fs_1.default.writeFileSync(file, JSON.stringify(playersArray, null, 2), "utf8");
}
function loadPlayerData(name) {
    if (!fs_1.default.existsSync(file)) {
        return null;
    }
    const playersArray = JSON.parse(fs_1.default.readFileSync(file, "utf8"));
    const selectedPlayer = playersArray.findIndex(p => p.name === name);
    if (selectedPlayer != -1) {
        let player = (0, player_1.createPlayer)(name);
        player.balance = playersArray[selectedPlayer].balance;
        player.bet = playersArray[selectedPlayer].bet;
        return player;
    }
    return null;
}
function getAllPlayers() {
    let playersArray = [];
    if (fs_1.default.existsSync(file)) {
        const fileArray = JSON.parse(fs_1.default.readFileSync(file, "utf8"));
        for (let i = 0; i < fileArray.length; i++) {
            let player = (0, player_1.createPlayer)(fileArray[i].name);
            player.balance = fileArray[i].balance;
            player.bet = fileArray[i].bet;
            playersArray.push(player);
        }
    }
    return playersArray;
}
function playerExists(name) {
    let fileArray = [];
    if (fs_1.default.existsSync(file)) {
        fileArray = JSON.parse(fs_1.default.readFileSync(file, "utf8"));
        if (fileArray.find(p => p.name === name)) {
            return true;
        }
        return false;
    }
    return false;
}
function deletePlayer(name) {
    if (playerExists(name) === false) {
        return;
    }
    let fileArray = JSON.parse(fs_1.default.readFileSync(file, "utf8"));
    const playerIndex = fileArray.findIndex(p => p.name === name);
    fileArray.splice(playerIndex, 1);
    fs_1.default.writeFileSync(file, JSON.stringify(fileArray, null, 2), "utf8");
}
function askToLoadPlayer() {
    let answer = "";
    while (answer.toLowerCase() != "y" && answer.toLowerCase() != "n") {
        console.log("Load previous player? (y/n):");
        answer = prompt("> ");
    }
    if (answer.toLowerCase() == "y") {
        return true;
    }
    return false;
}
function loadOrCreatePlayer() {
    if (!askToLoadPlayer()) {
        console.log("Enter your name:");
        let name = prompt("> ");
        while (playerExists(name) == true) {
            console.log("name is unavilable - please choose a different name:");
            name = prompt("> ");
        }
        let player = (0, player_1.createPlayer)(name);
        savePlayerData(player);
        return player;
    }
    console.log("Enter your player name:");
    let name = prompt("> ");
    const loadedPlayer = loadPlayerData(name);
    if (loadedPlayer === null) {
        console.log("No player found - Creating a new player");
        let player = (0, player_1.createPlayer)(name);
        savePlayerData(player);
        return player;
    }
    console.log("Welcome back ", loadedPlayer.name);
    return loadedPlayer;
}
//# sourceMappingURL=persistence.js.map