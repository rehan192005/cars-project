// The site theme: one file, used by every page.
// It runs the light / dark mode switch in the nav.

// ----- Light mode switch in the nav -----
// Adds or removes the class "light" on <html>, and remembers the choice for every page.
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
    const isLight = () => document.documentElement.classList.contains("light");
    themeToggle.setAttribute("aria-checked", String(isLight()));

    themeToggle.addEventListener("click", function () {
        const light = !isLight();
        document.documentElement.classList.toggle("light", light);
        themeToggle.setAttribute("aria-checked", String(light));
        localStorage.setItem("theme", light ? "light" : "dark");
    });
}
