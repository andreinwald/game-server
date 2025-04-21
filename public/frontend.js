let drawingContext = document.getElementById("gameCanvas").getContext("2d");
let fieldHeight = 400;
let fieldWidth = 500;

let speed = 5;
let block = {
    x: 50, y: 50, size: 30
};

let pressedKeys = {
    ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false
};

document.addEventListener("keydown", (event) => {
    if (event.key in pressedKeys) {
        pressedKeys[event.key] = true
    }
});

document.addEventListener("keyup", (event) => {
    if (event.key in pressedKeys) {
        pressedKeys[event.key] = false
    }
});

function update() {
    if (pressedKeys.ArrowUp && block.y > 0) block.y -= speed;
    if (pressedKeys.ArrowDown && block.y < fieldHeight - block.size) block.y += speed;
    if (pressedKeys.ArrowLeft && block.x > 0) block.x -= speed;
    if (pressedKeys.ArrowRight && block.x < fieldWidth - block.size) block.x += speed;
}

function draw() {
    drawingContext.clearRect(0, 0, fieldWidth, fieldHeight);
    drawingContext.fillStyle = "blue";
    drawingContext.fillRect(block.x, block.y, block.size, block.size);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
