const rows = 15;
const cols = 15;

const grid = document.getElementById("grid");

let maze = [];
let currentMode = "wall";

let start = null;
let end = null;

// Create Maze Array
for (let i = 0; i < rows; i++) {
    maze[i] = [];

    for (let j = 0; j < cols; j++) {
        maze[i][j] = 0;

        const cell = document.createElement("div");

        cell.classList.add("cell");

        cell.dataset.row = i;
        cell.dataset.col = j;

        grid.appendChild(cell);
    }
}

// Buttons
const wallBtn = document.getElementById("wallBtn");
const startBtn = document.getElementById("startBtn");
const endBtn = document.getElementById("endBtn");
const solveBtn = document.getElementById("solveBtn");
const clearBtn = document.getElementById("clearBtn");
const randomBtn = document.getElementById("randomBtn");

wallBtn.onclick = () => currentMode = "wall";
startBtn.onclick = () => currentMode = "start";
endBtn.onclick = () => currentMode = "end";

// Event Delegation
grid.addEventListener("click", function(e) {

    if (!e.target.classList.contains("cell")) {
        return;
    }

    const row = parseInt(e.target.dataset.row);
    const col = parseInt(e.target.dataset.col);

    // WALL MODE
    if (currentMode === "wall") {

        if (!e.target.classList.contains("start") &&
            !e.target.classList.contains("end")) {

            e.target.classList.toggle("wall");

            if (maze[row][col] === 0) {
                maze[row][col] = 1;
            } else {
                maze[row][col] = 0;
            }
        }
    }

    // START MODE
    else if (currentMode === "start") {

        if (start) {
            document.querySelector(".start")?.classList.remove("start");
        }

        e.target.classList.remove("wall");
        e.target.classList.add("start");

        maze[row][col] = 0;

        start = { row, col };
    }

    // END MODE
    else if (currentMode === "end") {

        if (end) {
            document.querySelector(".end")?.classList.remove("end");
        }

        e.target.classList.remove("wall");
        e.target.classList.add("end");

        maze[row][col] = 0;

        end = { row, col };
    }
});

// Solve Button
solveBtn.addEventListener("click", async function() {

    if (!start || !end) {
        alert("Please set start and end points.");
        return;
    }

    clearVisited();

    let visited = [];

    for (let i = 0; i < rows; i++) {
        visited[i] = [];

        for (let j = 0; j < cols; j++) {
            visited[i][j] = false;
        }
    }

    let found = await solve(start.row, start.col, visited);

    if (!found) {
        alert("Can't Reach Destination");
    }
});

// Recursive Solver
async function solve(row, col, visited) {

    // Boundary Check
    if (
        row < 0 ||
        col < 0 ||
        row >= rows ||
        col >= cols ||
        maze[row][col] === 1 ||
        visited[row][col]
    ) {
        return false;
    }

    visited[row][col] = true;

    const cell = getCell(row, col);

    if (!cell.classList.contains("start") &&
        !cell.classList.contains("end")) {

        cell.classList.add("visited");
    }

    // Animation Delay
    await delay(50);

    // Destination Found
    if (row === end.row && col === end.col) {
        return true;
    }

    // Directions
    const directions = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
    ];

    for (let dir of directions) {

        const newRow = row + dir[0];
        const newCol = col + dir[1];

        let found = await solve(newRow, newCol, visited);

        if (found) {

            if (!cell.classList.contains("start")) {
                cell.classList.add("path");
            }

            return true;
        }
    }

    return false;
}

// Get Cell
function getCell(row, col) {

    return document.querySelector(
        `[data-row='${row}'][data-col='${col}']`
    );
}

// Delay Function
function delay(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));
}

// Clear Visited Cells
function clearVisited() {

    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {
        cell.classList.remove("visited");
        cell.classList.remove("path");
    });
}

// Random Maze Generator
function generateRandomMaze() {

    clearMaze();

    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {

        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);

        // 30% chance for wall
        if (Math.random() < 0.3) {
            cell.classList.add("wall");
            maze[row][col] = 1;
        }
    });

    // Random Start
    let startRow, startCol;

    do {
        startRow = Math.floor(Math.random() * rows);
        startCol = Math.floor(Math.random() * cols);
    }
    while (maze[startRow][startCol] === 1);

    const startCell = getCell(startRow, startCol);
    startCell.classList.add("start");

    start = {
        row: startRow,
        col: startCol
    };

    // Random End
    let endRow, endCol;

    do {
        endRow = Math.floor(Math.random() * rows);
        endCol = Math.floor(Math.random() * cols);
    }
    while (
        maze[endRow][endCol] === 1 ||
        (endRow === startRow && endCol === startCol)
    );

    const endCell = getCell(endRow, endCol);
    endCell.classList.add("end");

    end = {
        row: endRow,
        col: endCol
    };
}

// Clear Maze Function
function clearMaze() {

    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {
        cell.className = "cell";
    });

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            maze[i][j] = 0;
        }
    }

    start = null;
    end = null;
}

// Clear Entire Maze
randomBtn.addEventListener("click", generateRandomMaze);

clearBtn.addEventListener("click", function() {

    clearMaze();
});
