function checkStrength() {
  const password = document.getElementById("passwordInput").value;

  // Define criteria tests and their corresponding element IDs
  const criteria = [
    [password.length >= 8, "criteria-length"],
    [/[A-Z]/.test(password), "criteria-upper"],
    [/[a-z]/.test(password), "criteria-lower"],
    [/[0-9]/.test(password), "criteria-number"],
    [/[^A-Za-z0-9]/.test(password), "criteria-special"],
  ];

  let score = 0;
  let missing = [];

  // Update UI for each criterion
  criteria.forEach(([passed, id]) => {
    const el = document.getElementById(id);
    if (passed) {
      el.classList.add("passed");
      score++;
    } else {
      el.classList.remove("passed");
      missing.push(el.innerText);
    }
  });

  // Update strength label and bar
  const strengthLabel = document.getElementById("strengthLabel");
  const strengthFill = document.getElementById("strengthFill");
  const strengthMessage = document.getElementById("strengthMessage");

  let label = "Very Weak";
  let color = "#e74c3c"; // red
  let width = (score / criteria.length) * 100;

  if (score === 5) {
    label = "Strong";
    color = "#4ccd53"; // green
  } else if (score >= 4) {
    label = "Good";
    color = "#f1c40f"; // yellow
  } else if (score >= 3) {
    label = "Fair";
    color = "#e67e22"; // orange
  }

  strengthLabel.innerText = `Strength: ${label}`;
  strengthFill.style.width = width + "%";
  strengthFill.style.backgroundColor = color;

  // Display helpful message about what's missing
  if (missing.length === 0) {
    strengthMessage.innerText = "Great! Your password meets all criteria.";
    strengthMessage.style.color = "#5cd65c"; // green
  } else {
    const lastItem = missing.pop();
    const missingText =
      missing.length > 0 ? missing.join(", ") + " and " + lastItem : lastItem;
    strengthMessage.innerText = `Please include: ${missingText} to improve your password.`;
    strengthMessage.style.color = "#f0b32d"; // yellowish warning
  }
}

// Initialize on page load
window.onload = () => {
  checkStrength();
};

// Add event listener for real-time checking
document.getElementById("passwordInput").addEventListener("input", checkStrength);
