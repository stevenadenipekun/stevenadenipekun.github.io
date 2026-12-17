// Add your real social and streaming URLs below.
// Keep the key names as they are; paste each full URL between the quotes.
const links = {
  spotify: "https://open.spotify.com/artist/2ZvOHB7TWclgVmgP7GTcb4",
  audiomack: "",
  youtube: "",
  away: "",
  saucy: "",
  signs: "",
  instagram: "",
  tiktok: "",
  facebook: "",
  x: "",
  whatsapp: ""
};

document.querySelectorAll("[data-link]").forEach((anchor) => {
  const destination = links[anchor.dataset.link];
  if (destination) {
    anchor.href = destination;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  } else {
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add your " + anchor.dataset.link + " link in script.js to activate this button.");
    });
  }
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();
