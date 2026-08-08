/*==================================================
            PROJECTS.JS
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadProjects();

});


/*==================================================
            LOAD PROJECTS
==================================================*/

async function loadProjects() {

    try {

        const response = await fetch("data/projects.json");

        const projects = await response.json();

        displayProjects(projects);

        initializeFilters(projects);

    } catch (error) {

        console.error("Error loading projects:", error);

        document.getElementById("projectsContainer").innerHTML = `
            <h2 style="text-align:center;">
                Unable to load projects.
            </h2>
        `;
    }

}


/*==================================================
            DISPLAY PROJECTS
==================================================*/

function displayProjects(projects) {

    const container = document.getElementById("projectsContainer");

    container.innerHTML = "";

    projects.forEach(project => {

        const technologies = project.technologies
            .map(skill => `<span>${skill}</span>`)
            .join("");

        const mediaContent = project.video ? `
            <div class="project-video">
                <video controls muted playsinline preload="metadata" poster="${project.image}">
                    <source src="${project.video}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        ` : `
            <div class="project-image">
                <img src="${project.image}"
                     alt="${project.title}">
            </div>
        `;

        const card = document.createElement("div");

        card.className = "project-card fade-up";

        card.innerHTML = `

            ${mediaContent}

            <div class="project-content">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="tech-stack">

                    ${technologies}

                </div>

                <p>

                    <strong>Status :</strong>

                    ${project.status}

                </p>

                <div class="project-buttons">

                    <a href="${project.github}"
                       target="_blank"
                       class="btn">

                       GitHub

                    </a>

                    

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}


/*==================================================
            FILTER BUTTONS
==================================================*/

function initializeFilters(projects) {

    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            const category = button.dataset.filter;

            if (category === "All") {

                displayProjects(projects);

                return;

            }

            const filteredProjects = projects.filter(project =>
                project.category === category
            );

            displayProjects(filteredProjects);

        });

    });

}