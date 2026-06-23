const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const progress = document.querySelector("[data-scroll-progress]");
const revealItems = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll("[data-filter]");
const mediaItems = document.querySelectorAll("[data-media]");
const lightbox = document.querySelector("[data-lightbox]");

const closeMenu = () => {
  nav?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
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
  document.body.classList.toggle("is-nav-open", Boolean(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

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

document.querySelectorAll("[data-lightbox-src]").forEach((item) => {
  const openLightbox = () => {
    if (!lightbox) return;
    const image = lightbox.querySelector("img");
    image.src = item.dataset.lightboxSrc;
    image.alt = item.querySelector("img")?.alt || "Projektansicht";
    lightbox.showModal();
    document.body.classList.add("is-modal-open");
  };

  item.addEventListener("click", openLightbox);
  item.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openLightbox();
  });
});

lightbox?.addEventListener("close", () => document.body.classList.remove("is-modal-open"));
lightbox?.querySelector("button")?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("copy", (event) => event.preventDefault());
document.addEventListener("cut", (event) => event.preventDefault());
document.addEventListener("contextmenu", (event) => {
  if (!event.target.closest("a, button, summary")) event.preventDefault();
});
