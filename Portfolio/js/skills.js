/*==================================================
                SKILLS.JS
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadSkills();

});


/*==================================================
                LOAD SKILLS
==================================================*/

async function loadSkills() {

    try {

        const response = await fetch("data/skills.json");

        if (!response.ok) {

            throw new Error("Unable to load skills.");

        }

        const skills = await response.json();

        renderSkills(skills);

    }

    catch (error) {

        console.error(error);

    }

}


/*==================================================
                RENDER SKILLS
==================================================*/

function renderSkills(skills) {

    const container = document.getElementById("skillsContainer");

    if (!container) return;

    container.innerHTML = "";

    const categories = [...new Set(skills.map(skill => skill.category))];

    categories.forEach(category => {

        const categorySection = document.createElement("div");

        categorySection.className = "skill-category";

        categorySection.innerHTML = `

            <h2 class="category-title">

                ${category}

            </h2>

            <div class="skills-grid" id="${category.replace(/\s+/g,'')}">

            </div>

        `;

        container.appendChild(categorySection);

        const grid = categorySection.querySelector(".skills-grid");

        const filteredSkills = skills.filter(skill => skill.category === category);

        filteredSkills.forEach(skill => {

            const card = document.createElement("div");

            card.className = "skill-card";

            card.innerHTML = `

                <div class="skill-header">

                    <i class="${skill.icon} skill-icon"></i>

                    <h3>${skill.name}</h3>

                </div>

                <div class="progress-bar">

                    <div
                        class="progress-fill"
                        data-level="${skill.level}"
                        style="width:0%;">

                    </div>

                </div>

                <div class="skill-footer">

                    <span>${skill.level}%</span>

                </div>

            `;

            grid.appendChild(card);

        });

    });

    animateSkillBars();

}


/*==================================================
        PROGRESS BAR ANIMATION
==================================================*/

function animateSkillBars() {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const bar = entry.target;

                const level = bar.dataset.level;

                bar.style.width = level + "%";

                observer.unobserve(bar);

            }

        });

    }, {

        threshold: 0.5

    });

    document.querySelectorAll(".progress-fill").forEach(bar => {

        observer.observe(bar);

    });

}


/*==================================================
            HOVER EFFECT
==================================================*/

document.addEventListener("mouseover", (e) => {

    const card = e.target.closest(".skill-card");

    if (!card) return;

    card.style.transform = "translateY(-10px)";

});

document.addEventListener("mouseout", (e) => {

    const card = e.target.closest(".skill-card");

    if (!card) return;

    card.style.transform = "translateY(0)";

});