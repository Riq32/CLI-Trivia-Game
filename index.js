const readline = require('readline');

// ── Trivia Questions ───
const questions = [
    {
        question: 'What does HTML stand for?',
        options: ['A) Hyper Text Markup Language', 'B) High Tech Modern Language', 'C) Hyper Transfer Markup Logic', 'D) Home Tool Markup Language'],
        answer: 'A',
    },
    {
        question: 'Which keyword declares a block-scoped variable in JavaScript?',
        options: ['A) var', 'B) let', 'C) define', 'D) set'],
        answer: 'B',
    },
    {
        question: 'Which array method creates a new array with all elements that pass a test?',
        options: ['A) map()', 'B) reduce()', 'C) filter()', 'D) forEach()'],
        answer: 'C',
    },
    {
        question: 'What does CSS stand for?',
        options: ['A) Computer Style Sheets', 'B) Cascading Style Sheets', 'C) Creative Style System', 'D) Colorful Style Syntax'],
        answer: 'B',
    },
    {
        question: 'Which method adds an element to the end of an array?',
        options: ['A) shift()', 'B) unshift()', 'C) pop()', 'D) push()'],
        answer: 'D',
    },
    {
        question: 'What symbol is used for single-line comments in JavaScript?',
        options: ['A) /* */', 'B) #', 'C) //', 'D) --'],
        answer: 'C',
    },
    {
        question: 'Which HTTP method is used to retrieve data from a server?',
        options: ['A) POST', 'B) DELETE', 'C) PUT', 'D) GET'],
        answer: 'D',
    },
    {
        question: 'What does JSON stand for?',
        options: ['A) JavaScript Object Notation', 'B) Java Syntax Object Network', 'C) JavaScript Online Notation', 'D) Joint Source Object Name'],
        answer: 'A',
    },
    {
        question: 'Which operator strictly checks both value and type in JavaScript?',
        options: ['A) ==', 'B) =', 'C) ===', 'D) !=='],
        answer: 'C',
    },
    {
        question: 'Which built-in method converts a JSON string into a JavaScript object?',
        options: ['A) JSON.stringify()', 'B) JSON.parse()', 'C) JSON.convert()', 'D) JSON.decode()'],
        answer: 'B',
    },
];

// ── Constants ──
const TIME_PER_QUESTION = 15; // seconds per question

// ── Game State ─────
let currentIndex = 0;
let score = 0;
let timer = null;
let timeLeft = TIME_PER_QUESTION;
const results = []; // stores { question, userAnswer, correct, timeTaken }

// ── Readline Interface ──
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// ── Utilities ─

/**
 * Prints a divider line to visually separate sections in the CLI.
 */
function printDivider() {
    console.log('\n' + '─'.repeat(50));
}

function pad(n) {
    return n < 10 ? '0' + n : String(n);
}

/**
 * Clears the current countdown timer if one is active.
 */
function clearTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

// ── Timer ──

/**
 * Starts the per-question countdown timer.
 * Ticks every second and auto-submits if time runs out.
 */
function startTimer() {
    timeLeft = TIME_PER_QUESTION;
    process.stdout.write(`  ⏱  Time left: ${pad(timeLeft)}s `);

    timer = setInterval(() => {
        timeLeft--;
        process.stdout.write(`\r  ⏱  Time left: ${pad(timeLeft)}s `);

        if (timeLeft <= 0) {
            clearTimer();
            process.stdout.write('\n');
            console.log('\n  ⌛ Time\'s up! Moving to the next question.');
            handleAnswer('', true); // auto-submit empty answer
        }
    }, 1000);
}

// ── Display ───

/**
 * Displays the current question, its options, and starts the timer.
 */
function showQuestion() {
    const q = questions[currentIndex];

    printDivider();
    console.log(`  Question ${currentIndex + 1} of ${questions.length}`);
    console.log(`\n  ${q.question}\n`);

    // Use map() to format and print each answer option
    q.options.map(opt => `    ${opt}`).forEach(line => console.log(line));

    console.log('');
    startTimer();

    rl.question('  Your answer (A/B/C/D): ', (input) => {
        clearTimer();
        process.stdout.write('\n');
        handleAnswer(input.trim().toUpperCase());
    });
}

// ── Answer Handling ─
function handleAnswer(input, timeout = false) {
    const q = questions[currentIndex];
    const isCorrect = input === q.answer;
    const timeTaken = TIME_PER_QUESTION - timeLeft;

    if (timeout || input === '') {
        console.log(`  ✗ No answer given. The correct answer was: ${q.answer}`);
    } else if (isCorrect) {
        score++;
        console.log('  ✓ Correct!');
    } else {
        console.log(`  ✗ Incorrect. The correct answer was: ${q.answer}`);
    }

    // Store result for end-of-game summary
    results.push({
        question: q.question,
        userAnswer: timeout ? 'No answer' : input,
        correct: isCorrect && !timeout,
        timeTaken: `${timeTaken}s`,
    });

    currentIndex++;

    if (currentIndex < questions.length) {
        // Small pause before next question
        setTimeout(showQuestion, 800);
    } else {
        setTimeout(showResults, 800);
    }
}

// ── Results ─

/**
 * Displays the final score, a performance message, and a per-question breakdown.*/
function showResults() {
    printDivider();
    console.log('\n  🎉  GAME OVER  🎉\n');

    const total = questions.length;
    const correct = results.filter(r => r.correct).length;
    const percentage = Math.round((correct / total) * 100);

    // Performance message based on score bracket
    let performance;
    if (percentage === 100) performance = '🏆 Perfect score! Outstanding!';
    else if (percentage >= 80) performance = '🌟 Great job! Well done!';
    else if (percentage >= 60) performance = '👍 Good effort! Keep it up!';
    else if (percentage >= 40) performance = '📚 Not bad, but there\'s room to improve.';
    else performance = '💡 Keep studying — you\'ll get there!';

    console.log(`  Final Score : ${correct} / ${total}  (${percentage}%)`);
    console.log(`  ${performance}\n`);

    printDivider();
    console.log('\n Question Breakdown:\n');

    results.forEach((r, i) => {
        const status = r.correct ? '✓' : '✗';
        console.log(`  ${i + 1}. [${status}] ${r.question}`);
        console.log(`       Your answer : ${r.userAnswer}   |   Time taken: ${r.timeTaken}`);
    });

    // Use reduce() to calculate total time used across all questions
    const totalTime = results.reduce((sum, r) => sum + parseInt(r.timeTaken), 0);
    printDivider();
    console.log(`\n  Total time used: ${totalTime}s`);
    console.log('\n  Thanks for playing! Goodbye.\n');

    rl.close();
}

// ── Start Screen ──

//Displays the welcome banner and waits for the user to start the game.
 
function startScreen() {
    console.clear();
    printDivider();
    console.log('\n  🧠  WELCOME TO THE JAVASCRIPT TRIVIA GAME  🧠\n');
    console.log(`  • ${questions.length} questions total`);
    console.log(`  • ${TIME_PER_QUESTION} seconds per question`);
    console.log('  • Answer with A, B, C, or D\n');
    printDivider();

    rl.question('\n  Press ENTER to start the game...', () => {
        currentIndex = 0;
        score = 0;
        results.length = 0;
        showQuestion();
    });
}

// Entry Point
startScreen();