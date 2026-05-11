// Basic pet interaction logic

const { ipcRenderer } = require('electron');
const pet = document.getElementById('pet');
const petContainer = document.getElementById('pet-container');

// Drag the window by clicking anywhere
let dragging = false;
let dragStartScreen = { x: 0, y: 0 };
let winStartPos = { x: 0, y: 0 };

document.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    dragStartScreen = { x: e.screenX, y: e.screenY };
    // Ask main for current window position via a synchronous approach:
    // We track from the last known move, initialized from screen offset
    winStartPos = {
        x: window.screenX,
        y: window.screenY
    };
});

document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const dx = e.screenX - dragStartScreen.x;
    const dy = e.screenY - dragStartScreen.y;
    ipcRenderer.send('move-window', {
        x: winStartPos.x + dx,
        y: winStartPos.y + dy
    });
});

document.addEventListener('mouseup', () => {
    dragging = false;
});

const petBody = document.querySelector('.pet-body');

function playAnimation(name, duration) {
    petBody.style.animation = 'none';
    petBody.offsetHeight; // force reflow
    petBody.style.animation = `${name} ${duration}ms ease-in-out`;
    return new Promise(resolve => setTimeout(() => {
        petBody.style.animation = '';
        resolve();
    }, duration));
}

// Random idle jumps every 8–20 seconds
function scheduleIdleJump() {
    const delay = 8000 + Math.random() * 12000;
    setTimeout(async () => {
        await playAnimation('jump', 600);
        scheduleIdleJump();
    }, delay);
}
scheduleIdleJump();

// Click to pet
let clickCount = 0;
let clickResetTimer = null;
const CLICK_WINDOW_MS = 3000;

pet.addEventListener('click', (e) => {
    e.stopPropagation();
    clickCount++;

    clearTimeout(clickResetTimer);
    clickResetTimer = setTimeout(() => { clickCount = 0; }, CLICK_WINDOW_MS);

    if (clickCount >= 20) {
        clickCount = 0;
        clearTimeout(clickResetTimer);
        playAnimation('backflip', 700);
    } else if (clickCount % 5 === 0) {
        playAnimation('jump', 600);
    }

    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;
    petContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
});

// Right-click context menu (placeholder for future)
pet.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    console.log('Right-click menu - coming soon!');
    // TODO: Implement context menu in future phase
});

console.log('Electron Pet is running!');