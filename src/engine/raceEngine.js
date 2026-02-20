import { rollDice } from "./dice.js";
import { getRandomBlock } from "./blocks.js";
import { handleSkill, handleConfront } from "./raceRules.js";
import { separator } from "../utils/logger.js";

export async function playRace(player1, player2) {

    for (let round = 1; round <= 5; round++) {

        console.log(`🏁 Rodada ${round}`);

        const block = getRandomBlock();
        console.log(`Bloco: ${block}`);

        const dice1 = rollDice();
        const dice2 = rollDice();

        if (block === "RETA") {
            handleSkill(player1, player2, "VELOCIDADE", dice1, dice2);
        }

        if (block === "CURVA") {
            handleSkill(player1, player2, "MANOBRABILIDADE", dice1, dice2);
        }

        if (block === "CONFRONTO") {
            handleConfront(player1, player2, dice1, dice2);
        }

        separator();
    }
}