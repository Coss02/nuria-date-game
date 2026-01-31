/**
 * Crossword Game Logic for Nuria
 * Made with love by Cam ❤️
 */

// ============================================
// Game State
// ============================================

const gameState = {
    grid: [],
    selectedCell: null,
    currentDirection: 'across',
    currentWord: null,
    completedWords: new Set(),
    userAnswers: {},
    totalCells: 0,
    correctCells: 0
};

// Spotify playlist URL
const SPOTIFY_URL = 'https://open.spotify.com/playlist/5tDBgKCIHuNwXMQvGJBcsG?si=fb85154d3256445a';

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Pre-build the grid structure for faster game start
    buildGridStructure();
});

function startGame() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const gameScreen = document.getElementById('game-screen');
    
    welcomeScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    initializeGame();
    playSound('start');
}

function initializeGame() {
    renderCrosswordGrid();
    renderClues();
    updateProgress();
    
    // Add keyboard listener
    document.addEventListener('keydown', handleKeyDown);
}

// ============================================
// Grid Building
// ============================================

function buildGridStructure() {
    const { rows, cols } = CROSSWORD_DATA.gridSize;
    
    // Initialize empty grid
    for (let r = 0; r < rows; r++) {
        gameState.grid[r] = [];
        for (let c = 0; c < cols; c++) {
            gameState.grid[r][c] = {
                letter: null,
                number: null,
                isActive: false,
                words: []
            };
        }
    }
    
    // Place words on grid
    CROSSWORD_DATA.words.forEach(wordData => {
        const { word, row, col, direction, number } = wordData;
        
        for (let i = 0; i < word.length; i++) {
            const r = direction === 'across' ? row : row + i;
            const c = direction === 'across' ? col + i : col;
            
            gameState.grid[r][c].letter = word[i];
            gameState.grid[r][c].isActive = true;
            gameState.grid[r][c].words.push(wordData);
            gameState.totalCells++;
            
            // Set number for first cell of word (only if not already set or if this number is smaller)
            if (i === 0) {
                if (gameState.grid[r][c].number === null || number < gameState.grid[r][c].number) {
                    gameState.grid[r][c].number = number;
                }
            }
        }
    });
    
    // Adjust total cells (some cells are shared between words)
    let uniqueCells = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (gameState.grid[r][c].isActive) {
                uniqueCells++;
            }
        }
    }
    gameState.totalCells = uniqueCells;
}

function renderCrosswordGrid() {
    const gridElement = document.getElementById('crossword-grid');
    const { rows, cols } = CROSSWORD_DATA.gridSize;
    
    gridElement.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    gridElement.innerHTML = '';
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cellData = gameState.grid[r][c];
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = r;
            cell.dataset.col = c;
            
            if (cellData.isActive) {
                cell.classList.add('active-cell');
                
                // Add number if present
                if (cellData.number) {
                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'cell-number';
                    numberSpan.textContent = cellData.number;
                    cell.appendChild(numberSpan);
                }
                
                // Add input
                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'cell-input';
                input.maxLength = 1;
                input.dataset.row = r;
                input.dataset.col = c;
                input.autocomplete = 'off';
                input.autocapitalize = 'characters';
                
                // Restore any existing answer
                const key = `${r}-${c}`;
                if (gameState.userAnswers[key]) {
                    input.value = gameState.userAnswers[key];
                }
                
                input.addEventListener('focus', () => selectCell(r, c));
                input.addEventListener('input', (e) => handleInput(e, r, c));
                input.addEventListener('click', () => toggleDirection(r, c));
                
                cell.appendChild(input);
            }
            
            gridElement.appendChild(cell);
        }
    }
}

// ============================================
// Clues Rendering
// ============================================

function renderClues() {
    const acrossCluesElement = document.getElementById('across-clues');
    const downCluesElement = document.getElementById('down-clues');
    
    acrossCluesElement.innerHTML = '';
    downCluesElement.innerHTML = '';
    
    getAcrossWords().forEach(wordData => {
        const li = createClueElement(wordData);
        acrossCluesElement.appendChild(li);
    });
    
    getDownWords().forEach(wordData => {
        const li = createClueElement(wordData);
        downCluesElement.appendChild(li);
    });
}

