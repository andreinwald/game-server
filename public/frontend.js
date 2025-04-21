const FPS = 60;
let speed = 500 / FPS;

let drawingContext = document.getElementById("gameCanvas").getContext("2d");
let fieldHeight = 400;
let fieldWidth = 500;

let size = 30;
let currentCords = {
    x: 50, y: 50
};

let pressedKeys = {};

document.addEventListener("keydown", (event) => {
    pressedKeys[event.key] = true
});

document.addEventListener("keyup", (event) => {
    pressedKeys[event.key] = false
});

function update() {
    if (pressedKeys.ArrowUp && currentCords.y > 0) currentCords.y -= speed;
    if (pressedKeys.ArrowDown && currentCords.y < fieldHeight - size) currentCords.y += speed;
    if (pressedKeys.ArrowLeft && currentCords.x > 0) currentCords.x -= speed;
    if (pressedKeys.ArrowRight && currentCords.x < fieldWidth - size) currentCords.x += speed;
}

function draw() {
    drawingContext.clearRect(0, 0, fieldWidth, fieldHeight);
    drawingContext.fillStyle = "blue";
    drawingContext.fillRect(currentCords.x, currentCords.y, size, size);
}

// For 60 FPS we need rerender each 16.6 ms!
// average time diff between keypress and keyup is 100ms - like a ping

setInterval(() => {
    update();
    draw();
}, 1000 / FPS);
