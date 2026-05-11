// Basic pet interaction logic

const pet = document.getElementById('pet');
const petContainer = document.getElementById('pet-container');

// Click to pet - shows heart animation
pet.addEventListener('click', (e) => {
    e.stopPropagation();

    // Create heart element
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;

    petContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 1000);

    console.log('Pet was petted!');
});

// Right-click context menu (placeholder for future)
pet.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    console.log('Right-click menu - coming soon!');
    // TODO: Implement context menu in future phase
});

console.log('Electron Pet is running!');