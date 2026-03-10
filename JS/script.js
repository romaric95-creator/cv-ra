// MENU MOBILE
const toggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggle) {
    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// SCROLL DOUX
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// FORMULAIRE
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message envoyé avec succès !");
});