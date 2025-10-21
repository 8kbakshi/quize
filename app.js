document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    if (username.trim() === "") {
        alert("Please enter your name to start the quiz.");
        return;
    }

    // Hide login and show quiz
    document.getElementById("login-container").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";

    // Store username for later use
    document.getElementById("quiz-container").dataset.username = username;

    // Start the quiz
    startQuiz();
});

const questions = [
    {
        question: "1. What is phishing?",
        options: {
            a: "A method to steal personal information",
            b: "A type of software",
            c: "A computer virus",
        },
        correct: "a",
    },
    {
        question: "2. What should you do if you receive an unknown email?",
        options: {
            a: "Open it",
            b: "Delete it",
            c: "Reply to it",
        },
        correct: "b",
    },
    {
        question: "3. What is a strong password?",
        options: {
            a: "Your name",
            b: "A mix of letters, numbers, and symbols",
            c: "123456",
        },
        correct: "b",
    },
    {
        question: "4. What is malware?",
        options: {
            a: "A type of hardware",
            b: "Malicious software",
            c: "A programming language",
        },
        correct: "b",
    },
    {
        question: "5. How can you protect your personal information online?",
        options: {
            a: "Share it on social media",
            b: "Use strong passwords and avoid sharing sensitive data",
            c: "Save it in a public folder",
        },
        correct: "b",
    },
    {
        question: "6. What is a firewall?",
        options: {
            a: "A physical wall",
            b: "A security system that monitors and controls network traffic",
            c: "A type of malware",
        },
        correct: "b",
    },
    {
        question: "7. What is two-factor authentication?",
        options: {
            a: "A single password",
            b: "A security process requiring two forms of identification",
            c: "A type of virus",
        },
        correct: "b",
    },
    {
        question: "8. What should you do if your device is infected with a virus?",
        options: {
            a: "Ignore it",
            b: "Install and run antivirus software",
            c: "Share the virus",
        },
        correct: "b",
    },
    {
        question: "9. What is the purpose of encryption?",
        options: {
            a: "To make data unreadable to unauthorized users",
            b: "To delete data",
            c: "To create a backup",
        },
        correct: "a",
    },
    {
        question: "10. What is a VPN?",
        options: {
            a: "A virus protection network",
            b: "A virtual private network",
            c: "A type of malware",
        },
        correct: "b",
    },
];

let currentQuestionIndex = 0;
let score = 0;
let timer;

function startQuiz() {
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        endQuiz();
        return;
    }

    const questionData = questions[currentQuestionIndex];
    const quizContainer = document.getElementById("quiz-container");

    // Clear previous content
    quizContainer.innerHTML = `
        <h2>${questionData.question}</h2>
        <form id="question-form">
            ${Object.entries(questionData.options)
                .map(
                    ([key, value]) =>
                        `<div><input type="radio" name="answer" value="${key}" id="${key}"><label for="${key}">${value}</label></div>`
                )
                .join("")}
            <button type="submit">Next</button>
        </form>
        <div id="timer">Time left: <span id="time">15</span> seconds</div>
    `;

    // Start timer
    startTimer();

    // Add event listener for the form
    document.getElementById("question-form").addEventListener("submit", function (e) {
        e.preventDefault();
        clearInterval(timer);

        const selectedAnswer = document.querySelector('input[name="answer"]:checked');
        if (selectedAnswer && selectedAnswer.value === questionData.correct) {
            score++;
        }

        currentQuestionIndex++;
        showQuestion();
    });
}

function startTimer() {
    let timeLeft = 15;
    const timeDisplay = document.getElementById("time");

    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            currentQuestionIndex++;
            showQuestion();
        }
    }, 1000);
}

function endQuiz() {
    const quizContainer = document.getElementById("quiz-container");
    const username = quizContainer.dataset.username;

    // Send data to PHP
    fetch("save_score.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `username=${encodeURIComponent(username)}&score=${score}`,
    })
        .then((response) => response.text())
        .then((data) => {
            console.log(data); // Show result from PHP
        })
        .catch((error) => {
            console.error("Error:", error);
        });

    // Display final score
    quizContainer.innerHTML = `
        <h2>Quiz Completed!</h2>
        <h3>🎉 ${username}, your score is: ${score}/${questions.length} 🎉</h3>
    `;
}
