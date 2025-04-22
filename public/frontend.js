let drawingContext = document.getElementById("gameCanvas").getContext("2d");
let fieldHeight = 400;
let fieldWidth = 500;
let size = 30;

let capturedKeys = {};

let currentCords = {
    x: 200,
    y: 200,
}

document.addEventListener("keydown", (event) => {
    if (!capturedKeys[event.key]) {
        capturedKeys[event.key] = performance.now();
    }
});

document.addEventListener("keyup", (event) => {
    capturedKeys[event.key] = false
});

function draw() {
    drawingContext.clearRect(0, 0, fieldWidth, fieldHeight);
    drawingContext.fillStyle = "blue";
    drawingContext.fillRect(currentCords.x, currentCords.y, size, size);
    requestAnimationFrame(draw);
}

draw();

async function syncWithServer() {
    let response = await fetch('http://localhost:3000/process_keys', {
        method: 'POST',
        body: JSON.stringify({
            currentCords,
            capturedKeys,
            timeAtRequest: performance.now(),
        })
    });
    let data = await response.json();
    currentCords = data.currentCords;
    await syncWithServer();
}

syncWithServer();