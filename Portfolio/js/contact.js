// =========================================
// CONTACT INFORMATION
// =========================================

const contactInfo = {
    name: "Vontipuli Priyanka",

    email: "your.email@example.com",

    phone: "+91 XXXXXXXXXX",

    github: "https://github.com/your-github-username",

    linkedin: "https://www.linkedin.com/in/your-linkedin-username",

    location: "Andhra Pradesh, India"
};


// =========================================
// LOAD CONTACT DETAILS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const github = document.getElementById("github");
    const linkedin = document.getElementById("linkedin");
    const location = document.getElementById("location");

    if(email){

        email.innerHTML = `
            <i class="fas fa-envelope"></i>
            ${contactInfo.email}
        `;

        email.href = `mailto:${contactInfo.email}`;
    }

    if(phone){

        phone.innerHTML = `
            <i class="fas fa-phone"></i>
            ${contactInfo.phone}
        `;

        phone.href = `tel:${contactInfo.phone}`;
    }

    if(github){

        github.innerHTML = `
            <i class="fab fa-github"></i>
            GitHub
        `;

        github.href = contactInfo.github;
        github.target = "_blank";
    }

    if(linkedin){

        linkedin.innerHTML = `
            <i class="fab fa-linkedin"></i>
            LinkedIn
        `;

        linkedin.href = contactInfo.linkedin;
        linkedin.target = "_blank";
    }

    if(location){

        location.innerHTML = `
            <i class="fas fa-location-dot"></i>
            ${contactInfo.location}
        `;
    }

});


// =========================================
// CONTACT FORM VALIDATION
// =========================================

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("emailInput").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if(name === "" || email === "" || subject === "" || message === ""){

            alert("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(email)){

            alert("Please enter a valid email address.");
            return;
        }

        alert("✅ Thank you! Your message has been sent successfully.");

        contactForm.reset();

    });

}