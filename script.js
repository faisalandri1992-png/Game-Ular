const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

const box = 20; // Ukuran satu kotak (ular dan makanan)
let score = 0;
let direction = 'right';
let game;

let snake = [];
snake[0] = { x: 9 * box, y: 10 * box }; // Posisi awal ular

let food = {}; // Posisi makanan

function createFood() {
    food = {
        x: Math.floor(Math.random() * 19 + 1) * box,
        y: Math.floor(Math.random() * 19 + 1) * box
    };
}

document.addEventListener('keydown', changeDirection);

function changeDirection(event) {
    if (event.keyCode == 37 && direction != 'right') {
        direction = 'left';
    } else if (event.keyCode == 38 && direction != 'down') {
        direction = 'up';
    } else if (event.keyCode == 39 && direction != 'left') {
        direction = 'right';
    } else if (event.keyCode == 40 && direction != 'up') {
        direction = 'down';
    }
}

function draw() {
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? '#4CAF50' : '#8BC34A';
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = '#111';
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = '#F44336';
    ctx.fillRect(food.x, food.y, box, box);

    // Posisi kepala ular yang baru
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (direction == 'left') snakeX -= box;
    if (direction == 'up') snakeY -= box;
    if (direction == 'right') snakeX += box;
    if (direction == 'down') snakeY += box;

    // Jika ular makan makanan
    if (snakeX == food.x && snakeY == food.y) {
        score++;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop(); // Menghapus ekor
    }

    let newHead = { x: snakeX, y: snakeY };

    // Cek tabrakan dengan dinding atau diri sendiri
    if (snakeX < 0 || snakeX > canvas.width - box || snakeY < 0 || snakeY > canvas.height - box || collision(newHead, snake)) {
        clearInterval(game);
        alert('Game Over! Skor Anda: ' + score);
    }

    snake.unshift(newHead); // Menambah kepala baru
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

function startGame() {
    score = 0;
    scoreElement.textContent = score;
    direction = 'right';
    snake = [{ x: 9 * box, y: 10 * box }];
    createFood();
    clearInterval(game);
    game = setInterval(draw, 100);
}

restartBtn.addEventListener('click', startGame);

// Memulai game saat halaman pertama kali dimuat
startGame();