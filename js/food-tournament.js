/**
 * Food Tournament - This or That!
 * Pick your favorite food until one becomes the KING! 👑
 * Made with love for Nuria & Camo ❤️
 */

// ============================================
// Food Data with Reliable Images
// ============================================

const FOODS = [
    // Italian
    {
        id: 1,
        name: "Pizza",
        emoji: "🍕",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Pasta Carbonara",
        emoji: "🍝",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Lasagna",
        emoji: "🍝",
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Tiramisu",
        emoji: "🍰",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop"
    },
    // American
    {
        id: 5,
        name: "Burger",
        emoji: "🍔",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Hot Dog",
        emoji: "🌭",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Hotdog_-_Evan_Swigart.jpg/800px-Hotdog_-_Evan_Swigart.jpg"
    },
    {
        id: 7,
        name: "Fried Chicken",
        emoji: "🍗",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=400&fit=crop"
    },
    {
        id: 8,
        name: "French Fries",
        emoji: "🍟",
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=400&fit=crop"
    },
    {
        id: 9,
        name: "Mac & Cheese",
        emoji: "🧀",
        image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&h=400&fit=crop"
    },
    // Mexican
    {
        id: 10,
        name: "Tacos",
        emoji: "🌮",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=400&fit=crop"
    },
    {
        id: 11,
        name: "Burrito",
        emoji: "🌯",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        name: "Nachos",
        emoji: "🧀",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=400&fit=crop"
    },
    {
        id: 13,
        name: "Guacamole",
        emoji: "🥑",
        image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=400&fit=crop"
    },
    // Japanese
    {
        id: 14,
        name: "Sushi",
        emoji: "🍣",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=400&fit=crop"
    },
    {
        id: 15,
        name: "Ramen",
        emoji: "🍜",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop"
    },
    {
        id: 16,
        name: "Gyoza",
        emoji: "🥟",
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=400&fit=crop"
    },
    // Chinese
    {
        id: 17,
        name: "Dim Sum",
        emoji: "🥟",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=400&fit=crop"
    },
    {
        id: 18,
        name: "Fried Rice",
        emoji: "🍚",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=400&fit=crop"
    },
    // Thai
    {
        id: 19,
        name: "Pad Thai",
        emoji: "🍜",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=400&fit=crop"
    },
    {
        id: 20,
        name: "Green Curry",
        emoji: "🍛",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=400&fit=crop"
    },
    // Indian
    {
        id: 21,
        name: "Butter Chicken",
        emoji: "🍛",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=400&fit=crop"
    },
    {
        id: 22,
        name: "Samosa",
        emoji: "🥟",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&h=400&fit=crop"
    },
    // Spanish
    {
        id: 23,
        name: "Paella",
        emoji: "🥘",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=400&fit=crop"
    },
    {
        id: 24,
        name: "Tortilla Española",
        emoji: "🍳",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Tortilla_de_patatas_-_spanish_ass.jpg/800px-Tortilla_de_patatas_-_spanish_ass.jpg"
    },
    {
        id: 25,
        name: "Churros",
        emoji: "🥖",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Churros-1.jpg/800px-Churros-1.jpg"
    },
    {
        id: 26,
        name: "Croquetas",
        emoji: "🍘",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Croquetas_de_jam%C3%B3n.jpg/800px-Croquetas_de_jam%C3%B3n.jpg"
    },
    // French
    {
        id: 27,
        name: "Croissant",
        emoji: "🥐",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop"
    },
    {
        id: 28,
        name: "Crêpes",
        emoji: "🥞",
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=400&fit=crop"
    },
    {
        id: 29,
        name: "Macarons",
        emoji: "🍬",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=400&fit=crop"
    },
    // Breakfast
    {
        id: 30,
        name: "Pancakes",
        emoji: "🥞",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop"
    },
    {
        id: 31,
        name: "Waffles",
        emoji: "🧇",
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop"
    },
    {
        id: 32,
        name: "Eggs Benedict",
        emoji: "🍳",
        image: "https://images.unsplash.com/photo-1608039829572-9b2067f4a9c0?w=400&h=400&fit=crop"
    },
    // Desserts
    {
        id: 33,
        name: "Ice Cream",
        emoji: "🍦",
        image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop"
    },
    {
        id: 34,
        name: "Chocolate Cake",
        emoji: "🍫",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop"
    },
    {
        id: 35,
        name: "Cheesecake",
        emoji: "🍰",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop"
    },
    {
        id: 36,
        name: "Donuts",
        emoji: "🍩",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop"
    },
    // Meat
    {
        id: 37,
        name: "Steak",
        emoji: "🥩",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=400&fit=crop"
    },
    {
        id: 38,
        name: "BBQ Ribs",
        emoji: "🍖",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop"
    },
    // Seafood
    {
        id: 39,
        name: "Grilled Salmon",
        emoji: "🐟",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop"
    },
    {
        id: 40,
        name: "Shrimp",
        emoji: "🦐",
        image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=400&fit=crop"
    },
    // Healthy
    {
        id: 41,
        name: "Poke Bowl",
        emoji: "🥗",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop"
    },
    {
        id: 42,
        name: "Açaí Bowl",
        emoji: "🫐",
        image: "https://images.unsplash.com/photo-1590301157284-4e2f0a8c1c6e?w=400&h=400&fit=crop"
    },
    // Mediterranean
    {
        id: 43,
        name: "Falafel",
        emoji: "🧆",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Falafel_balls.jpg/800px-Falafel_balls.jpg"
    },
    {
        id: 44,
        name: "Hummus",
        emoji: "🥙",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Hummus_from_The_Nile.jpg/800px-Hummus_from_The_Nile.jpg"
    },
    // Korean
    {
        id: 45,
        name: "Korean Fried Chicken",
        emoji: "🍗",
        image: "https://images.unsplash.com/photo-1575932444877-5106bee2a599?w=400&h=400&fit=crop"
    },
    {
        id: 46,
        name: "Bibimbap",
        emoji: "🍚",
        image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=400&h=400&fit=crop"
    },
    // Snacks & Drinks
    {
        id: 47,
        name: "Popcorn",
        emoji: "🍿",
        image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=400&h=400&fit=crop"
    },
    {
        id: 48,
        name: "Chocolate",
        emoji: "🍫",
        image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop"
    }
];

