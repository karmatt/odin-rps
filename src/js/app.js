import { gameChoices } from "./data/game-choices.js";
import { Player } from "./classes/player.js";
import { ComputerPlayer } from "./classes/computer-player.js";
import { Game } from "./classes/game.js";
import { GameRules } from "./classes/game-rules.js";
import { GameView } from "./game-view.js";

const player = new Player("Joan");
const computer = new ComputerPlayer("Steve.AI", gameChoices);
const gameRules = new GameRules();
const game = new Game(player, computer, gameRules);

const view = new GameView();

view.renderGameRules(gameChoices);
view.renderPlayerNames(player, computer);
view.renderChoices(gameChoices, (player) => {    
    const computerChoice = computer.makeChoice()
    
    const result = game.playRound(player, computerChoice);
    
    if (!result) return;
    view.renderRound(result)
});
view.onReset(() => {
    game.reset();
    view.reset();
})