
/* =================================
   1. TYPING ANIMATION
================================= */

const title = document.querySelector(".hero-content h2");

if (title) {
    const text = "Future Technology Professional";
    let index = 0;

    title.textContent = "";

    function typeText() {
        if (index < text.length) {
            title.textContent += text.charAt(index);
            index++;
            setTimeout(typeText, 100);
        }
    }

    typeText();
}


/* =================================
   2. DARK MODE TOGGLE
================================= */

const themeButton = document.createElement("button");

themeButton.innerHTML = "🌙";
themeButton.className = "theme-toggle";

document.body.appendChild(themeButton);

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    themeButton.innerHTML =
        document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});


/* =================================
   3. SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    });

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}


/* =================================
   4. SMOOTH PAGE TRANSITIONS
================================= */

document.body.classList.add("page-loaded");

document.querySelectorAll("a").forEach(link => {

    if (
        link.hostname === window.location.hostname &&
        link.pathname.endsWith(".html") &&
        !link.hash &&
        link.target !== "_blank"
    ) {
        link.addEventListener("click", function (event) {

            event.preventDefault();

            const nextPage = this.href;

            document.body.classList.remove("page-loaded");

            setTimeout(() => {
                window.location.href = nextPage;
            }, 400);

        });
    }

});


/* =================================
   5. EMAILJS CONFIGURATION
================================= */

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: "hKXKnX6FbGsg-VmJ8"
    });
}


/* =================================
   6. CONTACT FORM + AUTO REPLY
================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");
        const successNotification = document.getElementById("successNotification");
        const submitButton = contactForm.querySelector('button[type="submit"]');

        // Check empty fields
        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
            return;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";
            return;
        }

        // Check EmailJS library
        if (typeof emailjs === "undefined") {
            formMessage.textContent = "Email service is unavailable. Please try again later.";
            formMessage.style.color = "red";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        formMessage.textContent = "";

        try {

            // Send visitor message to your Gmail
            await emailjs.sendForm(
                "service_u9vh5ht",
                "template_qll22n8",
                contactForm
            );

            // Send automatic thank-you email to visitor
            try {

                await emailjs.sendForm(
                    "service_u9vh5ht",
                    "template_7ukyygc",
                    contactForm
                );

            } catch (replyError) {

                console.error("Auto Reply Error:", replyError);

            }

            contactForm.reset();

            formMessage.textContent = "Your message has been submitted successfully!";
            formMessage.style.color = "green";

            if (successNotification) {
                successNotification.classList.add("show");

                setTimeout(() => {
                    successNotification.classList.remove("show");
                }, 4000);
            }

        } catch (error) {

            console.error("EmailJS Error:", error);

            formMessage.textContent =
                "Sorry, your message could not be sent. Please try again.";

            formMessage.style.color = "red";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message →";

        }

    });

}
