# 🧠 CLI Trivia Game

A timed, interactive trivia game that runs entirely in the terminal. Built with vanilla JavaScript using Node.js, it tests your knowledge of web development fundamentals across 10 questions — each with a 15-second countdown.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [How to Play](#how-to-play)
- [Project Structure](#project-structure)
- [JavaScript Concepts Used](#javascript-concepts-used)
- [Sample Output](#sample-output)

---

## Overview

This project was built as a Command-Line Interface (CLI) trivia game for an online quiz application. Players answer multiple-choice questions on web development topics, receive instant feedback, and are scored at the end with a full breakdown of their performance.

---

## Features

- ✅ 10 multiple-choice trivia questions on JavaScript, HTML, and CSS
- ⏱ 15-second countdown timer per question — auto-submits if time runs out
- ✓ Instant feedback after every answer (correct or incorrect)
- 📊 Final score with percentage and performance rating
- 📋 End-of-game breakdown showing each question, your answer, and time taken
- 🔢 Total time tracker using `reduce()`
- 💡 Fully interactive CLI using Node.js `readline`

---

## Prerequisites

- [Node.js](https://nodejs.org/) version 14 or higher

Verify your installation:

```bash
node -v
```

---

## Installation

1. **Clone the repository:**

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

2. **Navigate into the project directory:**

```bash
cd YOUR_REPO_NAME
```

3. **No dependencies to install** — the game uses only Node.js built-in modules (`readline`).

---

## How to Play

Run the game with:

```bash
node index.js
```

- Press **Enter** on the welcome screen to start
- Read each question carefully — you have **15 seconds** to answer
- Type **A**, **B**, **C**, or **D** and press **Enter** to submit
- If you don't answer in time, the question is marked incorrect automatically
- After all 10 questions, your final score and a full breakdown are displayed

---

## Project Structure

```
├── index.js      # Main game logic
└── README.md     # Project documentation
```

### Key functions in `index.js`

| Function | Description |
|---|---|
| `startScreen()` | Displays the welcome banner and waits for the player to begin |
| `showQuestion()` | Renders the current question and its answer options |
| `startTimer()` | Starts the 15-second per-question countdown using `setInterval` |
| `clearTimer()` | Clears the active countdown timer |
| `handleAnswer(input, timeout)` | Validates the answer, updates score, and logs the result |
| `showResults()` | Displays the final score, performance message, and question breakdown |
| `printDivider()` | Prints a visual separator line in the CLI |
| `pad(n)` | Formats single-digit numbers with a leading zero for the timer display |

---

## JavaScript Concepts Used

| Concept | Where Used |
|---|---|
| **Arrays** | `questions` array stores all trivia data; `results` array tracks game outcomes |
| **Objects** | Each question is an object with `question`, `options`, and `answer` keys |
| **Functions** | Separate functions for each game concern (start, display, timer, results) |
| **`map()`** | Formats answer options for display in the CLI |
| **`filter()`** | Counts correct answers for the final score calculation |
| **`reduce()`** | Sums total time taken across all questions |
| **`setInterval`** | Drives the per-question countdown timer |
| **`setTimeout`** | Adds a brief pause between questions |
| **`readline`** | Handles all user input from the terminal |
| **async flow** | Timer auto-submits and game advances without blocking the event loop |

---

## Sample Output

```
──────────────────────────────────────────────────
  Question 1 of 10

  What does HTML stand for?

    A) Hyper Text Markup Language
    B) High Tech Modern Language
    C) Hyper Transfer Markup Logic
    D) Home Tool Markup Language

  ⏱  Time left: 12s
  Your answer (A/B/C/D): A

  ✓ Correct!

──────────────────────────────────────────────────

  🎉  GAME OVER  🎉

  Final Score : 8 / 10  (80%)
  🌟 Great job! Well done!

──────────────────────────────────────────────────

  📋  Question Breakdown:

  1. [✓] What does HTML stand for?
       Your answer : A   |   Time taken: 3s
  2. [✗] Which keyword declares a block-scoped variable?
       Your answer : A   |   Time taken: 5s
  ...

──────────────────────────────────────────────────

  Total time used: 87s

  Thanks for playing! Goodbye.
```

---

## License

This project is open source and available under the [MIT License](LICENSE).