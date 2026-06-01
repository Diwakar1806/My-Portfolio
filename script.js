const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");
const heroSection = document.getElementById("home");
const profileOrbit = document.getElementById("profile-orbit");

const fields = {
    name: {
        input: document.getElementById("name"),
        error: document.getElementById("name-error"),
        message: "Please enter your name."
    },
    email: {
        input: document.getElementById("email"),
        error: document.getElementById("email-error"),
        message: "Please enter your email address."
    },
    subject: {
        input: document.getElementById("subject"),
        error: document.getElementById("subject-error"),
        message: "Please enter a subject."
    },
    message: {
        input: document.getElementById("message"),
        error: document.getElementById("message-error"),
        message: "Please enter your message."
    }
};

const emailRegex = /^(?!.*\.\.)(?!.*@.*@)[A-Za-z0-9](?:[A-Za-z0-9._%+-]{0,62}[A-Za-z0-9])?@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z]{2,})+$/;
let successTimer;

function closeMobileMenu() {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

function showError(field, message) {
    field.input.classList.add("invalid");
    field.input.setAttribute("aria-invalid", "true");
    field.error.textContent = message;
}

function clearError(field) {
    field.input.classList.remove("invalid");
    field.input.removeAttribute("aria-invalid");
    field.error.textContent = "";
}

function clearSuccessMessage() {
    window.clearTimeout(successTimer);
    successMessage.textContent = "";
}

function setProfileLayout(isExpanded) {
    if (!profileOrbit) {
        return;
    }

    profileOrbit.classList.toggle("is-expanded", isExpanded);
}

if ("IntersectionObserver" in window && heroSection && profileOrbit) {
    const heroObserver = new IntersectionObserver(
        (entries) => {
            const heroEntry = entries[0];
            const heroIsMostlyVisible = heroEntry.isIntersecting && heroEntry.intersectionRatio >= 0.52;

            setProfileLayout(!heroIsMostlyVisible);
        },
        {
            threshold: [0, 0.25, 0.52, 0.75, 1]
        }
    );

    heroObserver.observe(heroSection);
}

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearSuccessMessage();

    let isValid = true;

    Object.values(fields).forEach((field) => {
        const value = field.input.value.trim();

        if (!value) {
            showError(field, field.message);
            isValid = false;
        } else {
            clearError(field);
        }
    });

    const emailValue = fields.email.input.value.trim();

    if (emailValue && !emailRegex.test(emailValue)) {
        showError(fields.email, "Please enter a valid email address, such as user@domain.com.");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    contactForm.reset();
    Object.values(fields).forEach(clearError);

    successMessage.textContent = "Thank you! Your message has been validated successfully.";
    successTimer = window.setTimeout(() => {
        successMessage.textContent = "";
    }, 5000);
});

Object.values(fields).forEach((field) => {
    field.input.addEventListener("input", () => {
        clearError(field);
        clearSuccessMessage();
    });
});
