const themeToggle = document.querySelector("[data-theme-toggle]");
const savedTheme = localStorage.getItem("bulliano-theme");
const currentYear = String(new Date().getFullYear());

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = currentYear;
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "light"));
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${theme === "light" ? "dark" : "light"} mode`
  );
  themeToggle.title = `Switch to ${theme === "light" ? "dark" : "light"} mode`;
  localStorage.setItem("bulliano-theme", theme);
}

setTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  themeToggle.classList.remove("is-pulling");
  void themeToggle.offsetWidth;
  themeToggle.classList.add("is-pulling");
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

themeToggle.addEventListener("animationend", () => {
  themeToggle.classList.remove("is-pulling");
});
