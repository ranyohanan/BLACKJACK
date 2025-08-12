import { Card } from "./card"

export type Player = {
    name: string,
    hand: Card[],
    points: number,
    balance: number,
    bet: number,
    status: "playing" | "stand" | "bust" | "blackjack"
}

export type Dealer = {
    name: "dealer",
    hand: Card[],
    points: number,
    revealed: boolean,
    status: "playing" | "stand" | "bust" | "blackjack"
}

export function createPlayer(playerName: string): Player {
    const player: Player = {
        name: playerName,
        hand: [],
        points: 0,
        balance: 100,
        bet: 0,
        status: "playing"
    }
    return player;
}

export function createDealer(): Dealer {
    const dealer: Dealer = {
        name: "dealer",
        hand: [],
        points: 0,
        revealed: false,
        status: "playing"
    }
    return dealer;
}