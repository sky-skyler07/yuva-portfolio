// Dark and Light Mode

const themeBtn = document.querySelector("#theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerText = "Switch to Light Mode";
    }
    else {
        themeBtn.innerText = "Switch to Dark Mode";
    }

});
// Contact Form Validation

const contactForm = document.querySelector("#contact form");

const emailInput = document.querySelector("#email");

const emailError = document.querySelector("#email-error");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {

        emailError.innerText = "Email cannot be empty!";
        emailInput.focus();

    }

    else if (!emailInput.checkValidity()) {

        emailError.innerText = "Please enter a valid email address!";
        emailInput.focus();

    }

    else if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

    }

    else {

        emailError.innerText = "";

        alert("Email format is valid! This demo does not send messages.");

    }

});

emailInput.addEventListener("input", () => {

    emailError.innerText = "";

});
// Back to Top Button

const topBtn = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.classList.add("show");

    }

    else {

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});