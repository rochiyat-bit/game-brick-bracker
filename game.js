// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game state
let gameState = {
    running: false,
    paused: false,
    started: false,
    soundEnabled: true
};

// Game variables
let score = 0;
let lives = 3;
let level = 1;
let highScore = 0;

// Canvas dimensions
let canvasWidth = 800;
let canvasHeight = 600;

// Paddle properties
let paddle = {
    width: 100,
    height: 15,
    x: 0,
    y: 0,
    speed: 8,
    dx: 0
};

// Ball properties
let ball = {
    radius: 8,
    x: 0,
    y: 0,
    dx: 0,
    dy: 0,
    speed: 4
};

// Brick properties
let brickRowCount = 5;
let brickColumnCount = 8;
let brickWidth = 90;
let brickHeight = 25;
let brickPadding = 5;
let brickOffsetTop = 60;
let brickOffsetLeft = 35;

let bricks = [];

// Colors for different brick rows
const brickColors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Turquoise
    '#45B7D1', // Blue
    '#FFA07A', // Light Salmon
    '#98D8C8', // Mint
    '#F7DC6F', // Yellow
    '#BB8FCE', // Purple
    '#85C1E2'  // Sky Blue
];

// Initialize canvas size
function initCanvas() {
    const container = canvas.parentElement;
    const containerWidth = container.offsetWidth;

    // Set canvas dimensions based on container width
    if (containerWidth < 600) {
        canvasWidth = containerWidth - 20;
        canvasHeight = 400;
    } else if (containerWidth < 800) {
        canvasWidth = 600;
        canvasHeight = 450;
    } else {
        canvasWidth = 800;
        canvasHeight = 600;
    }

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Adjust game elements based on canvas size
    adjustGameElements();
}

function adjustGameElements() {
    // Adjust paddle
    paddle.width = canvasWidth * 0.125;
    paddle.height = canvasHeight * 0.025;
    paddle.y = canvasHeight - 40;

    // Adjust ball
    ball.radius = canvasWidth * 0.01;

    // Adjust bricks
    brickColumnCount = Math.floor(canvasWidth / 100);
    brickRowCount = Math.min(5, Math.floor(canvasHeight / 150));
    brickWidth = (canvasWidth - (brickColumnCount + 1) * brickPadding * 2) / brickColumnCount;
    brickHeight = 25;
    brickOffsetTop = 60;
    brickOffsetLeft = brickPadding * 2;
}

// Initialize bricks
function createBricks() {
    bricks = [];
    const rowsForLevel = Math.min(5 + Math.floor(level / 3), 8);

    for (let c = 0; c < brickColumnCount; c++) {
        bricks[c] = [];
        for (let r = 0; r < rowsForLevel; r++) {
            bricks[c][r] = {
                x: c * (brickWidth + brickPadding) + brickOffsetLeft,
                y: r * (brickHeight + brickPadding) + brickOffsetTop,
                status: 1,
                color: brickColors[r % brickColors.length],
                points: (rowsForLevel - r) * 10
            };
        }
    }
}

// Reset ball position
function resetBall() {
    ball.x = canvasWidth / 2;
    ball.y = canvasHeight - 60;
    ball.dx = (Math.random() > 0.5 ? 1 : -1) * ball.speed;
    ball.dy = -ball.speed;
    ball.speed = 4 + (level - 1) * 0.5;
}

// Reset paddle position
function resetPaddle() {
    paddle.x = (canvasWidth - paddle.width) / 2;
    paddle.dx = 0;
}

// Initialize game
function initGame() {
    initCanvas();
    createBricks();
    resetPaddle();
    resetBall();
    loadHighScore();
    updateUI();
}

// Draw paddle
function drawPaddle() {
    const gradient = ctx.createLinearGradient(paddle.x, paddle.y, paddle.x, paddle.y + paddle.height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#667eea';
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.shadowBlur = 0;
}

// Draw ball
function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#fff';
    ctx.fill();
    ctx.closePath();
    ctx.shadowBlur = 0;
}

// Draw bricks
function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < bricks[c].length; r++) {
            if (bricks[c][r].status === 1) {
                const brick = bricks[c][r];

                // Draw brick with gradient
                const gradient = ctx.createLinearGradient(
                    brick.x, brick.y,
                    brick.x, brick.y + brickHeight
                );
                gradient.addColorStop(0, brick.color);
                gradient.addColorStop(1, adjustBrightness(brick.color, -20));

                ctx.fillStyle = gradient;
                ctx.fillRect(brick.x, brick.y, brickWidth, brickHeight);

                // Draw border
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.lineWidth = 2;
                ctx.strokeRect(brick.x, brick.y, brickWidth, brickHeight);
            }
        }
    }
}

