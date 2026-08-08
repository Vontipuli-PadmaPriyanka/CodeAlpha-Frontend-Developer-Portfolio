/*==================================================
                THEME.JS
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {

        body.setAttribute("data-theme", savedTheme);
        updateIcon(savedTheme);

    } else {

        body.setAttribute("data-theme", "dark");
        updateIcon("dark");

    }

    // Toggle theme
    themeToggle.addEventListener("click", () => {

        let currentTheme = body.getAttribute("data-theme");

        if (currentTheme === "dark") {

            currentTheme = "light";

        } else {

            currentTheme = "dark";

        }

        body.setAttribute("data-theme", currentTheme);

        localStorage.setItem("portfolio-theme", currentTheme);

        updateIcon(currentTheme);

    });

});


/*==================================================
            UPDATE THEME ICON
==================================================*/

function updateIcon(theme) {

    const icon = document.querySelector("#themeToggle i");

    if (!icon) return;

    if (theme === "dark") {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    } else {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }

}