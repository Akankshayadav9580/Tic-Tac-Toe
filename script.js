
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restart-btn");
const resetBtn = document.getElementById("reset-btn");

const xScoreText = document.getElementById("x-score");
const oScoreText = document.getElementById("o-score");

const xScoreBox = document.getElementById("x-score-box");
const oScoreBox = document.getElementById("o-score-box");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let scores = {
    X: 0,
    O: 0
};

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle cell clicks
cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;
        cell.classList.add("taken");

        if (currentPlayer === "O") {
            cell.classList.add("o");
        }

        checkWinner();
    });
});

// Check winner or draw
function checkWinner() {
    let roundWon = false;
    let winningCombination = [];

    for (let condition of winningConditions) {
        const [a, b, c] = condition;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            roundWon = true;
            winningCombination = condition;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        scores[currentPlayer]++;

        updateScores();

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "🤝 It's a Draw!";
        gameActive = false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    updateActivePlayer();
}

// Update score display
function updateScores() {
    xScoreText.textContent = scores.X;
    oScoreText.textContent = scores.O;
}

// Highlight active player
function updateActivePlayer() {
    xScoreBox.classList.toggle(
        "active",
        currentPlayer === "X"
    );

    oScoreBox.classList.toggle(
        "active",
        currentPlayer === "O"
    );
}

// Restart current round
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("taken", "o", "winner");
    });

    statusText.textContent = "Player X's Turn";

    updateActivePlayer();
}

// Reset all scores
function resetScores() {
    scores.X = 0;
    scores.O = 0;

    updateScores();
    restartGame();
}

// Button events
restartBtn.addEventListener("click", restartGame);
resetBtn.addEventListener("click", resetScores);

// Initial setup
updateActivePlayer();
