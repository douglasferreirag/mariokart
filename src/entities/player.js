export default class Player {
    constructor(nome, velocidade, manobrabilidade, poder) {
        this.NOME = nome;
        this.VELOCIDADE = velocidade;
        this.MANOBRABILIDADE = manobrabilidade;
        this.PODER = poder;
        this.PONTOS = 0;
    }

    addPoint() {
        this.PONTOS++;
    }

    removePoints(amount) {
        this.PONTOS = Math.max(0, this.PONTOS - amount);
    }
}