// 1. Counter Logic
let count = 0;
const counterDisplay = document.getElementById("counter-text");
const incBtn = document.getElementById("increaseBtn");

incBtn.addEventListener("click", () => {
    count++; // Value badhana
    counterDisplay.textContent = "Count: " + count;
});

// 2. Theme Toggle Logic
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
    // Body ka background aur text color change karna
    document.body.classList.toggle("dark-theme-active");
});

// 3. Input Validation Logic
const inputField = document.getElementById("userInput");
const valBtn = document.getElementById("validateBtn");
const errorDisplay = document.getElementById("error-msg");

valBtn.addEventListener("click", () => {
    let message = inputField.value;
    if (message.length < 5) {
        errorDisplay.textContent = "Too short! Write more.";
        errorDisplay.style.color = "red";
    } else {
        errorDisplay.textContent = "Great! Message valid.";
        errorDisplay.style.color = "green";
    }
});
// Validation logic update
valBtn.addEventListener("click", () => {
    let message = inputField.value;
    const box = inputField.parentElement; // Card ko pakda

    if (message.length < 5) {
        errorDisplay.textContent = "⚠️ Too short!";
        box.style.borderColor = "red";
    } else {
        errorDisplay.textContent = "✅ That's a great message!";
        box.style.borderColor = "#00ff88"; // Neon green border
        // Chota sa shake effect ya animation add kar sakte hain
    }
});