function createClueElement(wordData) {
    const li = document.createElement('li');
    li.className = 'clue-item';
    li.dataset.word = wordData.word;
    li.dataset.direction = wordData.direction;
    li.dataset.row = wordData.row;
    li.dataset.col = wordData.col;
    
    const numberSpan = document.createElement('span');
    numberSpan.className = 'clue-number';
    numberSpan.textContent = wordData.number;
    
    const textSpan = document.createElement('span');
    textSpan.className = 'clue-text';
    textSpan.textContent = wordData.clue;
    
    li.appendChild(numberSpan);
    li.appendChild(textSpan);
    
    li.addEventListener('click', () => {
        selectWord(wordData);
    });
    
    return li;
}

// ============================================
// Cell Selection & Navigation
// ============================================

function selectCell(row, col) {
    // Remove previous selection
    document.querySelectorAll('.cell.selected, .cell.highlighted').forEach(cell => {
        cell.classList.remove('selected', 'highlighted');
    });
    document.querySelectorAll('.clue-item.active').forEach(clue => {
        clue.classList.remove('active');
    });
    
    gameState.selectedCell = { row, col };
    
    const cellData = gameState.grid[row][col];
    const cell = getCellElement(row, col);
    cell.classList.add('selected');
    
    // Determine which word to highlight
    if (cellData.words.length > 0) {
        // Prefer current direction if word exists in that direction
        let wordToHighlight = cellData.words.find(w => w.direction === gameState.currentDirection);
        if (!wordToHighlight) {
            wordToHighlight = cellData.words[0];
            gameState.currentDirection = wordToHighlight.direction;
        }
        
        gameState.currentWord = wordToHighlight;
        highlightWord(wordToHighlight);
    }
}

function toggleDirection(row, col) {
    const cellData = gameState.grid[row][col];
    
    // Only toggle if cell belongs to both directions
    const hasAcross = cellData.words.some(w => w.direction === 'across');
    const hasDown = cellData.words.some(w => w.direction === 'down');
    
    if (hasAcross && hasDown) {
        gameState.currentDirection = gameState.currentDirection === 'across' ? 'down' : 'across';
        selectCell(row, col);
    }
}

