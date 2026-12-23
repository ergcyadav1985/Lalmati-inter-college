// Add the official college email address below before publishing.
const COLLEGE_EMAIL = "shubhamsingh4948@gmail.com"; // Example: "office@your-school-domain.org" — replace with the verified address.

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!COLLEGE_EMAIL) {
    document.getElementById("formNote").textContent =
      "The enquiry form is ready, but the official college email has not been configured. Add it in script.js before publishing.";
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Admission enquiry – Lalmati Inter College");
  const body = encodeURIComponent(
    `Parent / Guardian: ${data.get("parentName")}\n` +
    `Student: ${data.get("studentName")}\n` +
    `Class: ${data.get("classApplying")}\n` +
    `Contact: ${data.get("phone")}\n` +
    `Message: ${data.get("message") || "—"}`
  );
  window.location.href = `mailto:${COLLEGE_EMAIL}?subject=${subject}&body=${body}`;
});
