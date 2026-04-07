const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// 🔥 SETTINGS
const gridSize = 20;

// Force perfect grid alignment
canvas.width = Math.floor(canvas.width / gridSize) * gridSize;
canvas.height = Math.floor(canvas.height / gridSize) * gridSize;

const tileCountX = canvas.width / gridSize;
const tileCountY = canvas.height / gridSize;

// 🎮 GAME VARIABLES
let snake, direction, food, score, gameLoop, speed;

// 🚀 START GAME
function startGame() {
    snake = [{ x: 10, y: 10 }];
    direction = { x: 1, y: 0 };
    score = 0;
    speed = 120;

    food = randomFood();

    document.getElementById("score").innerText = score;

    clearInterval(gameLoop);
    gameLoop = setInterval(drawGame, speed);
}

// 🎮 MAIN GAME LOOP
function drawGame() {
    moveSnake();

    // 🍎 Eat food FIRST
    if (snake[0].x === food.x && snake[0].y === food.y) {
        score++;
        document.getElementById("score").innerText = score;

        // ⚡ Increase speed
        if (speed > 60) {
            speed -= 5;
            clearInterval(gameLoop);
            gameLoop = setInterval(drawGame, speed);
        }

        food = randomFood();
    } else {
        snake.pop();
    }

    // 💥 Collision check
    if (checkCollision()) {
        clearInterval(gameLoop);
        alert("Game Over! Score: " + score);
        return;
    }

    drawCanvas();
}

// 🐍 MOVE SNAKE
function moveSnake() {
    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    snake.unshift(head);
}

// 💥 COLLISION CHECK
function checkCollision() {
    const head = snake[0];

    // Wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= tileCountX ||
        head.y >= tileCountY
    ) return true;

    // Self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }

    return false;
}

// 🎨 DRAW EVERYTHING
function drawCanvas() {
    // Clear canvas
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 🐍 Snake (rounded modern look)
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ffcc" : "#00cc99";

        ctx.beginPath();
        ctx.roundRect(
            part.x * gridSize,
            part.y * gridSize,
            gridSize - 2,
            gridSize - 2,
            6
        );
        ctx.fill();
    });

    // 🍎 Food (perfectly aligned circle)
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// 🍎 RANDOM FOOD (SAFE SPAWN)
function randomFood() {
    let newFood;

    while (true) {
        newFood = {
            x: Math.floor(Math.random() * tileCountX),
            y: Math.floor(Math.random() * tileCountY)
        };

        // ❌ Avoid snake body
        let onSnake = snake.some(part =>
            part.x === newFood.x && part.y === newFood.y
        );

        if (!onSnake) break;
    }

    return newFood;
}

// 🎮 CONTROLS
document.addEventListener("keydown", e => {
    switch (e.key) {
        case "ArrowUp":
            if (direction.y === 0) direction = { x: 0, y: -1 };
            break;
        case "ArrowDown":
            if (direction.y === 0) direction = { x: 0, y: 1 };
            break;
        case "ArrowLeft":
            if (direction.x === 0) direction = { x: -1, y: 0 };
            break;
        case "ArrowRight":
            if (direction.x === 0) direction = { x: 1, y: 0 };
            break;
    }
});