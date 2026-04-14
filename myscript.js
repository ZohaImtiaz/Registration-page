// Dynamic session options
const sessions = {
  Workshop: ["JavaScript Basics", "CSS Flexbox"],
  Seminar: ["Tech Trends", "AI Ethics"],
  Hackathon: ["Beginner Track", "Advanced Track"]
};

const form = document.getElementById("regForm");
const eventType = document.getElementById("eventType");
const session = document.getElementById("session");

// Update session dropdown when event type changes
eventType.addEventListener("change", function () {
  const selected = eventType.value;
  session.innerHTML = '<option value="">-- Select Session --</option>';

  if (sessions[selected]) {
    sessions[selected].forEach(s => {
      const opt = document.createElement("option");
      opt.textContent = s;
      opt.value = s;
      session.appendChild(opt);
    });
  }
});

// Validation on submit
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Clear previous errors
  document.getElementById("success").textContent = "";
  clearErrors();

  let valid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value.trim();

  // Name validation
  if (name === "") {
    showError("nameError", "Name is required", "name");
    valid = false;
  }

  // Email validation
  if (!email.includes("@") || !email.includes(".")) {
    showError("emailError", "Enter a valid email", "email");
    valid = false;
  }

  // Age validation
  if (isNaN(age) || age === "") {
    showError("ageError", "Age must be a number", "age");
    valid = false;
  } else if (age < 16 || age > 60) {
    showError("ageError", "Age must be between 16 and 60", "age");
    valid = false;
  }

  if (valid) {
    document.getElementById("success").textContent = "Registration Successful!";
  }
});

// Helper functions
function showError(spanId, message, inputId) {
  document.getElementById(spanId).textContent = message;
  document.getElementById(inputId).classList.add("error-border");
}

function clearErrors() {
  ["nameError", "emailError", "ageError"].forEach(id => {
    document.getElementById(id).textContent = "";
  });

  ["name", "email", "age"].forEach(id => {
    document.getElementById(id).classList.remove("error-border");
  });
}
