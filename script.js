// ==========================================
// MENU MOBILE
// ==========================================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// ==========================================
// EFFET MACHINE À ÉCRIRE
// ==========================================

const words = [
    "Développeur Full Stack",
    "Développeur React Native",
    "Développeur Python",
    "Développeur FastAPI",
    "UI / UX Designer"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typing.textContent = words[0];
        return;
    }

    currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();

// ==========================================
// BOUTON RETOUR EN HAUT
// ==========================================

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.style.display = "block";

    } else {

        scrollTopBtn.style.display = "none";

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================================
// ANIMATION AU SCROLL (IntersectionObserver - compatible Android)
// ==========================================

const revealElements = document.querySelectorAll(
    ".service, .project, .skills-category, .about-image, .about-content"
);

if ("IntersectionObserver" in window) {
    // Méthode moderne — très fiable sur Android Chrome
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // arrêter de surveiller une fois visible
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach((el) => observer.observe(el));

} else {
    // Fallback pour anciens navigateurs
    function reveal() {
        revealElements.forEach((element) => {
            const windowHeight = window.innerHeight;
            const revealTop = element.getBoundingClientRect().top;
            if (revealTop < windowHeight - 80) {
                element.classList.add("show");
            }
        });
    }
    window.addEventListener("scroll", reveal);
    reveal();
}


// ==========================================
// LIENS ACTIFS DU MENU
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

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

// Fermer le menu mobile lors du clic sur un lien
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ==========================================
// SYSTÈME DE NOTIFICATIONS (TOASTS)
// ==========================================

function showToast(message, type = "success") {
    let container = document.querySelector(".toast-container");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const iconClass = type === "success" ? "fa-circle-check" : "fa-circle-xmark";
    toast.innerHTML = `
        <i class="fas ${iconClass}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Déclencher l'animation d'entrée
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    // Supprimer après 4 secondes
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

// ==========================================
// MESSAGE CONTACT (EmailJS & Simulation)
// ==========================================

const form = document.getElementById("contact-form");
const submitBtn = form.querySelector("button[type='submit']");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    submitBtn.textContent = "Envoi en cours...";
    submitBtn.disabled = true;

    const serviceID = "YOUR_SERVICE_ID";
    const templateID = "YOUR_TEMPLATE_ID";

    const formData = new FormData(this);
    const data = {
        name: formData.get("user_name"),
        email: formData.get("user_email"),
        subject: formData.get("subject"),
        message: formData.get("message")
    };

    // Vérifier si nous sommes en mode simulation (placeholders détectés)
    if (serviceID === "YOUR_SERVICE_ID" || templateID === "YOUR_TEMPLATE_ID") {
        console.warn("EmailJS : Placeholders détectés. Simulation de l'envoi du message...");
        console.log("Données reçues :", data);
        
        setTimeout(() => {
            showToast("Simulation : Votre message a été traité localement avec succès !");
            form.reset();
            submitBtn.textContent = "Envoyer";
            submitBtn.disabled = false;
        }, 1500);
        
        return;
    }

    // Mode réel si les identifiants sont renseignés
    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            showToast("Merci ! Votre message a été envoyé avec succès.");
            form.reset();
        }, (error) => {
            showToast("Une erreur est survenue lors de l'envoi. Veuillez réessayer.", "error");
            console.error("EmailJS Error:", error);
        })
        .finally(() => {
            submitBtn.textContent = "Envoyer";
            submitBtn.disabled = false;
        });

});