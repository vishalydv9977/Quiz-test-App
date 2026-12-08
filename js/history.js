
document.addEventListener("DOMContentLoaded", function () {

    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];

    const table = document.getElementById("historyTable");
    const emptyMessage = document.getElementById("emptyMessage");

    document.getElementById("totalAttempts").textContent = history.length;

    if (history.length === 0) {
        emptyMessage.classList.remove("hidden");
        return;
    }

    const average = Math.round(
        history.reduce((sum, item) => sum + item.percentage, 0) / history.length
    );

    const best = Math.max(...history.map(item => item.percentage));

    document.getElementById("averageScore").textContent = average + "%";
    document.getElementById("bestScore").textContent = best + "%";

    history.slice().reverse().forEach(function (item) {

        const row = document.createElement("tr");

        row.className = "border-t border-slate-100";

        const values = [
            item.category,
            item.difficulty,
            item.score + "/" + item.total,
            item.percentage + "%",
            item.percentage >= 50 ? "Passed" : "Needs Practice"
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");

            cell.className = "p-4 text-slate-700 whitespace-nowrap";
            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

});
