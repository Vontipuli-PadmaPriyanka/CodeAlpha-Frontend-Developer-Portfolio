/*==================================================
                NAVBAR JAVASCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector("nav");
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section");



    /*==========================================
            MOBILE MENU
    ==========================================*/

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        if (menuBtn.classList.contains("fa-bars")) {

            menuBtn.classList.remove("fa-bars");
            menuBtn.classList.add("fa-xmark");

        } else {

            menuBtn.classList.remove("fa-xmark");
            menuBtn.classList.add("fa-bars");

        }

    });



    /*==========================================
            CLOSE MENU AFTER CLICK
    ==========================================*/

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.classList.remove("fa-xmark");
            menuBtn.classList.add("fa-bars");

        });

    });



    /*==========================================
            NAVBAR SCROLL EFFECT
    ==========================================*/

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            navbar.style.background = "rgba(15,23,42,.95)";
            navbar.style.backdropFilter = "blur(20px)";
            navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.25)";

        } else {

            navbar.style.background = "rgba(15,23,42,.75)";
            navbar.style.boxShadow = "none";

        }

    });



    /*==========================================
            ACTIVE NAVIGATION
    ==========================================*/

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    });



    /*==========================================
            SMOOTH SCROLL
    ==========================================*/

    navItems.forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

});


/*==================================================
            SCROLL TO TOP
==================================================*/

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTopBtn.style.display = "flex";

    } else {

        scrollTopBtn.style.display = "none";

    }

});


scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});