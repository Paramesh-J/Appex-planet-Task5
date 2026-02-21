// CONTACT FORM VALIDATION

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("formMessage");

    if (name === "" || email === "") {
        message.textContent = "All fields are required!";
        message.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        message.textContent = "Enter a valid email!";
        message.style.color = "red";
        return;
    }

    message.textContent = "Form submitted successfully!";
    message.style.color = "green";

    this.reset();
});

// SMOOTH SCROLL EFFECT

document.querySelectorAll("nav a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});