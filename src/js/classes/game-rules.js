export class GameRules {
    #outcomes = {
        fire: {
            fire: ["tie", "Both chose Fire! Nothing happens."],
            nature: ["player", "Fire burns Nature!"],
            water: ["computer", "Water extinguishes Fire!"]
        },
        nature: {
            fire: ["computer", "Fire burns Nature!"],
            nature: ["tie", "Both chose Nature! Nothing happens."],
            water:  ["player", "Nature absorbs Water!"]
        },
        water: {
            fire: ["player", "Water extinguishes Fire!"],
            nature: ["computer", "Nature absorbs Water!"],
            water: ["tie", "Both chose Water! Nothing happens."]
        }
    };

    getOutcome(playerChoice, computerChoice) {
        const [winner, description] = this.#outcomes[playerChoice.id][computerChoice.id];
        return  {winner, description};
    }
}