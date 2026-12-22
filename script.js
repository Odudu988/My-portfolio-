
const toggleBtn = document.getElementById("theme");

// Check the previously saved theme
let isDark = localStorage.getItem("theme") === "dark";

// Apply the selected theme
function applyTheme() {
    document.documentElement.style.setProperty(
        "--bg-color",
        isDark ? "#121212" : "#ffffff"
    );

    document.documentElement.style.setProperty(
        "--text-color",
        isDark ? "#ffffff" : "#000000"
    );

    document.documentElement.style.setProperty(
        "--primary-color",
        isDark ? "#bb86fc" : "#0077ff"
    );

    document.documentElement.style.setProperty(
        "--secondary-color",
        isDark ? "#222222" : "#444444"
    );

    document.documentElement.style.setProperty(
        "--card-bg",
        isDark ? "#1e1e1e" : "#f4f4f4"
    );

    document.documentElement.style.setProperty(
        "--card-text",
        isDark ? "#ffffff" : "#222222"
    );

    if (toggleBtn) {
        toggleBtn.textContent = isDark
            ? "Light Mode ☀️"
            : "Dark Mode 🌙";
    }
}

// Apply theme when the page loads
applyTheme();

// Switch theme when button is clicked
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        isDark = !isDark;

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        applyTheme();
    });
}