// ============================================
// Game State
// ============================================

const foodState = {
    currentRound: [],      // Foods still competing in current round
    nextRound: [],         // Winners advancing to next round
    currentMatchup: 0,     // Current matchup index
    roundNumber: 1,        // Which round we're on
    totalRounds: 6,        // Log2(48) ≈ 6 rounds
    food1: null,           // Left food
    food2: null,           // Right food
    winner: null,          // Final winner
    gameOver: false,
    matchupsInRound: 0,
    matchupsCompleted: 0
};

// ============================================
// Initialization
// ============================================

function initFoodTournament() {
    // Shuffle foods and start tournament
    foodState.currentRound = shuffleFoods([...FOODS]);
    foodState.nextRound = [];
    foodState.currentMatchup = 0;
    foodState.roundNumber = 1;
    foodState.winner = null;
    foodState.gameOver = false;
    foodState.matchupsInRound = foodState.currentRound.length / 2;
    foodState.matchupsCompleted = 0;
    
    setupNextMatchup();
    renderFoodGame();
}

function shuffleFoods(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ============================================
// Game Logic
// ============================================

function setupNextMatchup() {
    const index = foodState.currentMatchup * 2;
    foodState.food1 = foodState.currentRound[index];
    foodState.food2 = foodState.currentRound[index + 1];
}

function selectFood(choice) {
    // Determine winner
    const winner = choice === 1 ? foodState.food1 : foodState.food2;
    const loser = choice === 1 ? foodState.food2 : foodState.food1;
    
    // Add winner to next round
    foodState.nextRound.push(winner);
    foodState.matchupsCompleted++;
    
    // Animate selection
    animateSelection(choice, winner, loser);
    
    // Play sound
    playFoodSound('select');
    
    // After animation, move to next matchup
    setTimeout(() => {
        foodState.currentMatchup++;
        
        // Check if round is complete
        if (foodState.currentMatchup >= foodState.currentRound.length / 2) {
            // Round complete
            if (foodState.nextRound.length === 1) {
                // Tournament complete!
                foodState.winner = foodState.nextRound[0];
                foodState.gameOver = true;
                showFoodWinner();
            } else {
                // Start next round
                startNextRound();
            }
        } else {
            // Next matchup
            setupNextMatchup();
            renderFoodGame();
        }
    }, 600);
}

function startNextRound() {
    foodState.currentRound = foodState.nextRound;
    foodState.nextRound = [];
    foodState.currentMatchup = 0;
    foodState.roundNumber++;
    foodState.matchupsInRound = foodState.currentRound.length / 2;
    foodState.matchupsCompleted = 0;
    
    setupNextMatchup();
    renderFoodGame();
    
    playFoodSound('newRound');
}

// ============================================
// Rendering
// ============================================

function renderFoodGame() {
    updateFoodDisplay();
    updateFoodProgress();
}

function getRoundName(remaining) {
    if (remaining <= 2) return 'THE FINAL';
    if (remaining <= 4) return 'Semi Finals';
    if (remaining <= 8) return 'Quarter Finals';
    if (remaining <= 16) return 'Round of 16';
    if (remaining <= 32) return 'Round of 32';
    return `Round of ${remaining}`;
}

function updateFoodDisplay() {
    const food1Card = document.getElementById('food1-card');
    const food2Card = document.getElementById('food2-card');
    const roundInfo = document.getElementById('round-info');
    const remainingCount = document.getElementById('remaining-count');
    
    if (!foodState.food1 || !foodState.food2) return;
    
    // Update food cards
    if (food1Card) {
        food1Card.innerHTML = `
            <div class="food-image-container">
                <img src="${foodState.food1.image}" alt="${foodState.food1.name}" class="food-image" loading="eager" onerror="this.style.display='none'">
            </div>
            <div class="food-info">
                <span class="food-emoji">${foodState.food1.emoji}</span>
                <span class="food-name">${foodState.food1.name}</span>
            </div>
        `;
        food1Card.className = 'food-card';
        food1Card.onclick = () => selectFood(1);
    }
    
    if (food2Card) {
        food2Card.innerHTML = `
            <div class="food-image-container">
                <img src="${foodState.food2.image}" alt="${foodState.food2.name}" class="food-image" loading="eager" onerror="this.style.display='none'">
            </div>
            <div class="food-info">
                <span class="food-emoji">${foodState.food2.emoji}</span>
                <span class="food-name">${foodState.food2.name}</span>
            </div>
        `;
        food2Card.className = 'food-card';
        food2Card.onclick = () => selectFood(2);
    }
    
    // Update round info
    if (roundInfo) {
        const remaining = foodState.currentRound.length;
        roundInfo.textContent = getRoundName(remaining);
    }
    
    // Update remaining count
    if (remainingCount) {
        const remaining = foodState.currentRound.length - foodState.matchupsCompleted;
        remainingCount.textContent = `${remaining} foods remaining`;
    }
}

function updateFoodProgress() {
    const progress = document.getElementById('food-progress');
    if (!progress) return;
    
    // Calculate total matchups needed (n-1 for n competitors)
    const totalFoods = FOODS.length;
    const totalMatchups = totalFoods - 1;
    
    // Count completed matchups
    let completedMatchups = 0;
    let roundSize = totalFoods;
    
    for (let r = 1; r < foodState.roundNumber; r++) {
        completedMatchups += Math.floor(roundSize / 2);
        roundSize = Math.ceil(roundSize / 2);
    }
    completedMatchups += foodState.matchupsCompleted;
    
    const percentage = (completedMatchups / totalMatchups) * 100;
    progress.style.width = `${percentage}%`;
}

function animateSelection(choice, winner, loser) {
    const winnerCard = document.getElementById(choice === 1 ? 'food1-card' : 'food2-card');
    const loserCard = document.getElementById(choice === 1 ? 'food2-card' : 'food1-card');
    
    if (winnerCard) {
        winnerCard.classList.add('selected');
    }
    if (loserCard) {
        loserCard.classList.add('eliminated');
    }
}

// ============================================
// Winner Display
// ============================================

function showFoodWinner() {
    const overlay = document.getElementById('food-winner-overlay');
    const winnerImage = document.getElementById('winner-food-image');
    const winnerName = document.getElementById('winner-food-name');
    const winnerEmoji = document.getElementById('winner-food-emoji');
    
    if (winnerImage) {
        winnerImage.src = foodState.winner.image;
        winnerImage.alt = foodState.winner.name;
    }
    if (winnerName) {
        winnerName.textContent = foodState.winner.name;
    }
    if (winnerEmoji) {
        winnerEmoji.textContent = foodState.winner.emoji;
    }
    
    if (overlay) {
        overlay.classList.add('active');
    }
    
    playFoodSound('winner');
    createFoodConfetti();
}

function hideFoodWinner() {
    const overlay = document.getElementById('food-winner-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

function restartFoodTournament() {
    hideFoodWinner();
    initFoodTournament();
}

function endAllGames() {
    document.getElementById('food-screen').classList.remove('active');
    document.getElementById('celebration-screen').classList.add('active');
    createConfetti();
    playSound('win');
}

// ============================================
// Effects
// ============================================

function createFoodConfetti() {
    const container = document.getElementById('food-effects');
    if (!container) return;
    
    const emojis = ['🎉', '👑', '🏆', '⭐', '✨', foodState.winner.emoji];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.className = 'food-confetti';
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            el.style.left = `${Math.random() * 100}%`;
            el.style.animationDuration = `${2 + Math.random() * 2}s`;
            container.appendChild(el);
            
            setTimeout(() => el.remove(), 4000);
        }, i * 100);
    }
}

// ============================================
// Audio
// ============================================

function playFoodSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'select':
                oscillator.frequency.value = 600;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.08;
                oscillator.start();
                oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.1);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'newRound':
                [523.25, 659.25, 783.99].forEach((freq, i) => {
                    setTimeout(() => {
                        const osc = audioContext.createOscillator();
                        const gain = audioContext.createGain();
                        osc.connect(gain);
                        gain.connect(audioContext.destination);
                        osc.frequency.value = freq;
                        osc.type = 'sine';
                        gain.gain.value = 0.1;
                        osc.start();
                        osc.stop(audioContext.currentTime + 0.15);
                    }, i * 100);
                });
                break;
            case 'winner':
                [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                    setTimeout(() => {
                        const osc = audioContext.createOscillator();
                        const gain = audioContext.createGain();
                        osc.connect(gain);
                        gain.connect(audioContext.destination);
                        osc.frequency.value = freq;
                        osc.type = 'sine';
                        gain.gain.value = 0.1;
                        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
                        osc.stop(audioContext.currentTime + 1);
                    }, i * 200);
                });
                break;
        }
    } catch (e) {
        console.log('Audio not supported');
    }
}
