const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Email hand-off: replace the placeholder address in index.html before publishing.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const recipient = "YOUR_EMAIL@example.com"; // Replace with your business email.
  const subject = encodeURIComponent("Website enquiry: " + form.get("interest"));
  const body = encodeURIComponent(
    "Name: " + form.get("name") + "\n" +
    "Email: " + form.get("email") + "\n" +
    "Interest: " + form.get("interest") + "\n\n" +
    "Message:\n" + form.get("message")
  );
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
