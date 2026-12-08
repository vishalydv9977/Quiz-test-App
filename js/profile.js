
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML Elements
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const saveProfileBtn = document.getElementById("saveProfileBtn");
    const profileMessage = document.getElementById("profileMessage");

    const totalQuizzes = document.getElementById("totalQuizzes");
    const averageScore = document.getElementById("averageScore");
    const bestScore = document.getElementById("bestScore");


    // Load Saved Profile
    const savedProfile = JSON.parse(
        localStorage.getItem("studentProfile")
    ) || {};

    profileName.value = savedProfile.name || "";
    profileEmail.value = savedProfile.email || "";


    // Save Profile
    saveProfileBtn.addEventListener("click", function () {

        const name = profileName.value.trim();
        const email = profileEmail.value.trim();

        if (name === "" || email === "") {
            profileMessage.textContent = "Please fill all fields.";
            profileMessage.className = "text-sm mt-3 text-red-600";
            return;
        }

        const profile = {
            name: name,
            email: email
        };

        localStorage.setItem(
            "studentProfile",
            JSON.stringify(profile)
        );

        profileMessage.textContent = "Profile saved successfully!";
        profileMessage.className = "text-sm mt-3 text-green-600";

    });


    // Load Quiz Statistics
    const history = JSON.parse(
        localStorage.getItem("quizHistory")
    ) || [];

    const total = history.length;

    let average = 0;
    let best = 0;

    if (total > 0) {

        const totalPercentage = history.reduce(function (sum, attempt) {
            return sum + attempt.percentage;
        }, 0);

        average = Math.round(totalPercentage / total);

        best = Math.max(...history.map(function (attempt) {
            return attempt.percentage;
        }));

    }

    totalQuizzes.textContent = total;
    averageScore.textContent = average + "%";
    bestScore.textContent = best + "%";

});
