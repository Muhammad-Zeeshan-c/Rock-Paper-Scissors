let userScore = 0, botScore = 0;
let Round = 0;

let botChoice;
let gameOver = false;
let gameInProgress = false; 

let userScoreDisplay = document.querySelector("#your-score-count");
let botScoreDisplay = document.querySelector("#bot-score-count");
let RoundDisplay = document.querySelector("#Round-counter");

let availableChoices = document.querySelectorAll("#User-imgs .imgs");
let botImg = document.querySelector("#bot-choice-img");
let Result = document.querySelector("#Result");

let userStars = document.querySelectorAll(".user-star");
let botStars = document.querySelectorAll(".bot-star");

let Winner = document.querySelector("#winner-msg");
let body = document.querySelector("body");

function restartGame() {
    setTimeout(() => {
        Winner.style.display = "none";
        userScore = 0;
        botScore = 0;
        Round = 0;
        gameOver = false;
        gameInProgress = false;
        userScoreDisplay.innerText = userScore;
        botScoreDisplay.innerText = botScore;
        RoundDisplay.innerText = Round;
        Result.innerText = "";
        botImg.style.backgroundImage = 'none';
        botImg.innerHTML = `<i class="fa-solid fa-check"></i>`;

        userStars.forEach(star => {
            star.classList.remove("fa-solid");
            star.classList.add("fa-regular");
        });

        botStars.forEach(star => {
            star.classList.remove("fa-solid");
            star.classList.add("fa-regular");
        });
    }, 250);
}

const playGame = (userChoice) => {
    if (gameOver || gameInProgress) return;  //Logic to prevent click if game is in progress or over
    gameInProgress = true;

    botImg.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
    botImg.style.backgroundImage = "none";

    setTimeout(() => {
        const options = ["Rock", "Paper", "Scissors"];
        let randNum = Math.floor(Math.random() * 3);
        botChoice = options[randNum];

        botImg.innerHTML = "";
        botImg.style.backgroundImage = `url("Images/${botChoice.toLowerCase()}.svg")`;

        if (userChoice === botChoice) {
            Result.innerText = "It's a Tie!";
        } else if (
            (userChoice === "Rock" && botChoice === "Scissors") ||
            (userChoice === "Paper" && botChoice === "Rock") ||
            (userChoice === "Scissors" && botChoice === "Paper")
        ) {
            userScore++;
            userScoreDisplay.innerText = userScore;
            Result.innerText = "You Won This Round!";
            if (userScore > 0 && userScore <= 3) {
                const star = userStars[userScore - 1];
                star.classList.remove("fa-regular");
                star.classList.add("fa-solid");
            }
        } else {
            botScore++;
            botScoreDisplay.innerText = botScore;
            Result.innerText = "Bot Won This Round!";
            if (botScore > 0 && botScore <= 3) {
                const star = botStars[botScore - 1];
                star.classList.remove("fa-regular");
                star.classList.add("fa-solid");
            }
        }

        Round++;
        RoundDisplay.innerText = Round;

        if (userScore + botScore == 3) {
            gameOver = true;
            setTimeout(() => {
                if (userScore > botScore) {
                    Winner.innerText = "You Won The Game!!";
                } else {
                    Winner.innerText = "Bot Won The Game!!";
                }
                Winner.style.display = "flex";
                body.addEventListener("click", restartGameOnce);
            }, 500);
        }

        gameInProgress = false; 
    }, 500)
}

function restartGameOnce() {
    restartGame(); //function to restart game and enable clicks
    body.removeEventListener("click", restartGameOnce);
}

availableChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
