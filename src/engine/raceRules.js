import { logRoll } from "../utils/logger.js";

export function handleSkill(p1, p2, skill, dice1, dice2) {

    const total1 = dice1 + p1[skill];
    const total2 = dice2 + p2[skill];

    logRoll(p1.NOME, skill, dice1, p1[skill]);
    logRoll(p2.NOME, skill, dice2, p2[skill]);

    if (total1 > total2) {
        p1.addPoint();
        console.log(`${p1.NOME} marcou um ponto!`);
    } 
    else if (total2 > total1) {
        p2.addPoint();
        console.log(`${p2.NOME} marcou um ponto!`);
    } 
    else {
        console.log("Empate na rodada!");
    }
}

export function handleConfront(p1, p2, dice1, dice2) {

    const power1 = dice1 + p1.PODER;
    const power2 = dice2 + p2.PODER;

    console.log(`${p1.NOME} 🥊 ${p2.NOME}`);

    logRoll(p1.NOME, "PODER", dice1, p1.PODER);
    logRoll(p2.NOME, "PODER", dice2, p2.PODER);

    if (power1 === power2) {
        console.log("Empate no confronto!");
        return;
    }

    const winner = power1 > power2 ? p1 : p2;
    const loser = power1 > power2 ? p2 : p1;

    const damage = Math.random() < 0.5 ? 1 : 2;

    loser.removePoints(damage);
    console.log(`${loser.NOME} perdeu ${damage} ponto(s)!`);

    if (Math.random() < 0.5) {
        winner.addPoint();
        console.log(`${winner.NOME} ganhou TURBO 🚀`);
    }
}