// Helper function to adjust color brightness
function adjustBrightness(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

// Collision detection
function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < bricks[c].length; r++) {
            const brick = bricks[c][r];
            if (brick.status === 1) {
                if (ball.x + ball.radius > brick.x &&
                    ball.x - ball.radius < brick.x + brickWidth &&
                    ball.y + ball.radius > brick.y &&
                    ball.y - ball.radius < brick.y + brickHeight) {

                    ball.dy = -ball.dy;
                    brick.status = 0;
                    score += brick.points;
                    updateUI();

                    // Play sound effect
                    playSound('brick');

                    // Check if level complete
                    if (checkLevelComplete()) {
                        levelComplete();
                    }
                }
            }
        }
    }
}

// Check if level is complete
function checkLevelComplete() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < bricks[c].length; r++) {
            if (bricks[c][r].status === 1) {
                return false;
            }
        }
    }
    return true;
}

// Level complete
function levelComplete() {
    gameState.running = false;
    playSound('levelComplete');
    showScreen('levelCompleteScreen');
}

// Move paddle
function movePaddle() {
    paddle.x += paddle.dx;

    // Boundary detection
    if (paddle.x < 0) {
        paddle.x = 0;
    }
    if (paddle.x + paddle.width > canvasWidth) {
        paddle.x = canvasWidth - paddle.width;
    }
}

// Move ball
function moveBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Wall collision (left and right)
    if (ball.x + ball.radius > canvasWidth || ball.x - ball.radius < 0) {
        ball.dx = -ball.dx;
        playSound('wall');
    }

    // Wall collision (top)
    if (ball.y - ball.radius < 0) {
        ball.dy = -ball.dy;
        playSound('wall');
    }

    // Paddle collision
    if (ball.y + ball.radius > paddle.y &&
        ball.y - ball.radius < paddle.y + paddle.height &&
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.width) {

        // Calculate hit position on paddle (-1 to 1)
        const hitPos = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);

        // Adjust ball angle based on hit position
        ball.dx = hitPos * ball.speed * 1.5;
        ball.dy = -Math.abs(ball.dy);

        playSound('paddle');
    }

    // Ball out of bounds (bottom)
    if (ball.y + ball.radius > canvasHeight) {
        lives--;
        updateUI();
        playSound('lost');

        if (lives === 0) {
            gameOver();
        } else {
            resetBall();
            resetPaddle();
        }
    }
}

// Draw everything
function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Draw gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvasHeight);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw game elements
    drawBricks();
    drawPaddle();
    drawBall();

    // Draw effects
    drawParticles();
}

// Particle system for effects
let particles = [];

function createParticle(x, y, color) {
    for (let i = 0; i < 10; i++) {
        particles.push({
            x: x,
            y: y,
            dx: (Math.random() - 0.5) * 4,
            dy: (Math.random() - 0.5) * 4,
            radius: Math.random() * 3 + 1,
            color: color,
            life: 1
        });
    }
}

function drawParticles() {
    particles = particles.filter(particle => {
        particle.x += particle.dx;
        particle.y += particle.dy;
        particle.life -= 0.02;

        if (particle.life > 0) {
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            return true;
        }
        return false;
    });
}

// Game loop
function gameLoop() {
    if (gameState.running && !gameState.paused) {
        movePaddle();
        moveBall();
        collisionDetection();
        draw();
    }

    requestAnimationFrame(gameLoop);
}

// Update UI
function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('lives').textContent = lives;
    document.getElementById('level').textContent = level;
    document.getElementById('highScore').textContent = highScore;
}

