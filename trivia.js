

const readline = require("readline");


const questions = [
  {
    question: "What does 'HTML' stand for?",
    choices: [
      "A) HyperText Markup Language",
      "B) High Transfer Markup Logic",
      "C) HyperTool Maker Language",
      "D) Home Text Markup Language",
    ],
    answer: "A",
  },
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    choices: ["A) var", "B) def", "C) let", "D) set"],
    answer: "C",
  },
  {
    question: "What does CSS stand for?",
    choices: [
      "A) Computer Style Sheets",
      "B) Creative Style System",
      "C) Cascading Style Sheets",
      "D) Colorful Styling Syntax",
    ],
    answer: "C",
  },
  {
    question: "Which method adds an element to the END of a JavaScript array?",
    choices: ["A) unshift()", "B) push()", "C) pop()", "D) shift()"],
    answer: "B",
  },
  {
    question: "What symbol is used to write a comment in JavaScript?",
    choices: ["A) ##", "B) <!-- -->", "C) //", "D) **"],
    answer: "C",
  },
  {
    question: "Which of these is a JavaScript data type?",
    choices: ["A) float", "B) character", "C) boolean", "D) integer"],
    answer: "C",
  },
  {
    question: "What does DOM stand for in web development?",
    choices: [
      "A) Document Object Model",
      "B) Data Object Management",
      "C) Display Output Method",
      "D) Dynamic Object Mapper",
    ],
    answer: "A",
  },
  {
    question: "Which array method creates a NEW array from an existing one?",
    choices: ["A) forEach()", "B) map()", "C) find()", "D) includes()"],
    answer: "B",
  },
  {
    question: "What does the '===' operator check in JavaScript?",
    choices: [
      "A) Value only",
      "B) Type only",
      "C) Value and type",
      "D) Neither value nor type",
    ],
    answer: "C",
  },
  {
    question: "Which tag creates a hyperlink in HTML?",
    choices: ["A) <link>", "B) <a>", "C) <href>", "D) <url>"],
    answer: "B",
  },
];

let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let secondsLeft = 0;
let totalTimeUsed = 0;
let gameActive = false;

// Time allowed per question (seconds) — won't change, so const
const TIME_PER_QUESTION = 15;

// ── readline interface ───────────────────────────────────────────────────────
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ── Helper: print a blank line ───────────────────────────────────────────────
function blankLine() {
  console.log("");
}

// ── Helper: print a divider ──────────────────────────────────────────────────
function divider() {
  console.log("─────────────────────────────────────────");
}

// ── showWelcome ──────────────────────────────────────────────────────────────
// Prints the welcome banner and instructions
function showWelcome() {
  console.clear();
  divider();
  console.log("   🎯  TRIVIA CHALLENGE  🎯");
  divider();
  console.log("  How to play:");
  console.log("  • You will get " + questions.length + " questions");
  console.log("  • Each question has a " + TIME_PER_QUESTION + "-second timer");
  console.log("  • Type A, B, C, or D and press Enter");
  console.log("  • Your score is shown at the end");
  divider();
  blankLine();
}

// ── startTimer auto submits after timeout ───────────────────────────────────────────────────────────────
function startTimer(onTimeUp) {
  secondsLeft = TIME_PER_QUESTION;

  // Show initial timer line
  process.stdout.write("  ⏱  Time left: " + secondsLeft + "s   \r");

  // setInterval fires every 1000ms (1 second)
  timerInterval = setInterval(function () {
    secondsLeft = secondsLeft - 1;
    totalTimeUsed = totalTimeUsed + 1;

    // Overwrite the same line with updated countdown
    process.stdout.write("  ⏱  Time left: " + secondsLeft + "s   \r");

    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      blankLine();
      console.log("  ⌛ Time's up!");
      onTimeUp(); // call the callback to move on
    }
  }, 1000);
}

// ── stopTimer ────────────────────────────────────────────────────────────────
// Stops the countdown and calculates seconds used for this question
function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;

    // How many seconds did this question actually take?
    const secondsUsed = TIME_PER_QUESTION - secondsLeft;
    totalTimeUsed = totalTimeUsed + secondsUsed;
  }
}

