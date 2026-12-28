
// Questions Array
const questions = [
    {
        question: "1. What is JavaScript?",
        options: [
            "Programming Language",
            "Database",
            "Operating System",
            "Web Browser"
        ],
        correctAnswer: "Programming Language"
    },
    {
        question: "2. Which keyword declares a variable?",
        options: ["print", "let", "display", "write"],
        correctAnswer: "let"
    },
    {
        question: "3. Which method selects an element by ID?",
        options: [
            "getElementByClass()",
            "querySelectorAll()",
            "getElementById()",
            "getElement()"
        ],
        correctAnswer: "getElementById()"
    },
    {
        question: "4. Which symbol is used for comments in JavaScript?",
        options: ["//", "#", "<!--", "**"],
        correctAnswer: "//"
    },
    {
        question: "5. Which method adds an element to an array?",
        options: ["push()", "pop()", "shift()", "remove()"],
        correctAnswer: "push()"
    },
    {
        question: "6. Which data type represents true or false?",
        options: ["String", "Number", "Boolean", "Object"],
        correctAnswer: "Boolean"
    },
    {
        question: "7. Which event occurs when a button is clicked?",
        options: ["mouseover", "click", "change", "submit"],
        correctAnswer: "click"
    },
    {
        question: "8. Which keyword is used to define a function?",
        options: ["function", "method", "define", "func"],
        correctAnswer: "function"
    }
];

// Variables
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const feedbackElement = document.getElementById("feedback");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");

// Display Question
function showQuestion() {

    // Reset previous content
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.disabled = true;

    // Get current question
    const currentQuestion = questions[currentQuestionIndex];

    // Display question
    questionElement.textContent = currentQuestion.question;

    // Create option buttons dynamically
    currentQuestion.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        // Add click event
        button.addEventListener("click", function() {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });
}

// Check Selected Answer
function selectAnswer(selectedButton, selectedOption) {

    const currentQuestion = questions[currentQuestionIndex];

    // Get all option buttons
    const buttons = optionsElement.querySelectorAll("button");

    // Disable all buttons after selection
    buttons.forEach(button => {
        button.disabled = true;
    });

    // Check answer
    if (selectedOption === currentQuestion.correctAnswer) {

        selectedButton.classList.add("correct");

        feedbackElement.textContent = "Correct Answer!";
        feedbackElement.style.color = "green";

        score++;

    } else {

        selectedButton.classList.add("wrong");

        feedbackElement.textContent =
            "Wrong Answer! Correct Answer: " +
            currentQuestion.correctAnswer;

        feedbackElement.style.color = "red";

        // Highlight correct answer
        buttons.forEach(button => {
            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add("correct");
            }
        });
    }

    // Enable Next Question button
    nextButton.disabled = false;
}

// Next Question
nextButton.addEventListener("click", function() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();
    }
});

// Display Final Result
function showResult() {

    quizBox.style.display = "none";
    resultBox.style.display = "block";

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}`;

    // Feedback based on score
    if (score >= 7) {

        resultMessage.textContent = "Excellent! Great job!";

    } else if (score >= 5) {

        resultMessage.textContent = "Good job! Keep practicing.";

    } else if (score >= 3) {

        resultMessage.textContent = "Nice try! Keep learning.";

    } else {

        resultMessage.textContent = "Keep practicing! You can do better.";
    }
}

// Restart Quiz
restartButton.addEventListener("click", function() {

    currentQuestionIndex = 0;
    score = 0;

    resultBox.style.display = "none";
    quizBox.style.display = "block";

    showQuestion();
});


showQuestion();
