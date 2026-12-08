
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // Student Registration
    // =========================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const email = document.getElementById("registerEmail").value.trim().toLowerCase();
            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const message = document.getElementById("registerMessage");

            if (password !== confirmPassword) {
                message.textContent = "Passwords do not match!";
                message.className = "text-center text-sm mt-4 text-red-600";
                return;
            }

            let students = JSON.parse(localStorage.getItem("quizStudents")) || [];

            const existingStudent = students.find(function (student) {
                return student.email === email;
            });

            if (existingStudent) {
                message.textContent = "Email is already registered!";
                message.className = "text-center text-sm mt-4 text-red-600";
                return;
            }

            students.push({
                name: name,
                email: email,
                password: password
            });

            localStorage.setItem("quizStudents", JSON.stringify(students));

            message.textContent = "Registration successful! Redirecting to login...";
            message.className = "text-center text-sm mt-4 text-green-600";

            registerForm.reset();

            setTimeout(function () {
                window.location.href = "login.html";
            }, 1500);

        });

    }


    // =========================
    // Student and Admin Login
    // =========================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;
            const role = document.getElementById("loginRole").value;
            const message = document.getElementById("loginMessage");

            // Admin Login (Frontend Demo)
            if (role === "admin") {

                if (email === "admin@quiztest.com" && password === "admin123") {

                    localStorage.setItem("loggedInUser", JSON.stringify({
                        name: "Admin",
                        email: email,
                        role: "admin"
                    }));

                    window.location.href = "admin.html";

                } else {
                    message.textContent = "Invalid admin email or password!";
                    message.className = "text-center text-sm mt-4 text-red-600";
                }

                return;
            }

            // Student Login
            const students = JSON.parse(localStorage.getItem("quizStudents")) || [];

            const student = students.find(function (item) {
                return item.email === email && item.password === password;
            });

            if (student) {

                localStorage.setItem("loggedInUser", JSON.stringify({
                    name: student.name,
                    email: student.email,
                    role: "student"
                }));

                localStorage.setItem("studentProfile", JSON.stringify({
                    name: student.name,
                    email: student.email
                }));

                window.location.href = "dashboard.html";

            } else {
                message.textContent = "Invalid student email or password!";
                message.className = "text-center text-sm mt-4 text-red-600";
            }

        });

    }


    // =========================
    // Logout Functionality
    // =========================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {

            localStorage.removeItem("loggedInUser");

            window.location.href = "login.html";

        });

    }

});
