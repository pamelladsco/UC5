const readline = require('readline-sync');
const gameState = require('../gameState');

function sentenceBuldier(){
const challenge = [
    {
        words: ["developer", "is", "He", "a"],
        answer: "He is a developer"

    },
    {
        words: ["liked", "she", "study", "english"],
        answer: "She like study english"
    }
]

challenge.forEach(c => {
       console.log("Reoder the words to form a sentence: ");
    // join une os itens do array em uma única string, separados 
    // pelo(s) caractere(s) que informamos
    console.log(c.words.join(" | ")) // "developer | is | He | a"


    let answer = readline.question("Write the sentence in the ight order:")

     if (answer === c.answer) {
        console.log("Correct!");
        gameState.addScore(10);
     } else {
        console.log(`Wrong! The right answe is '${c.answer}'`);
        gameState.loseLife();
     }
})
}

module.exports = sentenceBuldier