// Show screen
function showScreen(screenId) {
    const screens = ['startScreen', 'gameOverScreen', 'levelCompleteScreen', 'pauseScreen'];
    screens.forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

// Hide all screens
function hideAllScreens() {
    const screens = ['startScreen', 'gameOverScreen', 'levelCompleteScreen', 'pauseScreen'];
    screens.forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
}

// Start game
function startGame() {
    gameState.started = true;
    gameState.running = true;
    gameState.paused = false;
    hideAllScreens();
    initGame();
    gameLoop();
}

// Next level
function nextLevel() {
    level++;
    createBricks();
    resetBall();
    resetPaddle();
    gameState.running = true;
    hideAllScreens();
}

// Game over
function gameOver() {
    gameState.running = false;
    playSound('gameOver');

    document.getElementById('finalScore').textContent = score;

    // Check and save high score
    if (score > highScore) {
        highScore = score;
        saveHighScore();
        document.getElementById('highScoreMsg').textContent = '🎉 New High Score!';
    } else {
        document.getElementById('highScoreMsg').textContent = '';
    }

    showScreen('gameOverScreen');
}

// Restart game
function restartGame() {
    score = 0;
    lives = 3;
    level = 1;
    startGame();
}

// Pause game
function pauseGame() {
    if (gameState.running) {
        gameState.paused = true;
        showScreen('pauseScreen');
    }
}

// Resume game
function resumeGame() {
    gameState.paused = false;
    hideAllScreens();
}

// Main menu
function mainMenu() {
    gameState.running = false;
    gameState.paused = false;
    gameState.started = false;
    score = 0;
    lives = 3;
    level = 1;
    updateUI();
    showScreen('startScreen');
}

// LocalStorage functions
function saveHighScore() {
    try {
        localStorage.setItem('breakoutHighScore', highScore.toString());
    } catch (e) {
        console.error('Failed to save high score:', e);
    }
}

function loadHighScore() {
    try {
        const saved = localStorage.getItem('breakoutHighScore');
        if (saved) {
            highScore = parseInt(saved);
        }
    } catch (e) {
        console.error('Failed to load high score:', e);
    }
}

// Sound effects (simple beep sounds using Web Audio API)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (!gameState.soundEnabled) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch(type) {
        case 'brick':
            oscillator.frequency.value = 800;
            gainNode.gain.value = 0.1;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
        case 'paddle':
            oscillator.frequency.value = 400;
            gainNode.gain.value = 0.1;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
        case 'wall':
            oscillator.frequency.value = 300;
            gainNode.gain.value = 0.05;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.05);
            break;
        case 'lost':
            oscillator.frequency.value = 200;
            gainNode.gain.value = 0.2;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.3);
            break;
        case 'levelComplete':
            oscillator.frequency.value = 600;
            gainNode.gain.value = 0.2;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.5);
            break;
        case 'gameOver':
            oscillator.frequency.value = 150;
            gainNode.gain.value = 0.2;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.5);
            break;
    }
}

// Toggle sound
function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    const muteBtn = document.getElementById('muteBtn');
    muteBtn.textContent = gameState.soundEnabled ? '🔊 Sound' : '🔇 Muted';
    muteBtn.classList.toggle('muted');
}

// Keyboard controls
let rightPressed = false;
let leftPressed = false;

document.addEventListener('keydown', (e) => {
    if (e.key === 'Right' || e.key === 'ArrowRight') {
        rightPressed = true;
    } else if (e.key === 'Left' || e.key === 'ArrowLeft') {
        leftPressed = true;
    } else if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (gameState.running && !gameState.paused) {
            pauseGame();
        } else if (gameState.paused) {
            resumeGame();
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'Right' || e.key === 'ArrowRight') {
        rightPressed = false;
    } else if (e.key === 'Left' || e.key === 'ArrowLeft') {
        leftPressed = false;
    }
});

// Update paddle movement based on keyboard
setInterval(() => {
    if (rightPressed) {
        paddle.dx = paddle.speed;
    } else if (leftPressed) {
        paddle.dx = -paddle.speed;
    } else {
        paddle.dx = 0;
    }
}, 10);

// Mouse controls
canvas.addEventListener('mousemove', (e) => {
    if (gameState.running && !gameState.paused) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const mouseX = (e.clientX - rect.left) * scaleX;

        paddle.x = mouseX - paddle.width / 2;

        // Boundary check
        if (paddle.x < 0) paddle.x = 0;
        if (paddle.x + paddle.width > canvasWidth) {
            paddle.x = canvasWidth - paddle.width;
        }
    }
});

// Touch controls for mobile
let touchStartX = 0;

canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    touchStartX = (e.touches[0].clientX - rect.left) * scaleX;
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (gameState.running && !gameState.paused) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const touchX = (e.touches[0].clientX - rect.left) * scaleX;

        paddle.x = touchX - paddle.width / 2;

        // Boundary check
        if (paddle.x < 0) paddle.x = 0;
        if (paddle.x + paddle.width > canvasWidth) {
            paddle.x = canvasWidth - paddle.width;
        }
    }
}, { passive: false });

canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
}, { passive: false });

// Button event listeners
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', restartGame);
document.getElementById('nextLevelBtn').addEventListener('click', nextLevel);
document.getElementById('pauseBtn').addEventListener('click', pauseGame);
document.getElementById('resumeBtn').addEventListener('click', resumeGame);
document.getElementById('mainMenuBtn').addEventListener('click', mainMenu);
document.getElementById('muteBtn').addEventListener('click', toggleSound);

// Window resize handler
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (!gameState.started) {
            initCanvas();
            draw();
        }
    }, 250);
});

// Initialize on load
window.addEventListener('load', () => {
    initGame();
    draw();
});

// Prevent default touch behavior
document.body.addEventListener('touchmove', (e) => {
    if (e.target === canvas) {
        e.preventDefault();
    }
}, { passive: false });
