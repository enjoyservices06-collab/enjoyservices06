const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#quote-button").addEventListener("click", () => {
  const departure = document.querySelector("#departure").value.trim();
  const destination = document.querySelector("#destination").value.trim();
  const date = document.querySelector("#ride-date").value;
  const message = [
    "Bonjour ENJOYSERVICES06,",
    "Je souhaite demander un devis.",
    departure ? `Départ : ${departure}` : "",
    destination ? `Destination : ${destination}` : "",
    date ? `Date : ${date}` : ""
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/33670988746?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Bonjour ENJOYSERVICES06,",
    "Je souhaite être rappelé.",
    `Nom : ${form.get("name")}`,
    `Téléphone : ${form.get("phone")}`,
    form.get("trip") ? `Trajet : ${form.get("trip")}` : ""
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/33670988746?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
