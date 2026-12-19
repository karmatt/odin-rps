export class GameView {
    #gameRules;
    #choiceContainer;
    #choiceTemplate;
    #playerName;
    #computerName;
    #playerScore;
    #computerScore;
    #enemyIcon;
    #roundCount;
    #result;
    #roundDescription;
    #gameOverModal;
    #gameWinner;
    #totalRounds;
    #playAgainBtn;

    constructor() {
        this.#gameRules = document.querySelector(".game-rules");
        this.#choiceContainer = document.querySelector("#choice-container");
        this.#choiceTemplate = document.querySelector("#choice-template");
        this.#playerName = document.querySelector("#player-name");
        this.#computerName = document.querySelector("#computer-name");
        this.#playerScore = document.querySelector("#player-score");
        this.#computerScore = document.querySelector("#computer-score");
        this.#enemyIcon = document.querySelector(".enemy-icon");
        this.#roundCount = document.querySelector(".number");
        this.#result = document.querySelector(".winner");
        this.#roundDescription = document.querySelector(".description");

        this.#gameOverModal = document.querySelector("#game-over-modal");
        this.#gameWinner = document.querySelector("#game-winner");
        this.#totalRounds = document.querySelector("#game-round-count");
        
        this.#playAgainBtn = document.querySelector("#play-again");


    }

    #renderEnemy(computerChoice) {
        const icon = this.#enemyIcon.querySelector("i");
        icon.classList.remove(...icon.classList);

        if (!computerChoice) {
            icon.classList.add("fa-solid", "fa-ghost");

            icon.style.color = "var(--default-gray)";
            this.#enemyIcon.setAttribute("aria-label", "Waiting for enemy choice");
            return;
        }

        icon.classList.add(...computerChoice.icon.split(" "));
        icon.style.color = computerChoice.color;
        this.#enemyIcon.setAttribute("aria-label", `${computerChoice.name} chosen by computer`);
    }

    #renderScore({ playerScore, computerScore }) {
        this.#playerScore.textContent = playerScore;
        this.#computerScore.textContent = computerScore;
    }
    
    #renderResult({ winner, description }) {
        const resultMessages = { 
            player: {
                text: "You Won!",
                color: "#2a9d8f"
            },
            computer: {
                text: "You Lost!",
                color: "#e63946",
            },
            tie: {
                text: "You Tied!",
                color: "#5e5e5e"
            }
        };
        const result = resultMessages[winner];
        this.#result.textContent = result?.text ?? "...";
        this.#result.style.color = result?.color ??  "var(--default-gray)";
        this.#roundDescription.textContent = description;
    }

    #renderGameOver(result) {
        const playerWon = result.playerScore > result.computerScore;
        const winnerName = playerWon ? this.#playerName.textContent : this.#computerName.textContent;
        this.#gameWinner.textContent = `${winnerName} Wins!`;
        this.#totalRounds.textContent = `After ${result.roundCount} Rounds!`;
        this.#gameOverModal.showModal();
        this.#choiceContainer.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });
    }
    renderGameRules(gameChoices) {
        const rules = this.#gameRules.querySelectorAll("[data-choice]");
        
        rules.forEach(rule => {
            let matchingGameItem = gameChoices.find(item => item.id === rule.dataset.choice);
            if (!matchingGameItem) return;
            rule.style.setProperty("--item-color", matchingGameItem.color);
        });
    }

    renderChoices(gameChoices, onClick) {
        this.#choiceContainer.replaceChildren();

        gameChoices.forEach(choice => {
            const template = this.#choiceTemplate.content.cloneNode(true);
            const button = template.querySelector(".choice-btn");
            const icon = template.querySelector(".choice-icon");
            const name = template.querySelector(".choice-name");
            
            icon.classList.add(...choice.icon.split(" "));
            icon.setAttribute("aria-hidden", "true");
            name.textContent = choice.name;
            button.style.setProperty("--item-color", choice.color);
            button.addEventListener("click", () => {
                onClick(choice);
            });
            this.#choiceContainer.appendChild(template);
        });
    }

    renderPlayerNames(player, computer) {
        this.#playerName.textContent = player.name;
        this.#computerName.textContent = computer.name;
    }

    renderRound(result) {
        if (!result) return;
        this.#renderScore(result);
        this.#renderEnemy(result.computerChoice);
        this.#renderResult(result);
        
        this.#roundCount.textContent = `Round ${result.roundCount}`;

        if (result.isGameOver) {
            this.#renderGameOver(result);
        }
    }
    onReset(callBack) {
        this.#playAgainBtn.addEventListener("click", callBack);
    }
    reset() {
        this.#renderScore({
            playerScore:  0,
            computerScore: 0
        });
        this.#renderEnemy(null);
        this.#roundCount.textContent = "Round 0";
        this.#renderResult({
            winner: null,
            description: "Waiting on player..."
        });
        this.#choiceContainer.querySelectorAll("button").forEach(button => {
            button.disabled = false;
        });
        this.#gameOverModal.close();
    }
}