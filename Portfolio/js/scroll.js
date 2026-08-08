/*==================================================
                SCROLL.JS
        Scroll Animations & Effects
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    revealOnScroll();

    animateSkillBars();

    animateCounters();

    showScrollTopButton();

});


/*==================================================
            SCROLL REVEAL
==================================================*/

function revealOnScroll() {

    const hiddenElements = document.querySelectorAll(".hidden");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.2

    });

    hiddenElements.forEach(element => {

        observer.observe(element);

    });

}


/*==================================================
        ANIMATE SKILL PROGRESS BARS
==================================================*/

function animateSkillBars() {

    const skillSection = document.querySelector("#skills");

    if (!skillSection) return;

    const progressBars = document.querySelectorAll(".progress span");

    let animated = false;

    window.addEventListener("scroll", () => {

        const sectionTop = skillSection.offsetTop - 350;

        if (!animated && window.scrollY >= sectionTop) {

            progressBars.forEach(bar => {

                const value = bar.dataset.width;

                if (value) {

                    bar.style.width = value;

                }

            });

            animated = true;

        }

    });

}


/*==================================================
            COUNTER ANIMATION
==================================================*/

function animateCounters() {

    const counters = document.querySelectorAll(".counter");

    const speed = 80;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = +counter.dataset.target;

                let count = 0;

                const increment = Math.ceil(target / speed);

                const updateCounter = () => {

                    count += increment;

                    if (count >= target) {

                        counter.innerText = target + "+";

                    } else {

                        counter.innerText = count;

                        requestAnimationFrame(updateCounter);

                    }

                };

                updateCounter();

                observer.unobserve(counter);

            }

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => {

        observer.observe(counter);

    });

}


/*==================================================
            SCROLL TO TOP BUTTON
==================================================*/

function showScrollTopButton() {

    const topBtn = document.getElementById("scrollTop");

    if (!topBtn) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topBtn.style.display = "flex";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/*==================================================
            ACTIVE SECTION HIGHLIGHT
==================================================*/

window.addEventListener("scroll", () => {

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*==================================================
            PARALLAX HERO EFFECT
==================================================*/

window.addEventListener("scroll", () => {

    const heroImage = document.querySelector(".hero-image img");

    if (!heroImage) return;

    const scrollValue = window.scrollY;

    heroImage.style.transform =
        `translateY(${scrollValue * 0.12}px)`;

});


/*==================================================
            FADE NAVBAR
==================================================*/

let previousScroll = window.pageYOffset;

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    const currentScroll = window.pageYOffset;

    if (!header) return;

    if (previousScroll > currentScroll) {

        header.style.top = "0";

    } else {

        header.style.top = "-90px";

    }

    previousScroll = currentScroll;

});