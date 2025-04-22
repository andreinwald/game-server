let drawingContext = document.getElementById("gameCanvas").getContext("2d");
let fieldHeight = 400;
let fieldWidth = 500;

let size = 30;
let currentCords = {
    x: 50, y: 300
};

let capturedKeys = {};

document.addEventListener("keydown", (event) => {
    if (!capturedKeys[event.key]) {
        capturedKeys[event.key] = performance.now();
    }
});

document.addEventListener("keyup", (event) => {
    capturedKeys[event.key] = false
});

const SPEED_PER_MS = 0.03;

function updateCoords() {
    let keyHandlers = {
        'ArrowUp': (pressedMs) => currentCords.y -= SPEED_PER_MS * pressedMs,
        'ArrowDown': (pressedMs) => currentCords.y += SPEED_PER_MS * pressedMs,
        'ArrowLeft': (pressedMs) => currentCords.x -= SPEED_PER_MS * pressedMs,
        'ArrowRight': (pressedMs) => currentCords.x += SPEED_PER_MS * pressedMs,
    };
    let timeNow = performance.now();
    for (let key in keyHandlers) {
        if (!capturedKeys[key]) {
            continue;
        }
        let diff = timeNow - capturedKeys[key];
        keyHandlers[key](diff);
    }

    if (currentCords.y < 0) {
        currentCords.y = 0;
    }
    if (currentCords.x < 0) {
        currentCords.x = 0;
    }
    if (currentCords.y > fieldHeight - size) {
        currentCords.y = fieldHeight - size;
    }
    if (currentCords.x > fieldWidth - size) {
        currentCords.x = fieldWidth - size;
    }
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
    updateCoords();
}, 50);

fetch('http://localhost:3000/process_keys', {
    method: 'POST',
    body: JSON.stringify({hello: 'there'})
});