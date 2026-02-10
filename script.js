let hugCount = 0;
const music = document.getElementById('bgMusic');

// --- STEP 1: START ---
function startGame() {
    // Start music at 32 seconds
    music.currentTime = 15;
    music.play().catch(e => console.log("Audio waiting for interaction"));
    switchScreen(1, 2);
    
    // Simulate walking
    setTimeout(() => {
        document.querySelector('.fill').style.width = "100%";
    }, 500);
}

// --- NAVIGATION HELPER ---
function switchScreen(from, to) {
    document.getElementById(`screen-${from}`).classList.add('hidden');
    document.getElementById(`screen-${from}`).classList.remove('active');
    
    const next = document.getElementById(`screen-${to}`);
    next.classList.remove('hidden');
    next.classList.add('active');
}

// --- SPECIFIC STEP FUNCTIONS ---

function nextStep(current) {
    switchScreen(current, current + 1);
}

// Step 3: Turn on lights
function turnOnLights() {
    const screen = document.getElementById('screen-3');
    screen.style.background = "#fff"; // Flash white
    screen.classList.remove('dark-overlay');
    screen.querySelector('h2').innerText = "Much Better! ✨";
    screen.querySelector('p').innerText = "Thanks for lighting up his world.";
    
    setTimeout(() => {
        nextStep(3);
    }, 1500);
}

// Step 4: Feed Teddy
function feedTeddy() {
    const btn = document.querySelector('#screen-4 button');
    btn.innerText = "Yummy! 😋";
    setTimeout(() => {
        nextStep(4);
    }, 1000);
}

// Step 5: Kiss Boo Boo
function kissBooBoo() {
    // 1. Create floating hearts
    for(let i=0; i<5; i++) {
        const heart = document.createElement('div');
        heart.innerText = "❤️";
        heart.classList.add('heart-float');
        heart.style.left = Math.random() * 80 + 10 + "%";
        heart.style.top = "50%";
        document.getElementById('screen-5').appendChild(heart);
    }

    // 2. Heal Teddy
    const img = document.querySelector('.fallen');
    img.classList.remove('fallen');
    img.classList.add('healed');
    
    document.querySelector('#screen-5 h2').innerText = "He is healed! 🦸‍♀️";
    
    setTimeout(() => {
        nextStep(5);
    }, 1500);
}

// Step 6: Hug Meter
function fillHug() {
    hugCount += 12; // 8-9 clicks to finish
    const bar = document.getElementById('hug-bar');
    const btn = document.getElementById('hug-btn');
    
    if(hugCount > 100) hugCount = 100;
    bar.style.width = hugCount + '%';
    
    // Pulse animation
    btn.style.transform = "scale(0.9)";
    setTimeout(() => btn.style.transform = "scale(1)", 100);

    if (hugCount >= 100) {
        btn.innerText = "Fully Charged! 🔋";
        btn.disabled = true;
        setTimeout(() => {
            nextStep(6);
            fireConfetti();
        }, 800);
    }
}

// --- CONFETTI ---
function fireConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff8fa3', '#fff'] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff8fa3', '#fff'] });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}