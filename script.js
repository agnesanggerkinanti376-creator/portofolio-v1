/* ==========================================================
   Portofolio Agnes Angger Kinanti - interaksi halaman
   Setiap fitur dibuat sebagai fungsi terpisah agar mudah dipakai ulang.
   ========================================================== */

/** Menu navigasi untuk tampilan mobile. */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const setOpen = (isOpen) => {
    nav.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

/** Cahaya halus yang mengikuti kursor (hanya untuk perangkat dengan mouse). */
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow) return;

  const hasMouse = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!hasMouse || reduceMotion) {
    glow.remove();
    return;
  }

  window.addEventListener("mousemove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

/** Memunculkan elemen secara perlahan saat masuk ke layar. */
function initRevealOnScroll() {
  const selector = ".about-layout, .about-extra, .skill-card, .project, .experience-item, .contact-main";
  const items = document.querySelectorAll(selector);

  // Tanpa dukungan IntersectionObserver, biarkan konten tampil biasa.
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}

/** Tombol untuk mengacak urutan kartu meme. */
function initMemeShuffle() {
  const button = document.getElementById("memeShuffle");
  const grid = document.getElementById("memeGrid");
  if (!button || !grid) return;

  button.addEventListener("click", () => {
    const cards = Array.from(grid.children);
    // Algoritma Fisher-Yates agar acakannya merata.
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    cards.forEach((card) => grid.appendChild(card));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initCursorGlow();
  initRevealOnScroll();
  initMemeShuffle();
});
