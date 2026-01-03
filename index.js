const form = document.getElementById("notifyForm");
const emailInput = document.getElementById("emailInput");
const errorMsg = document.getElementById("errorMsg");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(e) {
  e.preventDefault();

  const email = emailInput.value.trim();

  emailInput.classList.remove("border-red-500");
  errorMsg.classList.add("hidden");

  if (email === "") {
    // Case A: Input is empty
    showError("Email field cannot be empty.");
  } else if (!emailRegex.test(email)) {
    // Case B: Email format is invalid
    showError("Please provide a valid email address.");
  } else {
    // Success! (For this challenge, we'll just log success)
    alert("Success! You will be notified.");
    emailInput.value = ""; // Clear input on success
  }
}

function showError(message) {
  // 1. Add red border (Tailwind border-red-500)
  emailInput.classList.add("border-red-500");

  // 2. Display the error message
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

// Attach the validation function to the form's submit event
form.addEventListener("submit", validateEmail);