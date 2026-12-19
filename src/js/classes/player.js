export class Player {
    #name;
    #score =  0;

    constructor(name) {
        this.#name = name;
    }
    get name() {
        return this.#name;
    }
    get score()  {
        return this.#score;
    }

    addPoint() {
        this.#score++;
    }

    resetScore() {
        this.#score = 0;
    }
}