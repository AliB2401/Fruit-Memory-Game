document.addEventListener("DOMContentLoaded", () => {
    const fruits = ["apple", "banana", "mango", "strawberry", "blueberry", "pineapple", "grapes", "watermelon", "orange", "pomegranate"];
    let sequence = [];
    let playerSequence = [];
    let score = 0;

    const introScreen = document.getElementById("intro-screen");
    const gameScreen = document.getElementById("game-screen");
    const resultScreen = document.getElementById("result-screen");
    const fruitContainer = document.getElementById("fruit-container");
    const instruction = document.getElementById("instruction");
    const scoreDisplay = document.getElementById("score");
    const resultMessage = document.getElementById("result-message");

    document.getElementById("start-game").addEventListener("click", () => {
        const playerName = document.getElementById("player-name").value;
        const favColor = document.getElementById("fav-color").value;
        
        if (!playerName) {
            alert("Please enter your name!");
            return;
        }
        
        document.getElementById("greeting").innerText = `Hello, ${playerName}! Get ready!`;
        document.body.style.backgroundColor = favColor;
        
        introScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");
        
        startNewRound();
    });

    function startNewRound() {
        playerSequence = [];
        sequence.push(fruits[Math.floor(Math.random() * fruits.length)]);
        displaySequence();
    }

    function displaySequence() {
        instruction.innerText = "Watch the pattern!";
        fruitContainer.innerHTML = "";
        
        sequence.forEach((fruit, index) => {
            setTimeout(() => {
                const fruitDiv = document.createElement("div");
                fruitDiv.innerText = fruit;
                fruitDiv.classList.add("fruit");
                fruitContainer.appendChild(fruitDiv);
                
                setTimeout(() => {
                    fruitDiv.remove();
                }, 800);
            }, index * 1000);
        });
        
        setTimeout(() => {
            instruction.innerText = "Now it's your turn!";
            enablePlayerInput();
        }, sequence.length * 1000);
    }

    function enablePlayerInput() {
        fruitContainer.innerHTML = "";
        fruits.forEach(fruit => {
            const btn = document.createElement("button");
            btn.innerText = fruit;
            btn.classList.add("fruit-btn");
            btn.addEventListener("click", () => handlePlayerInput(fruit));
            fruitContainer.appendChild(btn);
        });
    }

    function handlePlayerInput(fruit) {
        playerSequence.push(fruit);
        if (playerSequence[playerSequence.length - 1] !== sequence[playerSequence.length - 1]) {
            endGame();
            return;
        }
        if (playerSequence.length === sequence.length) {
            score++;
            scoreDisplay.innerText = `Score: ${score}`;
            setTimeout(startNewRound, 1000);
        }
    }

    function endGame() {
        gameScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");
        resultMessage.innerText = `Game Over! Your final score: ${score}`;
    }

    document.getElementById("play-again").addEventListener("click", () => {
        sequence = [];
        score = 0;
        scoreDisplay.innerText = "Score: 0";
        resultScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");
        startNewRound();
    });
});
