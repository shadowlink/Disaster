// Funcionalidad del botón hero
const heroButton = document.querySelector(".hero .btn-primary");
if (heroButton) {
  heroButton.addEventListener("click", function () {
    const servicesSection = document.querySelector("#servicios");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Smooth scroll para los enlaces del navegador
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Manejo del formulario de contacto con validación
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validar campos
    const inputs = this.querySelectorAll("input, textarea");
    let isValid = true;
    inputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false;
      }
    });

    if (isValid) {
      alert(
        "✉️ Formulario enviado con éxito. Nos pondremos en contacto pronto."
      );
      this.reset();
    } else {
      alert("⚠️ Por favor, completa todos los campos.");
    }
  });
}

// Animación simple al hacer scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".service-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";
  card.style.transition = "opacity 0.6s, transform 0.6s";
  observer.observe(card);
});

// Mostrar hora de carga
const tiempoCarga = new Date().toLocaleTimeString();
console.log(`🌟 Disaster Demo - Cargado a las ${tiempoCarga}`);
console.log("Versión: 1.0.0 - Rama de desarrollo");
