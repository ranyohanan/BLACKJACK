"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPlayer = createPlayer;
exports.createDealer = createDealer;
function createPlayer(playerName) {
    const player = {
        name: playerName,
        hand: [],
        points: 0,
        balance: 100,
        bet: 0,
        status: "playing"
    };
    return player;
}
function createDealer() {
    const dealer = {
        name: "dealer",
        hand: [],
        points: 0,
        revealed: false,
        status: "playing"
    };
    return dealer;
}
//# sourceMappingURL=player.js.map