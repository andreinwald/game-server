let drawingContext = document.getElementById("gameCanvas").getContext("2d");
let fieldHeight = 400;
let fieldWidth = 500;

let block = {
    x: 50, y: 50, size: 30, speed: 5
};

let keys = {
    ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false
};

document.addEventListener("keydown", (e) => {
    if (e.key in keys) {
        keys[e.key] = true
    }
});

document.addEventListener("keyup", (e) => {
    if (e.key in keys) {
        keys[e.key] = false
    }
});

function update() {
    if (keys.ArrowUp && block.y > 0) block.y -= block.speed;
    if (keys.ArrowDown && block.y < fieldHeight - block.size) block.y += block.speed;
    if (keys.ArrowLeft && block.x > 0) block.x -= block.speed;
    if (keys.ArrowRight && block.x < fieldWidth - block.size) block.x += block.speed;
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
