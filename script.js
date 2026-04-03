const questions = [
    { q: "Which God do I have the most faith in?", options: ["Lord Krishna", "Lord Shiva", "Lord  Hanuman", "Lord Laxmi"], answer: "Lord Krishna" },
    { q: "What is my favorite color?", options: ["Blue", "Black", "Yellow", "Red"], answer: "Blue" },
    { q: "What is my favourite junk food?", options: ["Pizza", "Gol-Gpe", "Momos", "Burger"], answer: "Gol-Gpe" },
    { q: "What is my favourite season?", options: ["Winter", "Summer", "Rainy", "Spring"], answer: "Spring" },
    { q: "Which animal is my favourite?", options: ["Cat", "Dog", "Squirrel", "Rabbit"], answer: "Rabbit" },
    { q: "Which I like the most?", options: ["Milk", "Tea", "Juice", "Coffee"], answer: "Juice" },
    { q: "What is my favorite fruit?", options: ["Apple", "Mango", "Straberry", "Grapes"], answer: "Mango" },
    { q: "What is my dream job?", options: ["Doctor", "Engineer", "Teacher", "Lawyer"], answer: "Engineer" },
    { q: "Which type of movie I like?", options: ["Comedy", "Horror", "Romance", "All"], answer: "All" },
    { q: "Which game I like?", options: ["Free Fire", "Pubg", "Temple Run", "Subway Suffer"], answer: "Free Fire" }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 60;
let userAnswers = [];
let username = "";

function startQuiz() {
    username = document.getElementById("username").value.trim();
    if (username === "") {
        alert("Please Enter your Name!");
        return;
    }
    if (localStorage.getItem(username)) {
        alert("Sorry! You have already attempted this Quiz.");
        return;
    }
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    loadQuestion();
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            endQuiz();
        }
    }, 1000);
}

function loadQuestion() {
    const q = questions[currentQuestion];
    let quizDiv = document.getElementById("quiz");
    quizDiv.innerHTML = `
    <div class="question"><h3>${q.q}</h3></div>
    <div class="options">
    ${q.options.map(opt => `<button onclick="selectAnswer('${opt}', this)">${opt}</button>`).join('')}
    </div>
`;
}

function selectAnswer(answer, btn) {
    userAnswers[currentQuestion] = answer;

    // Remove previous selection
    let buttons = document.querySelectorAll("#quiz .options button");
    buttons.forEach(b => b.classList.remove("selected"));

    // Add highlight to selected
    btn.classList.add("selected");
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === undefined) {
        alert("You can't skip the question. So, first attempt this one.");
        return;
    }
    if (userAnswers[currentQuestion] === questions[currentQuestion].answer) {
        score++;
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    clearInterval(timer);
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("score").innerText = `Congrats ${username}! Your Score is: ${score}/${questions.length}`;
    localStorage.setItem(username, true);

    let ansHTML = "<h3>Correct Answers:</h3><ol style='text-align:left'>";
    questions.forEach((q, i) => {
        ansHTML += `<li>${q.q} - <b>${q.answer}</b></li>`;
    });
    ansHTML += "</ul>";
    document.getElementById("answers").innerHTML = ansHTML;

    // Custom message based on score
    let message = "";
    if (score === 10) {
        message = "<div class='popup'>🎉You guessed so right, you made it fun. You know me better than anyone!❤️</div>";
    } else if (score === 9) {
        message = "🌟Excellent! Just a heartbeat away from perfection.";
    } else if (score === 8) {
        message = "👏Very Good!";
    } else if (score === 7) {
        message = "👍Good!";
    } else if (score === 6) {
        message = "🙂Need to know a little more about me.";
    } else if (score >= 1 && score <= 5) {
        message = "😢Sad! You should know me better.";
    } else {
        message = "💔Oops... Very Bad!💔";
    }

    // Insert message in result screen
    document.getElementById("answers").innerHTML += `<div style="margin-top:20px; font-size:18px;">${message}</div>`;
}