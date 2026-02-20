const player1 = {

    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 2,
    PONTOS: 0,
}

const player2 = {

    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
}

async function rollDice(){

    return Math.floor(Math.random() * 6) + 1;

}

async function getRandomBlock(){

    let random = Math.random();
    
    let result = "";

    switch(true){

        case random < 0.33:
            
            result = "RETA";

            break;

        case random < 0.66:

            result = "CURVA";

            break;
        
        default:

            result = "CONFRONTO";

            break;

    }

    return result;


}

async function logRollResult(characterName,block, diceResult, atrribute ){

     console.log(`${characterName} 🎲 rolou um dado de  ${block} ${diceResult}
    + ${atrribute} = ${diceResult + atrribute}`);

}

async function playRaceEngine(character1, character2){

    for(let round = 1; round <= 5; round++){

            console.log(` 🏁 Rodada ${round} `);

            //sortear bloco

            let block = await getRandomBlock();

            console.log(`Bloco: ${block}`);

            
            // Rolar os dados

            let diceResult1 = await rollDice();
            
            let diceResult2 = await rollDice();

            // teste de habilidade

            let totalTestSkill1 = 0;

            let totalTestSkill2 = 0;


            if(block === "RETA"){

                totalTestSkill1 = diceResult1 + character1.VELOCIDADE;

                totalTestSkill2 = diceResult2 + character1.VELOCIDADE;

                await logRollResult(character1.NOME,"VELOCIDADE", diceResult1,character1.VELOCIDADE );

                await logRollResult(character2.NOME,"VELOCIDADE", diceResult2,character2.VELOCIDADE );

            }
            if(block === "CURVA"){

                totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
                
                totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

                await logRollResult(character1.NOME,"MANOBRABILIDADE", diceResult1,character1.MANOBRABILIDADE );

                await logRollResult(character2.NOME,"MANOBRABILIDADE", diceResult2,character2.MANOBRABILIDADE );


            }
            if(block === "CONFRONTO"){

                let powerResult1 = diceResult1 + character1.PODER;
                let powerResult2 = diceResult2 + character2.PODER;

                console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);

                await logRollResult(character1.NOME,"PODER", diceResult1,character1.PODER );
                await logRollResult(character2.NOME,"PODER", diceResult2,character2.PODER );

                if(powerResult1 !== powerResult2){

                    let winner = powerResult1 > powerResult2 ? character1 : character2;
                    let loser  = powerResult1 > powerResult2 ? character2 : character1;

                    console.log(`${winner.NOME} venceu o confronto!`);

                    // Sorteia casco (-1) ou bomba (-2)
                    let item = Math.random() < 0.5 ? "CASCO 🐢 (-1 ponto)" : "BOMBA 💣 (-2 pontos)";
                    let damage = item.includes("-2") ? 2 : 1;

                    loser.PONTOS = loser.PONTOS - damage < 0 ? 0 : loser.PONTOS - damage;

                    console.log(`${loser.NOME} foi atingido por ${item}!`);

                    // Turbo aleatório (+1 ponto)
                    let turbo = Math.random() < 0.5;
                    winner.PONTOS += turbo ? 1 : 0;

                    console.log(
                        turbo 
                        ? `${winner.NOME} ganhou um TURBO! 🚀 (+1 ponto)`
                        : `${winner.NOME} não ganhou turbo dessa vez.`
                    );

                } else {

                    console.log("Confronto empatado! Nenhum ponto foi perdido.");

                }

                totalTestSkill1 = 0;
                totalTestSkill2 = 0;
            }

            // Verificando o vencedor

            if(totalTestSkill1 > totalTestSkill2){

                console.log(`${character1.NOME} marcou um ponto ! `);

                character1.PONTOS++;

            }else if(totalTestSkill2 > totalTestSkill1){

                console.log(`${character2.NOME} marcou um ponto ! `);

                character2.PONTOS++;

            }


            console.log("-------------------------------------------")

    }


    
    

}

async function declareWinner(character1, character2) {

    console.log("Resultado final: ");

    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);

    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);

    if(character1.PONTOS > character2.PONTOS)

        console.log(` ${character1.NOME} venceu a corrida! Parabéns 🏆\n`);



     else if(character2.PONTOS > character1.PONTOS)

        console.log(` ${character2.NOME} venceu a corrida! Parabéns 🏆\n`);

     else 

        console.log("A corrida terminou em empate! \n");
    
    
}

(async function main(){

     console.log(
        
       `🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`
    );
    
    await playRaceEngine(player1, player2);

    declareWinner(player1, player2);

})();

