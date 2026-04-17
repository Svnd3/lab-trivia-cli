# 🎯 Trivia CLI Game

A command-line trivia game built with Node.js for a Web Development course summative lab.

## How to Run

Make sure you have [Node.js](https://nodejs.org/) installed, then:

```bash
node trivia.js
```

Or using npm:

```bash
npm start
```

## How to Play

1. Press **Enter** to start the quiz
2. Read each question carefully
3. Type **A**, **B**, **C**, or **D** and press Enter
4. You have **15 seconds** per question — answer before time runs out!
5. See your score and grade at the end
6. Choose to play again or quit

## Features

- 10 multiple-choice questions on HTML, CSS, and JavaScript
- 15-second countdown timer per question
- Immediate right/wrong feedback after each answer
- Final score, percentage, and letter grade (A–F)
- Total time tracking across the session
- Option to replay after finishing

## JavaScript Concepts Used

| Concept | Where Used |
|---|---|
| Arrays | `questions` array stores all question objects |
| Objects | Each question is an object with `question`, `choices`, `answer` |
| Functions | `startGame`, `showQuestion`, `checkAnswer`, `showResults`, etc. |
| `for` loop | Printing answer choices inside `showQuestion` |
| `Array.map()` | `buildSummaryLines` and result generation in `showResults` |
| `setInterval` | Countdown timer in `startTimer` |
| `setTimeout` | Delay between questions |
| Async / callbacks | `rl.question` callbacks, timer callbacks |
| `readline` module | Accepting user input from the terminal |

## File Structure

```
trivia-cli/
├── trivia.js       ← Main game file (all logic lives here)
├── package.json    ← Project metadata
└── README.md       ← This file
```
