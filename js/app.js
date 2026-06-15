const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Número fijo del psicólogo
// CAMBIA ESTE NÚMERO POR EL REAL
// Formato Chile: 569XXXXXXXX
const numeroPsicologo = "56932322246";

// Menú responsive
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

// Formulario que envía mensaje al WhatsApp fijo del psicólogo
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !telefono || !mensaje) {
      formMessage.textContent = "Completa nombre, teléfono y mensaje.";
      formMessage.style.color = "#9f2a2a";
      return;
    }

    const textoWhatsApp = `Hola, quiero agendar una hora psicológica.

Nombre: ${nombre}
Teléfono de contacto: ${telefono}
Mensaje: ${mensaje}`;

    const urlWhatsApp = `https://wa.me/${numeroPsicologo}?text=${encodeURIComponent(textoWhatsApp)}`;

    formMessage.textContent = "Abriendo WhatsApp para enviar la solicitud...";
    formMessage.style.color = "#526f61";

    window.open(urlWhatsApp, "_blank");

    contactForm.reset();
  });
}