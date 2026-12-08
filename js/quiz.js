
document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);

    const category = params.get("category") || "Programming";
    const difficulty = params.get("difficulty") || "Beginner";

    document.getElementById("quizCategory").textContent = category + " Quiz";
    document.getElementById("quizDifficulty").textContent = difficulty + " Level";

   
// Default Questions
const defaultQuestions = [
    {
        question: "Which language is used to structure web pages?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: 1
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: 0
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<p>"],
        answer: 1
    },
    {
        question: "Which method displays output in the browser console?",
        options: ["print()", "display()", "console.log()", "write()"],
        answer: 2
    }
];

// Get Admin Questions
const adminQuestions =
    JSON.parse(localStorage.getItem("adminQuestions")) || [];

// Filter Questions by Category and Difficulty
const matchingQuestions = adminQuestions.filter(function (question) {
    return question.category === category &&
           question.difficulty === difficulty;
});

// Use Admin Questions if Available
const questions = matchingQuestions.length > 0
    ? matchingQuestions
    : defaultQuestions;

    let currentIndex = 0;
    let userAnswers = Array(questions.length).fill(null);
    let timeLeft = 15 * 60;
    let submitted = false;

    const questionText = document.getElementById("questionText");
    const optionsContainer = document.getElementById("optionsContainer");
    const currentQuestion = document.getElementById("currentQuestion");
    const totalQuestions = document.getElementById("totalQuestions");
    const progressPercent = document.getElementById("progressPercent");
    const progressBar = document.getElementById("progressBar");
    const previousBtn = document.getElementById("previousBtn");
    const nextBtn = document.getElementById("nextBtn");
    const submitBtn = document.getElementById("submitBtn");
    const timer = document.getElementById("timer");

    totalQuestions.textContent = questions.length;

    function showQuestion() {

        const question = questions[currentIndex];

        questionText.textContent = question.question;
        currentQuestion.textContent = currentIndex + 1;

        const progress = Math.round(
            ((currentIndex + 1) / questions.length) * 100
        );

        progressPercent.textContent = progress;
        progressBar.style.width = progress + "%";

        optionsContainer.innerHTML = "";

        question.options.forEach(function (option, index) {

            const label = document.createElement("label");

            label.className =
                "flex items-center gap-3 border border-slate-200 p-4 rounded-lg cursor-pointer hover:bg-blue-50 transition";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "answer";
            radio.value = index;
            radio.checked = userAnswers[currentIndex] === index;
            radio.className = "w-4 h-4 accent-blue-600";

            radio.addEventListener("change", function () {
                userAnswers[currentIndex] = index;
            });

            const span = document.createElement("span");
            span.textContent = option;
            span.className = "text-slate-700";

            label.appendChild(radio);
            label.appendChild(span);

            optionsContainer.appendChild(label);

        });

        previousBtn.disabled = currentIndex === 0;
        previousBtn.classList.toggle("opacity-40", currentIndex === 0);

        if (currentIndex === questions.length - 1) {
            nextBtn.classList.add("hidden");
            submitBtn.classList.remove("hidden");
        } else {
            nextBtn.classList.remove("hidden");
            submitBtn.classList.add("hidden");
        }
    }

    previousBtn.addEventListener("click", function () {

        if (currentIndex > 0) {
            currentIndex--;
            showQuestion();
        }

    });

    nextBtn.addEventListener("click", function () {

        if (currentIndex < questions.length - 1) {
            currentIndex++;
            showQuestion();
        }

    });

    function submitQuiz() {

        if (submitted) return;

        submitted = true;

        let score = 0;

        questions.forEach(function (question, index) {

            if (userAnswers[index] === question.answer) {
                score++;
            }

        });

        sessionStorage.setItem("quizScore", score);
        sessionStorage.setItem("totalQuestions", questions.length);
        sessionStorage.setItem("quizCategory", category);
        sessionStorage.setItem("quizDifficulty", difficulty);
        
        const reviewData = questions.map(function (question, index) {
    return {
        question: question.question,
        options: question.options,
        selected: userAnswers[index],
        correct: question.answer
    };
});

sessionStorage.setItem("quizReview", JSON.stringify(reviewData));

        window.location.href = "result.html";

    }

    submitBtn.addEventListener("click", function () {

        const confirmSubmit = confirm("Are you sure you want to submit the quiz?");

        if (confirmSubmit) {
            submitQuiz();
        }

    });

    function updateTimer() {

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timer.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            clearInterval(countdown);
            submitQuiz();
            return;
        }

        timeLeft--;

    }

    const countdown = setInterval(updateTimer, 1000);

    updateTimer();
    showQuestion();

});
