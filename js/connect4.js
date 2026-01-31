/**
 * Connect 4 Game for Cam & Nuria
 * A romantic two-player game for their special date
 * Made with love ❤️
 */

// ============================================
// Game Constants
// ============================================

const CONNECT4 = {
    ROWS: 6,
    COLS: 7,
    EMPTY: null,
    PLAYER1: 'nuria',  // Pink/Red
    PLAYER2: 'camo'    // Blue
};

// ============================================
// Game State
// ============================================

const connect4State = {
    board: [],
    currentPlayer: CONNECT4.PLAYER1,
    gameOver: false,
    winner: null,
    winningCells: [],
    moves: 0
};

// ============================================
// Initialization
// ============================================

function initConnect4() {
    // Reset state
    connect4State.board = [];
    connect4State.currentPlayer = CONNECT4.PLAYER1; // Nuria goes first
    connect4State.gameOver = false;
    connect4State.winner = null;
    connect4State.winningCells = [];
    connect4State.moves = 0;
    
    // Initialize empty board
    for (let row = 0; row < CONNECT4.ROWS; row++) {
        connect4State.board[row] = [];
        for (let col = 0; col < CONNECT4.COLS; col++) {
            connect4State.board[row][col] = CONNECT4.EMPTY;
        }
    }
    
    renderConnect4Board();
    updateTurnIndicator();
}

// ============================================
// Rendering
// ============================================

function renderConnect4Board() {
    const boardElement = document.getElementById('connect4-board');
    if (!boardElement) return;
    
    boardElement.innerHTML = '';
    
    // Create column buttons (for dropping discs)
    const columnsContainer = document.createElement('div');
    columnsContainer.className = 'connect4-columns';
    
    for (let col = 0; col < CONNECT4.COLS; col++) {
        const columnBtn = document.createElement('button');
        columnBtn.className = 'connect4-column-btn';
        columnBtn.dataset.col = col;
        columnBtn.innerHTML = '<span class="drop-arrow">▼</span>';
        columnBtn.addEventListener('click', () => dropDisc(col));
        columnsContainer.appendChild(columnBtn);
    }
    
    boardElement.appendChild(columnsContainer);
    
    // Create the grid
    const grid = document.createElement('div');
    grid.className = 'connect4-grid';
    
    for (let row = 0; row < CONNECT4.ROWS; row++) {
        for (let col = 0; col < CONNECT4.COLS; col++) {
            const cell = document.createElement('div');
            cell.className = 'connect4-cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            
            const disc = document.createElement('div');
            disc.className = 'connect4-disc';
            
            if (connect4State.board[row][col] === CONNECT4.PLAYER1) {
                disc.classList.add('player-nuria');
            } else if (connect4State.board[row][col] === CONNECT4.PLAYER2) {
                disc.classList.add('player-camo');
            }
            
            // Highlight winning cells
            if (connect4State.winningCells.some(([r, c]) => r === row && c === col)) {
                disc.classList.add('winning');
            }
            
            cell.appendChild(disc);
            grid.appendChild(cell);
        }
    }
    
    boardElement.appendChild(grid);
}

function updateTurnIndicator() {
    const indicator = document.getElementById('turn-indicator');
    if (!indicator) return;
    
    if (connect4State.gameOver) {
        if (connect4State.winner) {
            const winnerName = connect4State.winner === CONNECT4.PLAYER1 ? 'Nuria' : 'Camo';
            indicator.innerHTML = `<span class="winner-text">🎉 ${winnerName} wins! 🎉</span>`;
            indicator.className = `turn-indicator winner ${connect4State.winner}`;
        } else {
            indicator.innerHTML = `<span>It's a tie! 🤝</span>`;
            indicator.className = 'turn-indicator tie';
        }
    } else {
        const playerName = connect4State.currentPlayer === CONNECT4.PLAYER1 ? 'Nuria' : 'Camo';
        const emoji = connect4State.currentPlayer === CONNECT4.PLAYER1 ? '💕' : '💙';
        indicator.innerHTML = `<span>${emoji} ${playerName}'s turn ${emoji}</span>`;
        indicator.className = `turn-indicator ${connect4State.currentPlayer}`;
    }
}

// ============================================
// Game Logic
// ============================================

