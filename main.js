/* ============================================================
   main.js — Keilor Muñoz Portfolio
   ============================================================ */

/* ─── Scroll-triggered fade-in ─── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

document
  .querySelectorAll(".skill-cat, .project-card, .stat-card, .social-link")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

/* ─── Nav shadow on scroll ─── */
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    nav.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.4)";
  } else {
    nav.style.boxShadow = "none";
  }
});

/* ─── Contact form submit ─── */
const submitBtn = document.getElementById("submitBtn");

const SEND_SVG = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="2.5">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
  Enviar mensaje
`;

function handleSubmit() {
  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // Basic validation
  if (!name || !email || !subject || !message) {
    submitBtn.textContent = "⚠ Completa todos los campos";
    submitBtn.style.background  = "#E53E3E";
    submitBtn.style.borderColor = "#E53E3E";
    submitBtn.style.color       = "#FFF";

    setTimeout(resetBtn, 2500);
    return;
  }

  // Success state
  submitBtn.textContent        = "✓ Mensaje enviado";
  submitBtn.style.background   = "#48BB78";
  submitBtn.style.borderColor  = "#48BB78";
  submitBtn.style.color        = "#0B1120";

  // Clear fields
  document.getElementById("name").value    = "";
  document.getElementById("email").value   = "";
  document.getElementById("subject").value = "";
  document.getElementById("message").value = "";

  setTimeout(resetBtn, 3000);
}

function resetBtn() {
  submitBtn.innerHTML         = SEND_SVG;
  submitBtn.style.background  = "var(--accent)";
  submitBtn.style.borderColor = "var(--accent)";
  submitBtn.style.color       = "var(--bg-deep)";
}

// Attach click listener (no inline onclick needed in HTML)
if (submitBtn) {
  submitBtn.addEventListener("click", handleSubmit);
}
