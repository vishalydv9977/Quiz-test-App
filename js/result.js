
document.addEventListener("DOMContentLoaded", function () {

    const score = Number(sessionStorage.getItem("quizScore")) || 0;
    const total = Number(sessionStorage.getItem("totalQuestions")) || 0;

    const category = sessionStorage.getItem("quizCategory") || "Programming";
    const difficulty = sessionStorage.getItem("quizDifficulty") || "Beginner";

    const wrong = total - score;

    const percentage = total > 0
        ? Math.round((score / total) * 100)
        : 0;

    document.getElementById("finalScore").textContent =
        score + "/" + total;

    document.getElementById("percentage").textContent =
        percentage + "% Accuracy";

    document.getElementById("correctAnswers").textContent = score;

    document.getElementById("wrongAnswers").textContent = wrong;

    document.getElementById("totalQuestions").textContent = total;

    document.getElementById("resultCategory").textContent = category;

    document.getElementById("resultDifficulty").textContent = difficulty;

    const message = document.getElementById("resultMessage");

    if (percentage >= 80) {
        message.textContent = "Excellent work! You performed really well.";
    } else if (percentage >= 50) {
        message.textContent = "Good effort! Keep practicing to improve.";
    } else {
        message.textContent = "Keep learning! Practice makes you better.";
    }

    document.getElementById("retakeBtn").addEventListener("click", function () {

        window.location.href =
            "quiz.html?category=" + encodeURIComponent(category) +
            "&difficulty=" + encodeURIComponent(difficulty);      

    });

const reviewData = JSON.parse(
    sessionStorage.getItem("quizReview")
) || [];

const reviewContainer = document.getElementById("reviewContainer");

reviewData.forEach(function (item, index) {

    const card = document.createElement("div");

    card.className = "border border-slate-200 rounded-xl p-5";

    const heading = document.createElement("h3");

    heading.className = "font-bold text-slate-800 mb-4";

    heading.textContent = (index + 1) + ". " + item.question;

    card.appendChild(heading);

    item.options.forEach(function (option, optionIndex) {

        const answer = document.createElement("div");

        answer.className = "p-3 rounded-lg mb-2 text-sm";

        answer.textContent = option;

        if (optionIndex === item.correct) {
            answer.classList.add("bg-green-100", "text-green-800");
            answer.textContent += " — Correct Answer";
        }

        if (
            item.selected === optionIndex &&
            item.selected !== item.correct
        ) {
            answer.classList.add("bg-red-100", "text-red-800");
            answer.textContent += " — Your Answer";
        }

        card.appendChild(answer);

    });

    if (item.selected === null) {
        const skipped = document.createElement("p");
        skipped.className = "text-orange-600 text-sm mt-2";
        skipped.textContent = "You skipped this question.";
        card.appendChild(skipped);
    }

    reviewContainer.appendChild(card);

});


});