function highlightWord(wordData) {
    const { word, row, col, direction } = wordData;
    
    for (let i = 0; i < word.length; i++) {
        const r = direction === 'across' ? row : row + i;
        const c = direction === 'across' ? col + i : col;
        const cell = getCellElement(r, c);
        if (cell && !cell.classList.contains('selected')) {
            cell.classList.add('highlighted');
        }
    }
    
    // Highlight clue
    const clueItem = document.querySelector(
        `.clue-item[data-word="${word}"][data-direction="${direction}"]`
    );
    if (clueItem) {
        clueItem.classList.add('active');
        clueItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function selectWord(wordData) {
    gameState.currentDirection = wordData.direction;
    selectCell(wordData.row, wordData.col);
    
    // Focus the first cell
    const input = getCellInput(wordData.row, wordData.col);
    if (input) {
        input.focus();
    }
}

// ============================================
// Input Handling
// ============================================

function handleInput(event, row, col) {
    const input = event.target;
    let value = input.value.toUpperCase();
    
    // Only allow letters
    if (!/^[A-Z]$/.test(value)) {
        value = '';
    }
    
    input.value = value;
    
    // Store answer
    const key = `${row}-${col}`;
    gameState.userAnswers[key] = value;
    
    // Check if letter is correct
    const cellData = gameState.grid[row][col];
    const isCorrect = value === cellData.letter;
    
    const cell = getCellElement(row, col);
    if (value && isCorrect) {
        cell.classList.add('correct');
        playSound('correct');
    } else {
        cell.classList.remove('correct');
    }
    
    // Check word completion
    checkWordCompletion();
    updateProgress();
    
    // Move to next cell if letter was entered
    if (value) {
        moveToNextCell(row, col);
    }
}

function handleKeyDown(event) {
    if (!gameState.selectedCell) return;
    
    const { row, col } = gameState.selectedCell;
    
    switch (event.key) {
        case 'ArrowRight':
            event.preventDefault();
            moveToCell(row, col + 1);
            break;
        case 'ArrowLeft':
            event.preventDefault();
            moveToCell(row, col - 1);
            break;
        case 'ArrowDown':
            event.preventDefault();
            moveToCell(row + 1, col);
            break;
        case 'ArrowUp':
            event.preventDefault();
            moveToCell(row - 1, col);
            break;
        case 'Backspace':
            const input = getCellInput(row, col);
            if (input && !input.value) {
                event.preventDefault();
                moveToPreviousCell(row, col);
            }
            break;
        case 'Tab':
            event.preventDefault();
            moveToNextWord();
            break;
    }
}

function moveToNextCell(row, col) {
    if (gameState.currentDirection === 'across') {
        moveToCell(row, col + 1);
    } else {
        moveToCell(row + 1, col);
    }
}

function moveToPreviousCell(row, col) {
    if (gameState.currentDirection === 'across') {
        moveToCell(row, col - 1);
    } else {
        moveToCell(row - 1, col);
    }
}

function moveToCell(row, col) {
    const { rows, cols } = CROSSWORD_DATA.gridSize;
    
    if (row < 0 || row >= rows || col < 0 || col >= cols) return;
    if (!gameState.grid[row][col].isActive) return;
    
    const input = getCellInput(row, col);
    if (input) {
        input.focus();
    }
}

function moveToNextWord() {
    const words = CROSSWORD_DATA.words;
    const currentIndex = words.findIndex(w => w === gameState.currentWord);
    const nextIndex = (currentIndex + 1) % words.length;
    const nextWord = words[nextIndex];
    
    gameState.currentDirection = nextWord.direction;
    selectWord(nextWord);
}

// ============================================
// Word Completion & Win Detection
// ============================================

function checkWordCompletion() {
    CROSSWORD_DATA.words.forEach(wordData => {
        const { word, row, col, direction } = wordData;
        let isComplete = true;
        
        for (let i = 0; i < word.length; i++) {
            const r = direction === 'across' ? row : row + i;
            const c = direction === 'across' ? col + i : col;
            const key = `${r}-${c}`;
            
            if (gameState.userAnswers[key] !== word[i]) {
                isComplete = false;
                break;
            }
        }
        
        const clueItem = document.querySelector(
            `.clue-item[data-word="${word}"][data-direction="${direction}"]`
        );
        
        if (isComplete) {
            gameState.completedWords.add(word + '-' + direction);
            if (clueItem) {
                clueItem.classList.add('completed');
            }
        } else {
            gameState.completedWords.delete(word + '-' + direction);
            if (clueItem) {
                clueItem.classList.remove('completed');
            }
        }
    });
    
    // Check if all words are complete
    if (gameState.completedWords.size === CROSSWORD_DATA.words.length) {
        setTimeout(() => {
            celebrateWin();
        }, 500);
    }
}

function updateProgress() {
    let correctCount = 0;
    
    for (let r = 0; r < CROSSWORD_DATA.gridSize.rows; r++) {
        for (let c = 0; c < CROSSWORD_DATA.gridSize.cols; c++) {
            const cellData = gameState.grid[r][c];
            if (cellData.isActive) {
                const key = `${r}-${c}`;
                if (gameState.userAnswers[key] === cellData.letter) {
                    correctCount++;
                }
            }
        }
    }
    
    const progress = (correctCount / gameState.totalCells) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
}

// ============================================
// Celebration
// ============================================

function celebrateWin() {
    playSound('win');
    
    const gameScreen = document.getElementById('game-screen');
    const transitionScreen = document.getElementById('crossword-complete-screen');
    
    gameScreen.classList.remove('active');
    transitionScreen.classList.add('active');
}

function startConnect4() {
    const transitionScreen = document.getElementById('crossword-complete-screen');
    const connect4Screen = document.getElementById('connect4-screen');
    
    transitionScreen.classList.remove('active');
    connect4Screen.classList.add('active');
    
    // Initialize Connect 4 game
    initConnect4();
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#e94560', '#f8b500', '#ff6b6b', '#7b2cbf', '#ff9a9e', '#fad0c4'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            }
            
            container.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// ============================================
// Hints
// ============================================

function showHint() {
    // Find an empty or incorrect cell and reveal it
    for (const wordData of CROSSWORD_DATA.words) {
        const { word, row, col, direction } = wordData;
        
        for (let i = 0; i < word.length; i++) {
            const r = direction === 'across' ? row : row + i;
            const c = direction === 'across' ? col + i : col;
            const key = `${r}-${c}`;
            
            if (gameState.userAnswers[key] !== word[i]) {
                // Reveal this cell
                const input = getCellInput(r, c);
                if (input) {
                    input.value = word[i];
                    gameState.userAnswers[key] = word[i];
                    
                    const cell = getCellElement(r, c);
                    cell.classList.add('correct');
                    
                    playSound('hint');
                    checkWordCompletion();
                    updateProgress();
                    return;
                }
            }
        }
    }
}

// ============================================
// Audio
// ============================================

function playSound(type) {
    // Using Web Audio API for simple sounds
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'correct':
                oscillator.frequency.value = 880;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'start':
                oscillator.frequency.value = 523.25;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                oscillator.start();
                setTimeout(() => {
                    oscillator.frequency.value = 659.25;
                }, 100);
                setTimeout(() => {
                    oscillator.frequency.value = 783.99;
                }, 200);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
            case 'win':
                // Play a nice chord
                [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                    setTimeout(() => {
                        const osc = audioContext.createOscillator();
                        const gain = audioContext.createGain();
                        osc.connect(gain);
                        gain.connect(audioContext.destination);
                        osc.frequency.value = freq;
                        osc.type = 'sine';
                        gain.gain.value = 0.1;
                        osc.start();
                        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
                        osc.stop(audioContext.currentTime + 1);
                    }, i * 150);
                });
                break;
            case 'hint':
                oscillator.frequency.value = 440;
                oscillator.type = 'triangle';
                gainNode.gain.value = 0.1;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.15);
                break;
        }
    } catch (e) {
        // Audio not supported, fail silently
        console.log('Audio not supported');
    }
}

