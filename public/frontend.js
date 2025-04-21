let speed = 5;

let drawingContext = document.getElementById("gameCanvas").getContext("2d");
let fieldHeight = 400;
let fieldWidth = 500;

let size = 30;
let currentCords = {
    x: 50, y: 50
};

let capturedKeys = {};
let keysFromServer = {};

document.addEventListener("keydown", (event) => {
    capturedKeys[event.key] = true
});

document.addEventListener("keyup", (event) => {
    capturedKeys[event.key] = false
});

function updateCoords() {
    if (keysFromServer.ArrowUp && currentCords.y > 0) currentCords.y -= speed;
    if (keysFromServer.ArrowDown && currentCords.y < fieldHeight - size) currentCords.y += speed;
    if (keysFromServer.ArrowLeft && currentCords.x > 0) currentCords.x -= speed;
    if (keysFromServer.ArrowRight && currentCords.x < fieldWidth - size) currentCords.x += speed;
}

function draw() {
    drawingContext.clearRect(0, 0, fieldWidth, fieldHeight);
    drawingContext.fillStyle = "blue";
    drawingContext.fillRect(currentCords.x, currentCords.y, size, size);
    requestAnimationFrame(draw);
}

draw();

// For 60 FPS we need rerender each 16.6 ms!
// average time diff between keypress and keyup is 100ms - like a ping


setInterval(() => {
    keysFromServer = {...capturedKeys};
    updateCoords();
}, 50);
