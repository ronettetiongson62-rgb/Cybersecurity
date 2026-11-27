// ========================================
// CYBERSAFE KNOWLEDGE QUIZ
// ========================================

const questions = [
    {
        question: "1. What is phishing?",
        answers: [
            "A. A computer game",
            "B. A scam to steal personal information",
            "C. A type of antivirus",
            "D. A programming language"
        ],
        correct: 1
    },
    {
        question: "2. What is malware?",
        answers: [
            "A. Harmful software",
            "B. A secure password",
            "C. A computer accessory",
            "D. A website design"
        ],
        correct: 0
    },
    {
        question: "3. Which password is strongest?",
        answers: [
            "A. 123456",
            "B. password",
            "C. john123",
            "D. T!ger#82Moon"
        ],
        correct: 3
    },
    {
        question: "4. What should you do with suspicious links?",
        answers: [
            "A. Open them immediately",
            "B. Share them",
            "C. Avoid clicking them",
            "D. Download everything"
        ],
        correct: 2
    },
    {
        question: "5. What does 2FA mean?",
        answers: [
            "A. Two-Factor Authentication",
            "B. Two File Access",
            "C. Two Free Accounts",
            "D. Two Fast Applications"
        ],
        correct: 0
    }
];


// HTML ELEMENTS

const questionElement = document.getElementById("question");
const answerButtons = document.querySelectorAll("#answer-buttons .answer-btn");
const nextButton = document.getElementById("next-btn");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");


// QUIZ VARIABLES

let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;


// DISPLAY QUESTION

function showQuestion() {

    answered = false;

    feedbackElement.textContent = "";

    nextButton.disabled = true;

    nextButton.textContent = "Next Question";

    questionElement.textContent =
        questions[currentQuestion].question;

    answerButtons.forEach((button, index) => {

        button.textContent =
            questions[currentQuestion].answers[index];

        button.disabled = false;

        button.style.background = "white";
        button.style.color = "#1e293b";

        button.style.display = "block";

    });

    scoreElement.textContent = "Score: " + score;

}


// CHECK ANSWER

function selectAnswer(index) {

    if (answered || quizFinished) {
        return;
    }

    answered = true;

    const correctAnswer =
        questions[currentQuestion].correct;

    if (index === correctAnswer) {

        score++;

        feedbackElement.textContent =
            "Correct! Great job.";

    } else {

        feedbackElement.textContent =
            "Incorrect! The correct answer is " +
            questions[currentQuestion].answers[correctAnswer];

    }

    answerButtons.forEach((button, i) => {

        button.disabled = true;

        if (i === correctAnswer) {

            button.style.background = "#16a34a";
            button.style.color = "white";

        } else if (i === index) {

            button.style.background = "#dc2626";
            button.style.color = "white";

        }

    });

    scoreElement.textContent = "Score: " + score;

    nextButton.disabled = false;

}


// DISPLAY RESULT

function showResult() {

    quizFinished = true;

    questionElement.textContent = "Quiz Completed!";

    feedbackElement.textContent =
        "You scored " + score + " out of " +
        questions.length + ".";

    answerButtons.forEach(button => {
        button.style.display = "none";
    });

    nextButton.textContent = "Restart Quiz";

    nextButton.disabled = false;

}


// NEXT QUESTION OR RESTART

function nextQuestion() {

    if (quizFinished) {

        restartQuiz();

        return;

    }

    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}


// RESTART QUIZ

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    answered = false;
    quizFinished = false;

    showQuestion();

}


// ANSWER BUTTON EVENTS

answerButtons.forEach((button, index) => {

    button.addEventListener("click", function() {

        selectAnswer(index);

    });

});


// NEXT BUTTON EVENT

nextButton.addEventListener("click", nextQuestion);


// START QUIZ

showQuestion();


// ========================================
// PHISHING MESSAGE CHALLENGE
// ========================================

