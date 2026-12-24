"use strict";

const choices = ["Rock", "Paper", "Scissors"];
let playerScore = 0;
let computerScore = 0;

// DOM elements
const moves = document.querySelector("#moves");
const result = document.querySelector("#result");
const playerText = document.querySelector("#playerScore");
const computerText = document.querySelector("#computerScore");

// Remove the old color of the result
function clearColor() {
    result.classList.remove("win");
    result.classList.remove("lose");
}

function showScores() {
    playerText.textContent = playerScore;
    computerText.textContent = computerScore;
}

function play(player) {
    // Random index: 0, 1 or 2
    const index = Math.floor(Math.random() * 3);
    const computer = choices[index];

    moves.textContent = `You: ${player} - Computer: ${computer}`;
    clearColor();

    if (player === computer) {
        result.textContent = "Draw!";
    } else if (
        (player === "Rock" && computer === "Scissors") ||
        (player === "Paper" && computer === "Rock") ||
        (player === "Scissors" && computer === "Paper")
    ) {
        result.textContent = "You win!";
        result.classList.add("win");
        playerScore++;
    } else {
        result.textContent = "You lose!";
        result.classList.add("lose");
        computerScore++;
    }

    showScores();
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    moves.textContent = "Make your first move.";
    result.textContent = "";
    clearColor();
    showScores();
}

// Events
document.querySelector("#rock").addEventListener("click", () => play("Rock"));
document.querySelector("#paper").addEventListener("click", () => play("Paper"));
document.querySelector("#scissors").addEventListener("click", () => play("Scissors"));
document.querySelector("#reset").addEventListener("click", resetGame);