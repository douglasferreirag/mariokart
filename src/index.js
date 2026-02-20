import Player from "./entities/player.js";
import { playRace } from "./engine/raceEngine.js";
import { declareWinner } from "./engine/raceResult.js";

const player1 = new Player("Mario", 4, 3, 2);
const player2 = new Player("Luigi", 3, 4, 4);

console.log(`🏁 Corrida entre ${player1.NOME} e ${player2.NOME}`);

await playRace(player1, player2);

declareWinner(player1, player2);