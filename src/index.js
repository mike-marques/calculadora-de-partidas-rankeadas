function calculateRanked(numberOfWins, numberOfLosses) {
    const result = (numberOfWins - numberOfLosses);
    let level;

    if (result < 10) {
        level = "Iron";
    } else if (result <= 20) {
        level = "Bronze";
    } else if (result <= 50) {
        level = "Silver";
    } else if (result <= 80) {
        level = "Gold";
    } else if (result <= 90) {
        level = "Diamond";
    } else if (result <= 100) {
        level = "Legendary";
    } else {
        level = "Immortal";
    }
    return { result, level };
}

const players = [
    { wins: 5, losses: 2 },
    { wins: 15, losses: 5 },
    { wins: 40, losses: 10 },
    { wins: 100, losses: 30 },
    { wins: 120, losses: 0 }
];

for (let i = 0; i < players.length; i++) {
    const numberOfWins = players[i].wins;
    const numberOfLosses = players[i].losses;

    const { result, level } = calculateRanked(numberOfWins,numberOfLosses)

    console.log(`O Herói tem de saldo de ${result} e está no nível de ${level}`)
}