// ============================================
// Spotify Integration
// ============================================

function openSpotify() {
    window.open(SPOTIFY_URL, '_blank');
}

// ============================================
// Game Navigation
// ============================================

function goToGame(game) {
    // Hide all game screens and transition screens
    const screens = [
        'game-screen', 
        'connect4-screen', 
        'food-screen',
        'crossword-complete-screen',
        'connect4-complete-screen',
        'celebration-screen'
    ];
    
    screens.forEach(id => {
        const screen = document.getElementById(id);
        if (screen) screen.classList.remove('active');
    });
    
    // Hide any overlays
    hideConnect4Victory();
    hideFoodWinner();
    
    // Show selected game
    switch(game) {
        case 'crossword':
            document.getElementById('game-screen').classList.add('active');
            break;
        case 'connect4':
            document.getElementById('connect4-screen').classList.add('active');
            if (typeof connect4State === 'undefined' || !connect4State.board || !connect4State.board.length || connect4State.board.every(row => row.every(cell => cell === null))) {
                initConnect4();
            }
            break;
        case 'food':
            document.getElementById('food-screen').classList.add('active');
            if (typeof foodState === 'undefined' || !foodState.currentRound || !foodState.currentRound.length) {
                initFoodTournament();
            }
            break;
    }
}

// Helper to hide food winner overlay
function hideFoodWinner() {
    const overlay = document.getElementById('food-winner-overlay');
    if (overlay) overlay.classList.remove('active');
}

// Helper to hide connect4 victory
function hideConnect4Victory() {
    const overlay = document.getElementById('connect4-victory');
    if (overlay) overlay.classList.remove('active');
}

// Go to final celebration
function goToFinish() {
    // Hide all screens
    const screens = [
        'game-screen', 
        'connect4-screen', 
        'food-screen',
        'crossword-complete-screen',
        'connect4-complete-screen'
    ];
    
    screens.forEach(id => {
        const screen = document.getElementById(id);
        if (screen) screen.classList.remove('active');
    });
    
    // Hide any overlays
    hideConnect4Victory();
    hideFoodWinner();
    
    // Show celebration
    document.getElementById('celebration-screen').classList.add('active');
    createConfetti();
    playSound('win');
}

// ============================================
// Utility Functions
// ============================================

function getCellElement(row, col) {
    return document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
}

function getCellInput(row, col) {
    return document.querySelector(`.cell-input[data-row="${row}"][data-col="${col}"]`);
}
