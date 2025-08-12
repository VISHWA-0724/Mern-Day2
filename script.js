// Welcome alert
window.addEventListener("load", () => {
  alert("Welcome to the Project Registration Page!");
});

// Reusable validation function
function validateForm(fields) {
  for (let field of fields) {
    if (!field.value.trim()) return false;
  }
  return true;
}

// Form validation
document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let department = document.getElementById("department");
  let year = document.getElementById("year");
  let title = document.getElementById("title");

  let allFields = [name, email, department, year, title];

  if (!validateForm(allFields)) {
    alert("Please fill in all fields.");
    return;
  }

  // Email format check
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    alert("Invalid email address.");
    return;
  }

  alert("Registration Successful");
});

// Click Me button changes color/text
document.getElementById("clickMeBtn").addEventListener("click", () => {
  let section = document.getElementById("colorSection");

  // Array of colors and texts
  let colors = ["#ff9800", "#4CAF50", "#2196F3", "#9C27B0"];
  let texts = ["Bright Orange!", "Fresh Green!", "Cool Blue!", "Royal Purple!"];

  // Random selection
  let index = Math.floor(Math.random() * colors.length);
  section.style.backgroundColor = colors[index];
  section.textContent = texts[index];
});
