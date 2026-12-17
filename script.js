// Dark and Light Mode

const themeBtn = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");

    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    if (themeIcon) {
        themeIcon.classList.toggle("fa-moon", !isDark);
        themeIcon.classList.toggle("fa-sun", isDark);
    }
});

// Contact Form Validation

// Web3Forms Contact Form Integration

const contactForm = document.getElementById("contact-form");
const formResult = document.getElementById("form-result");

if (contactForm && formResult) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = document.getElementById("submit-btn");

        // Show sending message
        submitButton.disabled = true;
        formResult.textContent = "Sending your message...";

        try {

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {

                formResult.textContent =
                    "Thank you! Your message has been sent successfully.";

                contactForm.reset();

            } else {

                const errorMessage =
                result.message ||
                result.body?.message ||
                `Request failed. HTTP Status: ${response.status}`;

                formResult.textContent = errorMessage;

                console.error("Web3Forms response:", response.status, result);

            }

        } catch (error) {

            formResult.textContent =
                "Something went wrong. Please check your internet connection.";

            console.error("Web3Forms error:", error);

        } finally {

            submitButton.disabled = false;

        }

    });

}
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