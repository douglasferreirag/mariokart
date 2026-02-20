export function logRoll(character, attribute, dice, value) {
    console.log(`${character} 🎲 ${attribute}: ${dice} + ${value} = ${dice + value}`);
}

export function separator() {
    console.log("----------------------------------");
}