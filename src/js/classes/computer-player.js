import { Player } from "./player.js";

export class ComputerPlayer extends Player {
    #gameItems;

    constructor(name, gameItems) {
        super(name)
        this.#gameItems = gameItems
    }

    makeChoice() {
        const randomChoice = Math.floor(Math.random() * this.#gameItems.length);        
        return this.#gameItems[randomChoice];
    }
}