// Week 3: JavaScript features for Mythili K's portfolio

// 1. Dark/Light mode: change the page theme when the user clicks the button.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
});

// 2. Contact form validation: check required fields and validate email format.
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = emailInput.value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    showFormMessage("Please fill in all fields.", "error");
  } else if (!isValidEmail(email)) {
    showFormMessage("Please enter a valid email address.", "error");
  } else {
    showFormMessage("Form details look valid! Thank you.", "success");
    contactForm.reset();
  }
});

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

// 3. Back-to-top: show the button after scrolling and smoothly return to the top.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 300);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
