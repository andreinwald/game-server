import {sleep} from "./Sleep.js";

let fieldHeight = 400;
let fieldWidth = 500;
let size = 30;
const SPEED_PER_MS = 0.03;

export async function processKeys(res, req, requestData) {
    let {currentCords, capturedKeys, timeAtRequest} = requestData;
    let keyHandlers = {
        'ArrowUp': (pressedMs) => currentCords.y -= SPEED_PER_MS * pressedMs,
        'ArrowDown': (pressedMs) => currentCords.y += SPEED_PER_MS * pressedMs,
        'ArrowLeft': (pressedMs) => currentCords.x -= SPEED_PER_MS * pressedMs,
        'ArrowRight': (pressedMs) => currentCords.x += SPEED_PER_MS * pressedMs,
    };
    for (let key in keyHandlers) {
        if (!capturedKeys[key]) {
            continue;
        }
        let diff = timeAtRequest - capturedKeys[key];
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
    await sleep( 50 / 1000); // imitate real network latency
    return {currentCords};
}