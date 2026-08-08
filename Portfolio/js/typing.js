/*==================================================
                TYPING.JS
        Hero Typing Animation
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const roles = [

        "Frontend Developer",

        "MERN Stack Developer",

        "Python Programmer",

        "Problem Solver",

        "Tech Enthusiast"

    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delayBetweenWords = 1500;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (!isDeleting) {

            typingElement.textContent =
                currentRole.substring(0, charIndex);

            charIndex++;

            if (charIndex > currentRole.length) {

                isDeleting = true;

                setTimeout(typeEffect, delayBetweenWords);

                return;
            }

        } else {

            typingElement.textContent =
                currentRole.substring(0, charIndex);

            charIndex--;

            if (charIndex < 0) {

                isDeleting = false;

                roleIndex++;

                if (roleIndex >= roles.length) {

                    roleIndex = 0;

                }

            }

        }

        setTimeout(
            typeEffect,
            isDeleting ? deletingSpeed : typingSpeed
        );

    }

    typeEffect();

});