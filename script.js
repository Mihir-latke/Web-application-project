// Dark and Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const darkModeOn = document.body.classList.contains("dark");

    themeToggle.textContent = darkModeOn
        ? "Switch to Light Mode"
        : "Switch to Dark Mode";
});
