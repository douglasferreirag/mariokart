export function declareWinner(character1, character2) {

    console.log("🏁 Resultado final:\n");

    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);

    if (character1.PONTOS > character2.PONTOS) {
        console.log(`\n${character1.NOME} venceu a corrida! 🏆`);
    }
    else if (character2.PONTOS > character1.PONTOS) {
        console.log(`\n${character2.NOME} venceu a corrida! 🏆`);
    }
    else {
        console.log("\nA corrida terminou em empate!");
    }
}