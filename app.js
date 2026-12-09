const WHATSAPP_NUMBER = "19148441626";
let currentLanguage = "es";

const languageButton = document.getElementById("languageButton");
const languageElements = document.querySelectorAll("[data-es][data-en]");
const quoteForm = document.getElementById("quoteForm");
const formStatus = document.getElementById("formStatus");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  languageElements.forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.textContent = value;
  });

  const placeholders = {
    es: ["Tu nombre", "Tu teléfono", "Tu correo", "Dirección del trabajo", "Cuéntanos un poco sobre el trabajo..."],
    en: ["Your name", "Your phone", "Your email", "Project address", "Tell us a little about the work..."]
  };
  const fields = quoteForm.querySelectorAll('input:not([type="file"]), textarea');
  fields.forEach((field, index) => {
    if (placeholders[language][index]) field.placeholder = placeholders[language][index];
  });

  const select = quoteForm.querySelector('select[name="service"]');
  select.options[0].textContent = language === "es" ? "Selecciona un servicio" : "Select a service";
  languageButton.textContent = language === "es" ? "English" : "Español";
  if (formStatus) formStatus.textContent = "";
}

languageButton.addEventListener("click", () => {
  setLanguage(currentLanguage === "es" ? "en" : "es");
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const isEnglish = currentLanguage === "en";
  const labels = isEnglish
    ? { title: "GMD LANDSCAPING - ESTIMATE REQUEST", name: "Name", phone: "Phone", email: "Email", address: "Project address", service: "Service", details: "Work details", photos: "Photos" }
    : { title: "GMD LANDSCAPING - SOLICITUD DE ESTIMADO", name: "Nombre", phone: "Teléfono", email: "Correo", address: "Dirección del proyecto", service: "Servicio", details: "Descripción del trabajo", photos: "Fotografías" };

  const lines = [
    labels.title,
    `${labels.name}: ${data.get("name")}`,
    `${labels.phone}: ${data.get("phone")}`,
    `${labels.email}: ${data.get("email") || (isEnglish ? "Not provided" : "No indicado")}`,
    `${labels.address}: ${data.get("address")}`,
    `${labels.service}: ${data.get("service")}`,
    `${labels.details}: ${data.get("details") || (isEnglish ? "Not provided" : "No indicada")}`,
    `${labels.photos}: ${data.getAll("photos").filter(file => file && file.name).length ? (isEnglish ? "I will attach photos in WhatsApp" : "Adjuntaré las fotos en WhatsApp") : (isEnglish ? "None selected" : "No seleccionadas")}`
  ];

  const message = encodeURIComponent(lines.join("\n"));
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  const statusMessage = isEnglish
    ? "WhatsApp is opening with your request. Please press Send there. Attach your photos directly in the chat if needed."
    : "WhatsApp se abrirá con tu solicitud. Presiona Enviar allí. Si necesitas adjuntar fotos, hazlo directamente en el chat.";
  formStatus.textContent = statusMessage;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("es");
