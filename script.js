// 1. Dark / Light Mode
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkModeOn = document.body.classList.contains("dark");
  themeToggle.textContent = darkModeOn
    ? "Switch to Light Mode"
    : "Switch to Dark Mode";
});
 
// 2. Contact form email validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");
 
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
  if (email === "") {
    formMessage.textContent = "Error: Please enter your email address.";
  } else if (!emailPattern.test(email)) {
    formMessage.textContent = "Error: Please enter a valid email address.";
  } else {
    formMessage.style.color = "#16a34a";
    formMessage.textContent = "Thank you! Your email address looks valid.";
  }
});
 
// 3. Back-to-top button
const topButton = document.getElementById("topButton");
window.addEventListener("scroll", () => {
  topButton.style.display = window.scrollY > 250 ? "block" : "none";
});
topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
