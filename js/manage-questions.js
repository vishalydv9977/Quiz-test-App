
document.addEventListener("DOMContentLoaded", function () {

    // Get Form Elements
    const questionForm = document.getElementById("questionForm");
    const formMessage = document.getElementById("formMessage");
    const questionsList = document.getElementById("questionsList");

    const questionCategory = document.getElementById("questionCategory");
    const questionDifficulty = document.getElementById("questionDifficulty");
    const questionText = document.getElementById("questionText");

    const option1 = document.getElementById("option1");
    const option2 = document.getElementById("option2");
    const option3 = document.getElementById("option3");
    const option4 = document.getElementById("option4");

    const correctAnswer = document.getElementById("correctAnswer");


    // Load Saved Questions
    let questions = JSON.parse(
        localStorage.getItem("adminQuestions")
    ) || [];


    // Save Questions
    function saveQuestions() {

        localStorage.setItem(
            "adminQuestions",
            JSON.stringify(questions)
        );

    }


    // Display Questions
    function displayQuestions() {

        questionsList.innerHTML = "";

        if (questions.length === 0) {

            questionsList.innerHTML = `
                <div class="bg-white border border-slate-200 rounded-xl p-8 text-center">
                    <p class="text-slate-500">
                        No questions added yet.
                    </p>
                </div>
            `;

            return;
        }

        questions.forEach(function (question, index) {

            const card = document.createElement("div");

            card.className =
                "bg-white border border-slate-200 rounded-xl p-6 shadow-sm";

            const heading = document.createElement("h3");

            heading.className =
                "font-bold text-slate-800 text-lg mb-3";

            heading.textContent =
                (index + 1) + ". " + question.question;

            card.appendChild(heading);


            const details = document.createElement("p");

            details.className =
                "text-sm text-slate-500 mb-3";

            details.textContent =
                question.category + " | " + question.difficulty;

            card.appendChild(details);


            question.options.forEach(function (option, optionIndex) {

                const optionText = document.createElement("p");

                optionText.className = "text-sm text-slate-600 py-1";

                optionText.textContent =
                    "Option " + (optionIndex + 1) + ": " + option;

                if (optionIndex === question.answer) {
                    optionText.classList.add(
                        "text-green-600",
                        "font-semibold"
                    );

                    optionText.textContent += " (Correct Answer)";
                }

                card.appendChild(optionText);

            });


            // Delete Button
            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete Question";

            deleteBtn.className =
                "mt-4 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100";

            deleteBtn.addEventListener("click", function () {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this question?"
                );

                if (confirmDelete) {

                    questions.splice(index, 1);

                    saveQuestions();
                    displayQuestions();

                }

            });

            card.appendChild(deleteBtn);

            questionsList.appendChild(card);

        });

    }


    // Add New Question
    questionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const newQuestion = {

            category: questionCategory.value,
            difficulty: questionDifficulty.value,

            question: questionText.value.trim(),

            options: [
                option1.value.trim(),
                option2.value.trim(),
                option3.value.trim(),
                option4.value.trim()
            ],

            answer: Number(correctAnswer.value)

        };


        // Check Empty Values
        if (
            !newQuestion.question ||
            newQuestion.options.some(function (option) {
                return option === "";
            })
        ) {

            formMessage.textContent = "Please fill all fields.";

            formMessage.className =
                "text-sm mt-4 text-red-600";

            return;

        }


        questions.push(newQuestion);

        saveQuestions();

        questionForm.reset();

        formMessage.textContent =
            "Question added successfully!";

        formMessage.className =
            "text-sm mt-4 text-green-600";

        displayQuestions();

    });


    // Initial Display
    displayQuestions();

});
