const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const name = document.getElementById("fullName").value.trim();
  const track = document.getElementById("track").value;

  message.textContent = `You're registered, ${name}! Your selected track is ${track}. We look forward to seeing you at Tech Connect 2026.`;
  message.classList.add("show");
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

form.addEventListener("reset", () => {
  message.textContent = "";
  message.classList.remove("show");
});
