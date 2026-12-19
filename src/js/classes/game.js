export class Game {
    #player;
    #computer;
    #rules;
    #maxScore;
    #roundCount = 0;
    #isGameOver = false;

    constructor(player, computer, rules, maxScore = 5) {
        this.#player = player;
        this.#computer = computer;
        this.#rules = rules;
        this.#maxScore = maxScore;
    }

    playRound(playerChoice, computerChoice) {
        if (this.#isGameOver) return null;

        const outcome = this.#rules.getOutcome(playerChoice, computerChoice);

        this.#roundCount++;

        if (outcome.winner === "player") {
            this.#player.addPoint();
        } else if (outcome.winner === "computer")  {
            this.#computer.addPoint();
        }

        this.#isGameOver = this.#player.score >= this.#maxScore || this.#computer.score >= this.#maxScore;

        return {
            playerChoice,
            computerChoice,
            ...outcome,
            playerScore: this.#player.score,
            computerScore: this.#computer.score,
            roundCount: this.#roundCount,
            isGameOver: this.#isGameOver
        };
    }

    reset() {
        this.#player.resetScore();
        this.#computer.resetScore();
        this.#roundCount = 0;
        this.#isGameOver = false;
    }
}