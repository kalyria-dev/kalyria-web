"use strict";

const booking = document.querySelector("#kalyria-booking");

function trackWhatsApp(placement) {
  window.dataLayer?.push({ event: "whatsapp_click", placement });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='https://wa.me/593993377505']");
  if (link) trackWhatsApp(link.dataset.whatsapp ?? "enlace");
});

if (booking) {
  const nameInput = booking.elements.namedItem("name");
  nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));

  booking.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    if (name.length < 2) {
      nameInput.setCustomValidity("Escribe tu nombre para continuar.");
      nameInput.reportValidity();
      return;
    }

    const fields = new FormData(booking);
    const [year, month, day] = fields.get("date").split("-");
    const notes = fields.get("notes").trim();
    const message = [
      "Hola, KALYRIA. Soy " + name + " y me gustaría consultar por una cita.",
      "Servicio: " + fields.get("service") + ".",
      "Fecha preferida: " + day + "/" + month + "/" + year + ".",
      "Horario preferido: " + fields.get("time") + ".",
      notes,
    ].filter(Boolean).join("\n");

    const whatsapp = new URL(booking.dataset.whatsappUrl);
    whatsapp.searchParams.set("text", message);
    trackWhatsApp("formulario");
    window.location.assign(whatsapp);
  });
}