function dropDisc(col) {
    if (connect4State.gameOver) return;
    
    // Find the lowest empty row in this column
    let targetRow = -1;
    for (let row = CONNECT4.ROWS - 1; row >= 0; row--) {
        if (connect4State.board[row][col] === CONNECT4.EMPTY) {
            targetRow = row;
            break;
        }
    }
    
    // Column is full
    if (targetRow === -1) {
        shakeColumn(col);
        return;
    }
    
    // Place the disc
    connect4State.board[targetRow][col] = connect4State.currentPlayer;
    connect4State.moves++;
    
    // Animate the drop
    animateDiscDrop(targetRow, col, connect4State.currentPlayer);
    
    // Check for win
    if (checkWin(targetRow, col)) {
        connect4State.gameOver = true;
        connect4State.winner = connect4State.currentPlayer;
        setTimeout(() => {
            updateTurnIndicator();
            highlightWinningCells();
            playConnect4Sound('win');
            showConnect4Victory();
        }, 400);
        return;
    }
    
    // Check for draw
    if (connect4State.moves >= CONNECT4.ROWS * CONNECT4.COLS) {
        connect4State.gameOver = true;
        setTimeout(() => {
            updateTurnIndicator();
        }, 400);
        return;
    }
    
    // Switch player
    connect4State.currentPlayer = 
        connect4State.currentPlayer === CONNECT4.PLAYER1 
            ? CONNECT4.PLAYER2 
            : CONNECT4.PLAYER1;
    
    setTimeout(() => {
        updateTurnIndicator();
    }, 300);
    
    playConnect4Sound('drop');
}

function animateDiscDrop(row, col, player) {
    const grid = document.querySelector('.connect4-grid');
    const cells = grid.querySelectorAll('.connect4-cell');
    const targetCell = cells[row * CONNECT4.COLS + col];
    const disc = targetCell.querySelector('.connect4-disc');
    
    // Add player class with animation
    disc.classList.add(player === CONNECT4.PLAYER1 ? 'player-nuria' : 'player-camo');
    disc.classList.add('dropping');
    
    setTimeout(() => {
        disc.classList.remove('dropping');
    }, 300);
}

function shakeColumn(col) {
    const columnBtns = document.querySelectorAll('.connect4-column-btn');
    columnBtns[col].classList.add('shake');
    setTimeout(() => {
        columnBtns[col].classList.remove('shake');
    }, 500);
}

// ============================================
// Win Detection
// ============================================

function checkWin(row, col) {
    const player = connect4State.board[row][col];
    
    // Check all 4 directions
    const directions = [
        [[0, 1], [0, -1]],   // Horizontal
        [[1, 0], [-1, 0]],   // Vertical
        [[1, 1], [-1, -1]],  // Diagonal \
        [[1, -1], [-1, 1]]   // Diagonal /
    ];
    
    for (const [dir1, dir2] of directions) {
        const cells = [[row, col]];
        
        // Count in first direction
        let r = row + dir1[0];
        let c = col + dir1[1];
        while (r >= 0 && r < CONNECT4.ROWS && c >= 0 && c < CONNECT4.COLS 
               && connect4State.board[r][c] === player) {
            cells.push([r, c]);
            r += dir1[0];
            c += dir1[1];
        }
        
        // Count in opposite direction
        r = row + dir2[0];
        c = col + dir2[1];
        while (r >= 0 && r < CONNECT4.ROWS && c >= 0 && c < CONNECT4.COLS 
               && connect4State.board[r][c] === player) {
            cells.push([r, c]);
            r += dir2[0];
            c += dir2[1];
        }
        
        if (cells.length >= 4) {
            connect4State.winningCells = cells;
            return true;
        }
    }
    
    return false;
}

function highlightWinningCells() {
    const grid = document.querySelector('.connect4-grid');
    const cells = grid.querySelectorAll('.connect4-cell');
    
    connect4State.winningCells.forEach(([row, col]) => {
        const cell = cells[row * CONNECT4.COLS + col];
        const disc = cell.querySelector('.connect4-disc');
        disc.classList.add('winning');
    });
}

// ============================================
// Victory & Reset
// ============================================

function showConnect4Victory() {
    const victoryOverlay = document.getElementById('connect4-victory');
    if (victoryOverlay) {
        const message = document.getElementById('connect4-winner-message');
        if (message) {
            if (connect4State.winner === CONNECT4.PLAYER1) {
                message.innerHTML = `🎉 Nuria wins! 🎉<br><span class="victory-subtitle">Well played, amor!</span>`;
            } else {
                message.innerHTML = `🎉 Camo wins! 🎉<br><span class="victory-subtitle">Better luck next time, bonica!</span>`;
            }
        }
        victoryOverlay.classList.add('active');
    }
}

function hideConnect4Victory() {
    const victoryOverlay = document.getElementById('connect4-victory');
    if (victoryOverlay) {
        victoryOverlay.classList.remove('active');
    }
}

function resetConnect4() {
    hideConnect4Victory();
    initConnect4();
}

function finishGames() {
    // Hide Connect 4 screen and show transition to Story Builders
    document.getElementById('connect4-screen').classList.remove('active');
    document.getElementById('connect4-complete-screen').classList.add('active');
}

function startFoodTournament() {
    document.getElementById('connect4-complete-screen').classList.remove('active');
    document.getElementById('food-screen').classList.add('active');
    initFoodTournament();
}

// ============================================
// Audio
// ============================================

function playConnect4Sound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'drop':
                oscillator.frequency.value = 300;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                oscillator.start();
                oscillator.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.1);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'win':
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
                        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
                        osc.stop(audioContext.currentTime + 0.8);
                    }, i * 150);
                });
                break;
        }
    } catch (e) {
        console.log('Audio not supported');
    }
}
