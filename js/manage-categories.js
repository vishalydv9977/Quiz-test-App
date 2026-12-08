
document.addEventListener("DOMContentLoaded", function () {

    const categoryForm = document.getElementById("categoryForm");
    const categoryName = document.getElementById("categoryName");
    const categoriesList = document.getElementById("categoriesList");
    const formMessage = document.getElementById("formMessage");

    // Get Saved Categories
    let categories = JSON.parse(localStorage.getItem("quizCategories")) || [
        "Programming",
        "Database",
        "Web Development",
        "Aptitude"
    ];

    // Save Categories
    function saveCategories() {
        localStorage.setItem("quizCategories", JSON.stringify(categories));
    }

    // Display Categories
    function displayCategories() {

        categoriesList.innerHTML = "";

        if (categories.length === 0) {
            categoriesList.innerHTML = `
                <p class="text-slate-500 text-center py-5">
                    No categories available.
                </p>
            `;
            return;
        }

        categories.forEach(function (category, index) {

            const categoryCard = document.createElement("div");

            categoryCard.className =
                "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border border-slate-200 p-4 rounded-lg";

            const name = document.createElement("h3");

            name.textContent = category;
            name.className = "font-semibold text-slate-800";

            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";
            deleteBtn.className =
                "bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition";

            deleteBtn.addEventListener("click", function () {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this category?"
                );

                if (confirmDelete) {

                    categories.splice(index, 1);

                    saveCategories();
                    displayCategories();

                }

            });

            categoryCard.appendChild(name);
            categoryCard.appendChild(deleteBtn);

            categoriesList.appendChild(categoryCard);

        });

    }

    // Add New Category
    categoryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const newCategory = categoryName.value.trim();

        if (newCategory === "") {
            return;
        }

        // Check Duplicate Category
        const alreadyExists = categories.some(function (category) {
            return category.toLowerCase() === newCategory.toLowerCase();
        });

        if (alreadyExists) {

            formMessage.textContent = "Category already exists!";
            formMessage.className = "mt-3 text-sm text-red-600";

            return;
        }

        categories.push(newCategory);

        saveCategories();
        displayCategories();

        categoryForm.reset();

        formMessage.textContent = "Category added successfully!";
        formMessage.className = "mt-3 text-sm text-green-600";

    });

    // Initial Display
    saveCategories();
    displayCategories();

});
