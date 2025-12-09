const canvas = document.getElementById('matrix-rain-canvas');
const ctx = canvas.getContext('2d');

// --- Initialization ---

// Set the canvas size to the window size
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

// Array of characters (Katakana, Latin, and Numerals for authentic look)
const katakana = 'アァカサタナハマヤラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨロヲゴゾドボポヴッン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numerals = '0123456789';
const characters = katakana + latin + numerals;

const fontSize = 16;
// Calculate the number of columns based on canvas width and font size
const columns = width / fontSize;

// Initialize an array to track the Y position of each falling rain column
const drops = [];
for (let i = 0; i < columns; i++) {
    // Start each column randomly at the top
    drops[i] = 1; 
}

// --- Drawing Function ---
function draw() {
    // 1. FADE EFFECT: Draw a semi-transparent black rectangle over the previous frame
    // This creates the "trails" for the falling characters.
    ctx.fillStyle = 'rgba(26, 26, 46, 0.05)'; // Uses your background color (1a1a2e) with high transparency
    ctx.fillRect(0, 0, width, height);

    // 2. TEXT STYLE: Set the color and font for the characters
    ctx.font = fontSize + 'px monospace';
    // Classic Matrix Green
    ctx.fillStyle = '#00FF41'; 

    // 3. DRAW CHARACTERS: Iterate through each drop (column)
    for (let i = 0; i < drops.length; i++) {
        // Randomly select a character
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        
        // Calculate the X and Y position
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Draw the character
        ctx.fillText(text, x, y);

        // 4. RESET THE DROP: If the drop reaches the bottom, send it back to the top
        // (1 in 20 chance to reset early for a more "rainy" look)
        if (y > height && Math.random() > 0.975) {
            drops[i] = 0; // Reset to the top
        }
        
        // Move the drop down for the next frame
        drops[i]++;
    }
}

// --- Animation Loop ---
// Set the interval for the animation (controls the speed, lower number = faster)
let interval = setInterval(draw, 33); // Approximately 30 FPS

// --- Responsiveness ---
// Handle window resizing to keep the rain full-screen
window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    
    // Recalculate drops for the new number of columns
    const newColumns = Math.floor(width / fontSize);
    drops.length = newColumns;
    for (let i = 0; i < newColumns; i++) {
        if (drops[i] === undefined) {
            drops[i] = 0;
        }
    }
});