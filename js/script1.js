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
                const fruitImg = document.createElement("img");
                fruitImg.src = `images/${fruit}.png`;
                fruitImg.alt = fruit;
                fruitImg.classList.add("fruit");
                fruitImg.style.width = "80px";
                fruitImg.style.height = "80px";
                fruitContainer.appendChild(fruitImg);
    
                // Add a flashing effect (border highlight)
                fruitImg.classList.add("highlight");
    
                setTimeout(() => {
                    fruitImg.classList.remove("highlight"); // Remove highlight
                    fruitImg.remove(); // Remove fruit image aftr a short time
                }, 600);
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
            const btn = document.createElement("img");
            btn.src = `images/${fruit}.png`;
            btn.alt = fruit;
            btn.classList.add("fruit-btn");
            btn.style.width = "80px";
            btn.style.height = "80px";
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

    const helpButton = document.getElementById("help-button");
    helpButton.addEventListener("click", () => {
        const helpText = document.getElementById("help-text");
        helpText.classList.toggle("hidden");
});

});
