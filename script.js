// Generate Random Number (1 - 100)
const randomNumber = parseInt(Math.random() * 100 + 1);

// Select Elements
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guesses = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const resultParas = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess = [];
let numGuess = 1;
let playGame = true;

// Start Game
if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();

        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

// Validate User Input
function validateGuess(guess) {
    if (isNaN(guess)) {
        alert("Please enter a valid number");
    } else if (guess < 1) {
        alert("Please enter a number greater than 0");
    } else if (guess > 100) {
        alert("Please enter a number less than or equal to 100");
    } else {
        prevGuess.push(guess);

        if (numGuess === 11) {
            displayGuess(guess);
            displayMessage(`Game Over! Random number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

// Check Guess
function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage("🎉 You guessed it right!");
        endGame();
    } else if (guess < randomNumber) {
        displayMessage("📉 Number is Too Low");
    } else {
        displayMessage("📈 Number is Too High");
    }
}

// Display Previous Guesses
function displayGuess(guess) {
    userInput.value = "";
    guesses.innerHTML += `${guess} `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}

// Display Message
function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

// End Game
function endGame() {
    userInput.value = "";
    userInput.setAttribute("disabled", "");

    p.classList.add("button");
    p.innerHTML = `<h2 id="newGame">Start New Game</h2>`;

    resultParas.appendChild(p);

    playGame = false;

    newGame();
}

// New Game
function newGame() {
    const newGameButton = document.querySelector("#newGame");

    newGameButton.addEventListener("click", function () {
        const newRandomNumber = parseInt(Math.random() * 100 + 1);

        // Random number ko update karne ke liye
        location.reload();
    });
}