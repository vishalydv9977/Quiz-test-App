
document.addEventListener("DOMContentLoaded", function () {

    // Get Dashboard Elements
    const totalStudents = document.getElementById("totalStudents");
    const totalAttempts = document.getElementById("totalAttempts");
    const totalQuestions = document.getElementById("totalQuestions");


    // Get Quiz History
    const history = JSON.parse(
        localStorage.getItem("quizHistory")
    ) || [];


    // Calculate Total Attempts
    totalAttempts.textContent = history.length;


    // Calculate Total Questions
    let questionCount = 0;

    history.forEach(function (attempt) {
        questionCount += Number(attempt.total) || 0;
    });

    totalQuestions.textContent = questionCount;


    // Student Count
    // Frontend demo: count saved student profile in this browser
    const studentProfile = localStorage.getItem("studentProfile");

    totalStudents.textContent = studentProfile ? 1 : 0;

});

