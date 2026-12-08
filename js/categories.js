
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML Elements
    const searchInput = document.getElementById("searchQuiz");
    const subjectFilter = document.getElementById("subjectFilter");
    const difficultyFilter = document.getElementById("difficultyFilter");
    const categoryContainer = document.getElementById("categoryContainer");
    const noResults = document.getElementById("noResults");

    // Default Categories
    const defaultCategories = [
        "Programming",
        "Database",
        "Web Development",
        "Aptitude"
    ];

    // Get Admin Categories
    let categories = JSON.parse(
        localStorage.getItem("quizCategories")
    ) || defaultCategories;

    // Category Icons
    const categoryIcons = {
        "programming": "💻",
        "database": "🗄️",
        "web development": "🌐",
        "aptitude": "🧠"
    };

    // Category Descriptions
    const categoryDescriptions = {
        "programming": "Test your knowledge of programming concepts and languages.",
        "database": "Practice SQL, DBMS and database management concepts.",
        "web development": "Test your HTML, CSS and JavaScript knowledge.",
        "aptitude": "Improve logical reasoning and problem-solving skills."
    };

    // Difficulty Levels
    const difficulties = [
        "Beginner",
        "Intermediate",
        "Advanced"
    ];

    // Display Categories
    function displayCategories() {

        categoryContainer.innerHTML = "";

        categories.forEach(function (category) {

            const card = document.createElement("div");

            card.className =
                "category-card bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition";

            card.dataset.category = category;

            // Icon
            const icon = document.createElement("div");

            icon.className = "text-4xl mb-4";

            icon.textContent =
                categoryIcons[category.toLowerCase()] || "📚";

            // Category Name
            const heading = document.createElement("h3");

            heading.className = "text-xl font-bold text-slate-800";
            heading.textContent = category;

            // Description
            const description = document.createElement("p");

            description.className =
                "text-slate-500 text-sm mt-2 mb-5";

            description.textContent =
                categoryDescriptions[category.toLowerCase()] ||
                "Choose your difficulty level and test your knowledge.";

            // Difficulty Links Container
            const linksContainer = document.createElement("div");

            linksContainer.className = "space-y-2";

            difficulties.forEach(function (difficulty) {

                const link = document.createElement("a");

                const params = new URLSearchParams();

                params.set("category", category);
                params.set("difficulty", difficulty);

                link.href = "quiz.html?" + params.toString();

                link.textContent = difficulty;

                link.className =
                    "block text-center py-2 rounded-lg transition";

                if (difficulty === "Beginner") {
                    link.classList.add(
                        "bg-green-50",
                        "text-green-700",
                        "hover:bg-green-100"
                    );
                }

                else if (difficulty === "Intermediate") {
                    link.classList.add(
                        "bg-yellow-50",
                        "text-yellow-700",
                        "hover:bg-yellow-100"
                    );
                }

                else {
                    link.classList.add(
                        "bg-red-50",
                        "text-red-700",
                        "hover:bg-red-100"
                    );
                }

                linksContainer.appendChild(link);

            });

            card.appendChild(icon);
            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(linksContainer);

            categoryContainer.appendChild(card);

        });

        // Update Subject Filter
        updateSubjectFilter();

        // Apply Search and Filters
        filterCategories();

    }

    // Update Subject Filter Options
    function updateSubjectFilter() {

        const selectedValue = subjectFilter.value;

        subjectFilter.innerHTML = "";

        const allOption = document.createElement("option");

        allOption.value = "all";
        allOption.textContent = "All Subjects";

        subjectFilter.appendChild(allOption);

        categories.forEach(function (category) {

            const option = document.createElement("option");

            option.value = category;
            option.textContent = category;

            subjectFilter.appendChild(option);

        });

        if (categories.includes(selectedValue)) {
            subjectFilter.value = selectedValue;
        } else {
            subjectFilter.value = "all";
        }

    }

    // Search and Filter Categories
    function filterCategories() {

        const searchValue =
            searchInput.value.toLowerCase().trim();

        const selectedSubject = subjectFilter.value;
        const selectedDifficulty = difficultyFilter.value;

        const categoryCards =
            document.querySelectorAll(".category-card");

        let visibleCards = 0;

        categoryCards.forEach(function (card) {

            const category = card.dataset.category;

            const categoryName =
                card.querySelector("h3").textContent.toLowerCase();

            const matchesSearch =
                categoryName.includes(searchValue);

            const matchesSubject =
                selectedSubject === "all" ||
                category === selectedSubject;

            const shouldShow =
                matchesSearch && matchesSubject;

            card.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCards++;
            }

            const difficultyLinks =
                card.querySelectorAll("a");

            difficultyLinks.forEach(function (link) {

                const matchesDifficulty =
                    selectedDifficulty === "all" ||
                    link.textContent.trim() === selectedDifficulty;

                link.style.display =
                    matchesDifficulty ? "" : "none";

            });

        });

        noResults.classList.toggle(
            "hidden",
            visibleCards !== 0
        );

    }

    // Search Event
    searchInput.addEventListener("input", filterCategories);

    // Subject Filter Event
    subjectFilter.addEventListener("change", filterCategories);

    // Difficulty Filter Event
    difficultyFilter.addEventListener("change", filterCategories);

    // Initial Display
    displayCategories();

});
