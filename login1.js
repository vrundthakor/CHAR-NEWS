// Ensure username is lowercase
document.getElementById("username").addEventListener("input", function () {
    const username = this.value;
    if (username.toLowerCase() !== username) {
        this.setCustomValidity("Username must be in lowercase.");
    } else {
        this.setCustomValidity("");
    }
});

// Ensure password and confirm password match
document.getElementById("recheckpassword").addEventListener("input", function () {
    const password = document.getElementById("password").value;
    const recheckPassword = this.value;
    if (password !== recheckPassword) {
        this.setCustomValidity("Passwords do not match.");
    } else {
        this.setCustomValidity("");
    }
});

// Form submission handler
document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    // Optional: More validation logic can go here

    alert("Form submitted successfully!");
});
