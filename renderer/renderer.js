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

// Click to pet - every 5 clicks triggers a jump
const petBody = document.querySelector('.pet-body');
let clickCount = 0;
let jumpTimeout = null;

pet.addEventListener('click', (e) => {
    e.stopPropagation();
    clickCount++;

    if (clickCount >= 5) {
        clickCount = 0;
        clearTimeout(jumpTimeout);
        petBody.style.animation = 'none';
        petBody.offsetHeight; // force reflow to restart animation
        petBody.style.animation = 'jump 0.6s ease-in-out';
        jumpTimeout = setTimeout(() => {
            petBody.style.animation = '';
        }, 600);
    }

    // Create heart element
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