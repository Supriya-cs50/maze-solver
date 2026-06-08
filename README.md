# Recursive Maze Solver

## Overview

Recursive Maze Solver is a frontend-based JavaScript application that generates and solves a 15 × 15 maze using a recursive pathfinding algorithm. The project visually demonstrates how recursion and backtracking can be used to find a valid path from a start cell to a destination cell.

Users can create walls manually or generate a random maze automatically. The solver then explores the maze step-by-step and highlights the path if one exists.

---

## Features

* Dynamic 15 × 15 maze generation
* Manual wall creation
* Random maze generation
* Start and destination cell selection
* Recursive Depth First Search (DFS) pathfinding
* Backtracking visualization
* Real-time exploration animation
* Clear/reset functionality
* Displays "Can't Reach Destination" when no valid path exists

---

## Technologies Used

* HTML
* CSS
* JavaScript

---

## Concepts Implemented

### JavaScript Concepts

* Control Structures
* Error Handling
* Functions
* Recursion
* Arrays
* Iterables
* Objects
* Strings
* Event Handling
* Event Delegation
* Dynamic Webpage Creation
* DOM Manipulation

### Algorithm Concepts

* Depth First Search (DFS)
* Backtracking
* Graph Traversal

---

## How It Works

1. The application creates a 15 × 15 grid dynamically using JavaScript.
2. Each cell can represent:

   * Open Path
   * Wall
   * Start Cell
   * Destination Cell
3. The maze is stored internally using a two-dimensional array.
4. When the user clicks **Solve Maze**, the recursive DFS algorithm begins exploring neighboring cells.
5. Visited cells are highlighted during traversal.
6. If the destination is reached, the final path is highlighted.
7. If no valid route exists, the application displays:

```text
Can't Reach Destination
```

---

## Project Structure

```text
Recursive-Maze-Solver/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How to Run

1. Download or clone the project.
2. Place all files in the same folder.
3. Open `index.html` in any modern web browser.
4. Create or generate a maze.
5. Click **Solve Maze** to find a path.

---

## Time and Space Complexity

| Metric                             | Complexity |
| ---------------------------------- | ---------- |
| Time Complexity                    | O(V + E)   |
| Space Complexity (Recursion Stack) | O(V)       |
| Space Complexity (Visited Array)   | O(V)       |

Where:

* V = Number of cells in the maze
* E = Number of possible connections between adjacent cells

---

## Future Enhancements

* Adjustable maze size
* Maze generation algorithms
* Shortest path visualization
* Multiple solving algorithms (BFS, A*)
* Speed control slider
* Statistics dashboard

---

## Author

Developed as a JavaScript mini-project to demonstrate recursion, event handling, dynamic DOM manipulation, and maze-solving algorithms.
