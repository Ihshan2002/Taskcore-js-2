// 1. Select the elements from the webpage
const emailField = document.getElementById("emailInput");
const passwordField = document.getElementById("passwordInput");
const loginButton = document.querySelector(".login-btn");
const messageBox = document.getElementById("messageBox");
const liveGreeting = document.querySelector("#liveGreeting");

// 2. Listen for 'input' (Typing in real-time)
emailField.addEventListener("input", function() {
    let currentEmail = emailField.value;
    
    if (currentEmail.length > 0) {
        liveGreeting.textContent = "Hello, " + currentEmail + "! Ready to get hired?";
    } else {
        liveGreeting.textContent = "";
    }
});

// 3. Listen for 'click' (When user clicks the login button)
loginButton.addEventListener("click", function() {
    
    // Get the values user typed
    let emailValue = emailField.value;
    let passwordValue = passwordField.value;

    // Reset classes first
    messageBox.classList.remove("hidden", "error-msg", "success-msg");

    // Simple validation logic
    if (emailValue === "" || passwordValue === "") {
        // Error Scenario
        messageBox.classList.add("error-msg");
        messageBox.textContent = "Oops! Email and Password cannot be empty.";
    } else {
        // Success Scenario
        messageBox.classList.add("success-msg");
        messageBox.innerHTML = `Welcome back, <strong>${emailValue}</strong>! Redirecting to dashboard...`;
        
        // Clear inputs after successful login
        emailField.value = "";
        passwordField.value = "";
        liveGreeting.textContent = "";
    }
});