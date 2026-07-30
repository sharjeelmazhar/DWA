// contact.js
// This code runs on the contact page.
// It checks the form on the front end only. There is no backend, so when the
// form is correct we simply show a success message.

// Grab the form and the success box once so we can use them below.
var contactForm = document.getElementById("contact-form");
var successBox = document.getElementById("success-box");

// A small helper to show an error message under a field.
function showError(fieldId, message) {
  document.getElementById(fieldId + "-error").textContent = message;
}

// A small helper to clear an error message.
function clearError(fieldId) {
  document.getElementById(fieldId + "-error").textContent = "";
}

// Check that an email looks sensible (something@something.something).
// This is a simple check that is good enough for a beginner project.
function looksLikeEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// Check the whole form. Returns true if everything is valid.
function validateForm() {
  var isValid = true;

  // Read the values and remove spaces from the start and end.
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();

  // --- Name ---
  if (name === "") {
    showError("name", "Please enter your name.");
    isValid = false;
  } else {
    clearError("name");
  }

  // --- Email ---
  if (email === "") {
    showError("email", "Please enter your email address.");
    isValid = false;
  } else if (looksLikeEmail(email) === false) {
    showError("email", "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError("email");
  }

  // --- Subject ---
  if (subject === "") {
    showError("subject", "Please enter a subject.");
    isValid = false;
  } else {
    clearError("subject");
  }

  // --- Message ---
  if (message === "") {
    showError("message", "Please enter a message.");
    isValid = false;
  } else if (message.length < 10) {
    showError("message", "Your message should be at least 10 characters.");
    isValid = false;
  } else {
    clearError("message");
  }

  return isValid;
}

// Run the check when the form is submitted.
contactForm.addEventListener("submit", function (event) {
  // Stop the page from reloading, which is the normal form behaviour.
  event.preventDefault();

  if (validateForm() === true) {
    // The form is valid, so show the success message and reset the fields.
    successBox.style.display = "block";
    contactForm.reset();
    // Move the view up so the user can see the success message.
    successBox.scrollIntoView({ behavior: "smooth" });
  } else {
    // Hide the success message if it was showing from a previous attempt.
    successBox.style.display = "none";
  }
});
