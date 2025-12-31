// Menu mobile
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Fermer le menu quand on clique un lien
  navMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight du lien actif (sections)
const sectionIds = ["intro", "objectif", "pipeline", "sections", "ressources"];
const sectionEls = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const navLinks = Array.from(document.querySelectorAll(".nav__link"));

function setActiveLink(activeId) {
  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const isActive = href === `#${activeId}`;
    link.classList.toggle("active", isActive);
  });
}

if (sectionEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      // on prend l’entrée la plus visible
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible?.target?.id) setActiveLink(visible.target.id);
    },
    { root: null, threshold: [0.2, 0.35, 0.5] }
  );

  sectionEls.forEach((el) => observer.observe(el));
}
