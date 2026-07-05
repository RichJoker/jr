const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const progress = document.querySelector("[data-scroll-progress]");
const revealItems = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll("[data-filter]");
const mediaItems = document.querySelectorAll("[data-media]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxItems = Array.from(document.querySelectorAll("[data-lightbox-src]"));

let activeLightboxIndex = -1;
let lastFocusedElement = null;

const closeMenu = () => {
  nav?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
  navToggle?.setAttribute("aria-label", "Menü öffnen");
  document.body.classList.remove("is-nav-open");
};

const updateScroll = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
  if (progress) progress.style.transform = `scaleX(${Math.min(1, ratio)})`;
};

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  navToggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
  document.body.classList.toggle("is-nav-open", Boolean(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const sections = document.querySelectorAll("[data-section]");
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55%" }
  );

  sections.forEach((section) => sectionObserver.observe(section));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    mediaItems.forEach((item) => {
      item.classList.toggle("is-hidden", selected !== "all" && item.dataset.media !== selected);
    });
  });
});

const visibleLightboxItems = () => lightboxItems.filter((item) => !item.classList.contains("is-hidden"));

const setLightboxImage = (item) => {
  if (!lightbox || !item) return;
  const image = lightbox.querySelector("img");
  const caption = lightbox.querySelector("[data-lightbox-caption]");
  const sourceImage = item.querySelector("img");
  const title = item.dataset.lightboxTitle || sourceImage?.alt || "Projektansicht";

  image.src = item.dataset.lightboxSrc;
  image.alt = sourceImage?.alt || title;
  if (caption) caption.textContent = title;
};

const openLightbox = (item) => {
  if (!lightbox || !item) return;
  const visibleItems = visibleLightboxItems();
  activeLightboxIndex = visibleItems.indexOf(item);
  lastFocusedElement = document.activeElement;
  setLightboxImage(item);
  lightbox.showModal();
  document.body.classList.add("is-modal-open");
  lightbox.querySelector(".lightbox-close")?.focus();
};

const moveLightbox = (direction) => {
  const visibleItems = visibleLightboxItems();
  if (!visibleItems.length || activeLightboxIndex < 0) return;
  activeLightboxIndex = (activeLightboxIndex + direction + visibleItems.length) % visibleItems.length;
  setLightboxImage(visibleItems[activeLightboxIndex]);
};

lightboxItems.forEach((item) => {
  item.addEventListener("click", () => openLightbox(item));
});

lightbox?.addEventListener("close", () => {
  document.body.classList.remove("is-modal-open");
  lightbox.querySelector("img").removeAttribute("src");
  lastFocusedElement?.focus?.();
});

lightbox?.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
lightbox?.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => moveLightbox(-1));
lightbox?.querySelector("[data-lightbox-next]")?.addEventListener("click", () => moveLightbox(1));

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox?.open) return;
  if (event.key === "Escape") {
    lightbox.close();
    return;
  }
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});