// ── showQuestion ─────────────────────────────────────────────────────────────
// Displays the current question and its answer choices, then starts the timer
function showQuestion() {
  if (currentQuestionIndex >= questions.length) {
    // No more questions — show final results
    showResults();
    return;
  }

  const current = questions[currentQuestionIndex];
  const questionNumber = currentQuestionIndex + 1;

  console.clear();
  divider();
  console.log(
    "  Question " + questionNumber + " of " + questions.length +
    "   |   Score: " + score
  );
  divider();
  blankLine();
  console.log("  " + current.question);
  blankLine();

  // Print each answer choice
  for (let i = 0; i < current.choices.length; i++) {
    console.log("    " + current.choices[i]);
  }

  blankLine();

  // Start the countdown; if it hits zero, treat as wrong answer
  startTimer(function () {
    blankLine();
    console.log("  ✗  No answer — moving on.");
    blankLine();
    currentQuestionIndex = currentQuestionIndex + 1;

    // Small delay so the user can read the message before next question loads
    setTimeout(function () {
      showQuestion();
    }, 1500);
  });

  // Ask for input
  rl.question("  Your answer (A/B/C/D): ", function (input) {
    // Only process if game hasn't already auto-advanced from the timer
    if (!gameActive) return;

    stopTimer();
    checkAnswer(input.trim().toUpperCase());
  });
}

// ── checkAnswer ──────────────────────────────────────────────────────────────
// Compares the user's input against the correct answer and gives feedback
function checkAnswer(userInput) {
  const current = questions[currentQuestionIndex];

  // Validate: must be A, B, C, or D
  if (
    userInput !== "A" &&
    userInput !== "B" &&
    userInput !== "C" &&
    userInput !== "D"
  ) {
    blankLine();
    console.log('  ⚠  Invalid input. Please enter A, B, C, or D.');
    blankLine();

    // Restart the timer with remaining seconds and re-ask
    currentQuestionIndex = currentQuestionIndex + 1;
    setTimeout(function () {
      showQuestion();
    }, 1500);
    return;
  }

  blankLine();

  if (userInput === current.answer) {
    score = score + 1;
    console.log("  ✓  Correct! Great job.");
  } else {
    console.log(
      "  ✗  Wrong. The correct answer was: " + current.answer
    );
  }

  blankLine();
  currentQuestionIndex = currentQuestionIndex + 1;

  setTimeout(function () {
    showQuestion();
  }, 1500);
}

// ── calculateGrade ────────────────────────────────────────────────────────────
// Returns a letter grade string based on the final score percentage
function calculateGrade(finalScore, total) {
  const percentage = (finalScore / total) * 100;

  if (percentage >= 90) {
    return "A 🏆";
  } else if (percentage >= 80) {
    return "B 🥈";
  } else if (percentage >= 70) {
    return "C 🥉";
  } else if (percentage >= 60) {
    return "D";
  } else {
    return "F  — Keep practicing!";
  }
}

// ── buildSummaryLines ─────────────────────────────────────────────────────────
function buildSummaryLines(playerAnswers) {
  const lines = playerAnswers.map(function (entry, index) {
    const status = entry.correct ? "✓" : "✗";
    return (
      "  " + status + "  Q" + (index + 1) + ": " +
      "You answered " + (entry.given || "nothing") +
      ", correct was " + entry.correct_answer
    );
  });
  return lines;
}

// ── showResults ───────────────────────────────────────────────────────────────
// Displays the final scoreboard and per-question breakdown
function showResults() {
  gameActive = false;
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);
  const grade = calculateGrade(score, total);

  // Build a results array using map() on the questions array
  // We stored answers in the playerAnswers array during the game
  // (For a simpler build, we summarize just the score totals here)
  const resultLines = questions.map(function (q, i) {
    return "  Q" + (i + 1) + ": " + q.question.substring(0, 40) + "...";
  });

  console.clear();
  divider();
  console.log("   📊  GAME OVER — YOUR RESULTS");
  divider();
  blankLine();
  console.log("  Score     : " + score + " / " + total);
  console.log("  Percentage: " + percentage + "%");
  console.log("  Grade     : " + grade);
  console.log("  Time used : ~" + totalTimeUsed + " seconds");
  blankLine();
  divider();
  blankLine();

  // Ask if they want to play again
  rl.question("  Play again? (Y/N): ", function (input) {
    const answer = input.trim().toUpperCase();
    if (answer === "Y") {
      resetGame();
      startGame();
    } else {
      blankLine();
      console.log("  Thanks for playing! Goodbye. 👋");
      blankLine();
      rl.close();
    }
  });
}

// ── resetGame ─────────────────────────────────────────────────────────────────
// Resets all game state so the player can start fresh
function resetGame() {
  currentQuestionIndex = 0;
  score = 0;
  timerInterval = null;
  secondsLeft = 0;
  totalTimeUsed = 0;
}

// ── startGame ─────────────────────────────────────────────────────────────────
// Entry point: shows welcome screen then kicks off the first question
function startGame() {
  showWelcome();

  rl.question("  Press Enter to start the quiz...", function () {
    gameActive = true;
    blankLine();
    showQuestion();
  });
}

// ── Boot ──────────────────────────────────────────────────────────────────────
startGame();