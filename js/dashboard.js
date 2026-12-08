
document.addEventListener("DOMContentLoaded", function () {

    // Quiz History
    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];

    // Categories
    const categories = JSON.parse(localStorage.getItem("quizCategories")) || [
        "Programming",
        "Database",
        "Web Development",
        "Aptitude"
    ];

    // Calculate Statistics
    const total = history.length;

    const average = total > 0
        ? Math.round(
            history.reduce((sum, item) => sum + item.percentage, 0) / total
        )
        : 0;

    const best = total > 0
        ? Math.max(...history.map(item => item.percentage))
        : 0;

    // Update Statistics
    document.getElementById("totalQuizzes").textContent = total;
    document.getElementById("averageScore").textContent = average + "%";
    document.getElementById("bestScore").textContent = best + "%";
    document.getElementById("availableCategories").textContent = categories.length;


    // Load Dashboard Categories
    const categoryContainer = document.getElementById("dashboardCategories");

    if (categoryContainer) {

        categoryContainer.innerHTML = "";

        categories.forEach(function (category) {

            const card = document.createElement("div");

            card.className =
                "bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition";

            const heading = document.createElement("h3");
            heading.className = "text-lg font-bold text-slate-800";
            heading.textContent = category;

            const description = document.createElement("p");
            description.className = "text-slate-500 text-sm mt-2";
            description.textContent = "Explore quizzes and test your knowledge.";

            const link = document.createElement("a");
            link.href = "categories.html";
            link.className =
                "inline-block mt-5 text-blue-600 font-semibold text-sm";
            link.textContent = "Explore Quiz →";

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(link);

            categoryContainer.appendChild(card);

        });

    }


    // Recent Quiz Activity
    const recentActivity = document.getElementById("recentActivity");

    if (recentActivity) {

        recentActivity.innerHTML = "";

        if (history.length === 0) {

            recentActivity.textContent = "No quiz activity yet. Start your first quiz!";

        } else {

            const recentHistory = history.slice(-5).reverse();

            recentHistory.forEach(function (item) {

                const card = document.createElement("div");

                card.className =
                    "bg-slate-50 rounded-xl p-5 border border-slate-100";

                const heading = document.createElement("h3");
                heading.className = "font-bold text-lg text-slate-800";
                heading.textContent = item.category;

                const difficulty = document.createElement("p");
                difficulty.className = "text-slate-500 mt-2";
                difficulty.textContent = "Difficulty: " + item.difficulty;

                const score = document.createElement("p");
                score.className = "text-blue-600 font-bold mt-2";
                score.textContent =
                    "Score: " + item.score + "/" + item.total +
                    " (" + item.percentage + "%)";

                const date = document.createElement("p");
                date.className = "text-slate-400 text-sm mt-2";
                date.textContent = item.date;

                card.appendChild(heading);
                card.appendChild(difficulty);
                card.appendChild(score);
                card.appendChild(date);

                recentActivity.appendChild(card);

            });

            const historyLink = document.createElement("a");
            historyLink.href = "history.html";
            historyLink.className =
                "inline-block mt-5 text-blue-600 font-semibold";

            historyLink.textContent = "View All History →";

            recentActivity.appendChild(historyLink);

        }

    }

});
