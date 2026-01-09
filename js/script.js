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

// Manejo del formulario de contacto
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const mensajes = [
      "¡Mensaje recibido! 🚀",
      "¡Gracias por escribirnos! 💡",
      "¡Te contactaremos pronto! ⚡",
      "¡Excelente! Tu mensaje fue enviado 🎯",
    ];
    const mensajeAleatorio =
      mensajes[Math.floor(Math.random() * mensajes.length)];
    alert(mensajeAleatorio + " (Esta es solo una demo)");
    this.reset();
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

console.log("Demo de Disaster cargada correctamente ✓");