const phishingMessages = [
    {
        message: "Your bank account will be blocked! Click this link immediately to verify your password.",
        answer: "Suspicious",
        explanation: "Banks should not ask you to reveal your password through suspicious links."
    },
    {
        message: "Your teacher sent an announcement through your official school email.",
        answer: "Safe",
        explanation: "This may be safe if the sender and email address are verified."
    },
    {
        message: "Congratulations! You won a free smartphone. Send your personal information now!",
        answer: "Suspicious",
        explanation: "Unexpected prizes asking for personal information are common scam tactics."
    },
    {
        message: "Your school website provides an official announcement about class schedules.",
        answer: "Safe",
        explanation: "An announcement on your verified school website is generally trustworthy."
    },
    {
        message: "Your account has a problem. Reply with your password and verification code.",
        answer: "Suspicious",
        explanation: "Never share your password or verification codes with anyone."
    }
];


// PHISHING HTML ELEMENTS

const phishingMessage =
    document.getElementById("phishing-message");

const safeButton =
    document.getElementById("safe-btn");

const suspiciousButton =
    document.getElementById("suspicious-btn");

const phishingFeedback =
    document.getElementById("phishing-feedback");

const phishingNext =
    document.getElementById("phishing-next");

const phishingScoreDisplay =
    document.getElementById("phishing-score");


// PHISHING VARIABLES

let phishingIndex = 0;
let phishingScore = 0;
let phishingAnswered = false;
let phishingFinished = false;


// DISPLAY PHISHING MESSAGE

function showPhishingMessage() {

    phishingAnswered = false;

    phishingMessage.textContent =
        phishingMessages[phishingIndex].message;

    phishingFeedback.textContent = "";

    safeButton.disabled = false;
    suspiciousButton.disabled = false;

    safeButton.style.background = "white";
    safeButton.style.color = "#1e293b";

    suspiciousButton.style.background = "white";
    suspiciousButton.style.color = "#1e293b";

    safeButton.style.display = "block";
    suspiciousButton.style.display = "block";

    phishingNext.disabled = true;
    phishingNext.textContent = "Next Message";

    phishingScoreDisplay.textContent =
        "Score: " + phishingScore;
}


// CHECK PHISHING ANSWER

function checkPhishingAnswer(userAnswer) {

    if (phishingAnswered || phishingFinished) {
        return;
    }

    phishingAnswered = true;

    const current =
        phishingMessages[phishingIndex];

    if (userAnswer === current.answer) {

        phishingScore++;

        phishingFeedback.textContent =
            "Correct! " + current.explanation;

    } else {

        phishingFeedback.textContent =
            "Incorrect! " + current.explanation;

    }

    safeButton.disabled = true;
    suspiciousButton.disabled = true;

    phishingScoreDisplay.textContent =
        "Score: " + phishingScore;

    phishingNext.disabled = false;
}


// ANSWER BUTTON EVENTS

safeButton.addEventListener("click", function() {

    checkPhishingAnswer("Safe");

});

suspiciousButton.addEventListener("click", function() {

    checkPhishingAnswer("Suspicious");

});


// NEXT MESSAGE OR DISPLAY RESULT

phishingNext.addEventListener("click", function() {

    if (phishingFinished) {

        restartPhishing();

        return;

    }

    if (!phishingAnswered) {
        return;
    }

    phishingIndex++;

    if (phishingIndex < phishingMessages.length) {

        showPhishingMessage();

    } else {

        showPhishingResult();

    }

});


// DISPLAY PHISHING RESULT

function showPhishingResult() {

    phishingFinished = true;

    phishingMessage.textContent =
        "Challenge Completed!";

    phishingFeedback.textContent =
        "You scored " + phishingScore +
        " out of " + phishingMessages.length + ".";

    safeButton.style.display = "none";
    suspiciousButton.style.display = "none";

    phishingNext.textContent = "Restart Challenge";

    phishingNext.disabled = false;

}


// RESTART PHISHING CHALLENGE

function restartPhishing() {

    phishingIndex = 0;
    phishingScore = 0;
    phishingAnswered = false;
    phishingFinished = false;

    showPhishingMessage();

}


// START PHISHING CHALLENGE

showPhishingMessage();