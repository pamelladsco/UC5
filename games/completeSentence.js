const readline = require('readline-sync')
const gameState = require('../gameState')

function completeSentence() {

    const sentences = [
        { text: "I ____ a developer.", answer: "am" },
        { text: "She ____ coding now.", answer: "is" },
        { text: "I ____ tired of work today", answer: "am"},
    ];

    sentences.forEach(s => {

        console.log("\nComplete:");
        console.log(s.text);

        let answer = readline.question("Word: ").toLowerCase();

        if(answer === s.answer) {
            console.log("Correct!"); // está correta
            gameState.addScore(10);
        } else {
            console.log("Wrong! Correct answer:", s.answer); // está incorreta 
            gameState.loseLife();
        }

    });

    readline.question("\nPress ENTER to continue...");
}

module.exports = completeSentence;