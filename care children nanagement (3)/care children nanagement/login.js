const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const pass = password.value;
    const message = document.getElementById("message");

    if (email === "admin@littlesteps.com" && pass === "admin123") {

        message.style.color = "green";
        message.textContent = "Login successful!";

        window.location.href = "dashboard.html";

    } else {

        message.style.color = "red";
        message.textContent = "Invalid email or password.";

    }

});

document.getElementById("forgotPassword").addEventListener("click", function(e) {
    e.preventDefault();
    alert("Please contact your administrator to reset your password.");
});