/*==================================================
                SCRIPT.JS
        Main Portfolio Controller
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Portfolio Loaded Successfully 🚀");

    initializeLoader();
    initializeScrollReveal();
    initializeScrollProgress();
    initializeTypingText();
    initializeCurrentYear();

});


/*==================================================
                PAGE LOADER
==================================================*/

function initializeLoader() {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    window.addEventListener("load", () => {

        loader.style.opacity = "0";

        revealVisibleHiddenElements();

        setTimeout(() => {

            loader.style.display = "none";

            window.dispatchEvent(new Event("scroll"));

        }, 500);

    });

}


/*==================================================
                SCROLL REVEAL
==================================================*/

function initializeScrollReveal() {

    const hiddenElements = document.querySelectorAll(".hidden");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.1,

        rootMargin: "0px 0px -50px 0px"

    });

    hiddenElements.forEach(element => {

        observer.observe(element);

        if (element.getBoundingClientRect().top < window.innerHeight) {

            element.classList.add("show");

        }

    });

}

function revealVisibleHiddenElements() {

    const hiddenElements = document.querySelectorAll(".hidden");

    hiddenElements.forEach(element => {

        const rect = element.getBoundingClientRect();

        if (rect.top < window.innerHeight && rect.bottom > 0) {

            element.classList.add("show");

        }

    });

}


/*==================================================
            SCROLL PROGRESS BAR
==================================================*/

function initializeScrollProgress() {

    const progressBar = document.getElementById("progressBar");

    if (!progressBar) return;

    window.addEventListener("scroll", () => {

        const scrollTop = document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const percentage = (scrollTop / scrollHeight) * 100;

        progressBar.style.width = percentage + "%";

    });

}


/*==================================================
            HERO TYPING EFFECT
==================================================*/

function initializeTypingText() {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const roles = [

        "Frontend Developer",

        "MERN Stack Developer",

        "Python Programmer",

        "Problem Solver"

    ];

    let roleIndex = 0;

    let charIndex = 0;

    let deleting = false;

    function type() {

        const currentRole = roles[roleIndex];

        if (!deleting) {

            typingElement.textContent =
                currentRole.substring(0, charIndex++);

            if (charIndex > currentRole.length) {

                deleting = true;

                setTimeout(type, 1200);

                return;

            }

        } else {

            typingElement.textContent =
                currentRole.substring(0, charIndex--);

            if (charIndex < 0) {

                deleting = false;

                roleIndex++;

                if (roleIndex >= roles.length) {

                    roleIndex = 0;

                }

            }

        }

        setTimeout(type, deleting ? 60 : 100);

    }

    type();

}


/*==================================================
            CURRENT YEAR
==================================================*/

function initializeCurrentYear() {

    const year = document.getElementById("currentYear");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

}


/*==================================================
            SMOOTH BUTTON HOVER
==================================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0) scale(1)";

    });

});


/*==================================================
            CARD ANIMATION
==================================================*/

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


/*==================================================
                CONSOLE MESSAGE
==================================================*/

console.log(
`
=========================================
      Priyanka Portfolio
=========================================
Frontend Developer Portfolio
Built with HTML, CSS & JavaScript
=========================================
`
);