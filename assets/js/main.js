const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const progress = document.querySelector("[data-scroll-progress]");
const revealItems = document.querySelectorAll(".reveal");
const galleryAccordion = document.querySelector("[data-gallery-accordion]");
const lightbox = document.querySelector("[data-lightbox]");

let activeLightboxIndex = -1;
let lastFocusedElement = null;

/* -------------------------------------------------------------------------- */
/*  Galerie: Kategorien & Bilder (zentral gepflegt)                           */
/* -------------------------------------------------------------------------- */

const GALLERY = {
  /**
   * Bilddefinitionen. Neue Projekte einfach hier ergänzen –
   * Kategorie über "category" zuordnen, Bild erscheint automatisch.
   * "file" ist der Dateiname ohne "-thumb.webp" bzw. ".webp".
   */
  images: [
    // ── Gartenbau ────────────────────────────────────────────────────────────
    {
      file: "project-17-gartenweg-schatten",
      category: "gartenbau",
      title: "Garten Neugestaltung",
      alt: "Neu angelegter Gartenweg unter einem Baum mit Schattenwurf",
      width: 900,
      height: 675,
    },
    {
      file: "project-18-gartenweg-bepflanzung",
      category: "gartenbau",
      title: "Gartenweg mit Bepflanzung",
      alt: "Gartenweg zwischen Mulchflächen und frischer Bepflanzung",
      width: 900,
      height: 675,
    },
    {
      file: "project-13-hochbeet-teich",
      category: "gartenbau",
      title: "Hochbeet und Gartenweg am Teich",
      alt: "Gartenweg zwischen Hochbeet und Teichterrasse",
      width: 900,
      height: 675,
    },
    {
      file: "project-19-mulchweg-mauer",
      category: "gartenbau",
      title: "Mulchfläche entlang einer Mauer",
      alt: "Mulchfläche und Gartenweg entlang einer Gartenmauer",
      width: 900,
      height: 675,
    },
    {
      file: "project-21-gartenweg-hochbeet",
      category: "gartenbau",
      title: "Gartenweg und Hochbeet nach Fertigstellung",
      alt: "Fertiger Gartenweg mit Hochbeet, Mulch und Bepflanzung",
      width: 900,
      height: 675,
    },

    // ── Erdarbeiten ──────────────────────────────────────────────────────────
    {
      file: "project-01-baustelleneinrichtung",
      category: "erdarbeiten",
      title: "Baustelleneinrichtung",
      alt: "Beschrifteter JR-Bauwagen als Baustelleneinrichtung an einer Straße",
      width: 1600,
      height: 1200,
      eager: true,
    },
    {
      file: "project-01-mini-bagger-wiese",
      category: "erdarbeiten",
      title: "Mini-Bagger im Wiesengrundstück",
      alt: "Mini-Bagger auf einer Wiese für Grundstücksarbeiten",
      width: 675,
      height: 900,
    },
    {
      file: "project-02-bagger-transport",
      category: "erdarbeiten",
      title: "Maschinentransport vor Ort",
      alt: "Bagger vor Anhänger und Fahrzeug am Einsatzort",
      width: 655,
      height: 900,
    },
    {
      file: "project-04-baggerschuerfe",
      category: "erdarbeiten",
      title: "Baggerschürfe",
      alt: "Mini-Bagger bei Baggerschürfen am Straßenrand",
      width: 1600,
      height: 1200,
    },
    {
      file: "project-07-verkehrssicherung",
      category: "erdarbeiten",
      title: "Abgesicherter Arbeitsbereich",
      alt: "Kleiner Bagger neben gesichertem Arbeitsbereich an einer Straße",
      width: 900,
      height: 675,
    },
    {
      file: "project-20-zufahrt-vorbereitung",
      category: "erdarbeiten",
      title: "Zufahrt in Vorbereitung",
      alt: "Bagger bereitet eine Zufahrt auf einem ländlichen Grundstück vor",
      width: 900,
      height: 675,
    },
    {
      file: "project-23-bagger-wiese",
      category: "erdarbeiten",
      title: "Baggerarbeiten in hoher Wiese",
      alt: "Bagger in hoher Wiese am Rand eines Grundstücks",
      width: 675,
      height: 900,
    },

    // ── Pflasterarbeiten ─────────────────────────────────────────────────────
    {
      file: "project-15-pflasterflaeche-eingang",
      category: "pflaster",
      title: "Gepflasterte Fläche am Hauseingang",
      alt: "Große gepflasterte Fläche vor einem Hauseingang",
      width: 900,
      height: 675,
    },
    {
      file: "project-22-treppe-hang",
      category: "pflaster",
      title: "Treppe im Hang mit Natursteinen",
      alt: "Treppe im Hangbereich mit Natursteinen und Mulch",
      width: 675,
      height: 900,
    },
    {
      file: "project-11-weg-und-mauer",
      category: "pflaster",
      title: "Wegführung mit Stützmauer",
      alt: "Pflasterweg am Haus mit kleiner Stützmauer und Schotterfläche",
      width: 900,
      height: 675,
    },

    // ── Außenanlagen ─────────────────────────────────────────────────────────
    {
      file: "project-08-zaunbau-strasse",
      category: "aussenanlagen",
      title: "Zaunbau",
      alt: "Zaunanlage entlang einer Straße vor Wohnhäusern",
      width: 1600,
      height: 1200,
    },
    {
      file: "project-09-zaunbau-tor",
      category: "aussenanlagen",
      title: "Zaunbau mit Tor",
      alt: "Zaunanlage mit Tor und Einfahrt an einer Straßenecke",
      width: 1600,
      height: 1200,
    },
    {
      file: "project-08-schotterbeet-gewerbe",
      category: "aussenanlagen",
      title: "Beet Neugestaltung",
      alt: "Schotterbeet mit jungen Pflanzen vor einem Zaun auf Gewerbefläche",
      width: 900,
      height: 675,
    },
    {
      file: "project-04-holzzaun-ecke",
      category: "aussenanlagen",
      title: "Sichtschutz mit sauberer Ecke",
      alt: "Holzzaun mit schwarzer Unterkonstruktion an einer Grundstücksecke",
      width: 675,
      height: 900,
    },
    {
      file: "project-09-schotterflaeche-haus",
      category: "aussenanlagen",
      title: "Neugestaltung der Außenanlage",
      alt: "Fertige Schotterfläche entlang einer Hauswand",
      width: 900,
      height: 675,
    },
    {
      file: "project-10-eingang-schotter",
      category: "aussenanlagen",
      title: "Eingangsbereich mit Schotter und Mauer",
      alt: "Hauseingang mit Schotterfläche, Mauer und Pflasterweg",
      width: 900,
      height: 675,
    },
    {
      file: "project-12-schotteranlage-front",
      category: "aussenanlagen",
      title: "Schotteranlage an der Hausfront",
      alt: "Großzügige Schotteranlage vor einem Wohnhaus",
      width: 900,
      height: 675,
    },
    {
      file: "project-14-schotterkante",
      category: "aussenanlagen",
      title: "Saubere Kanten an Schotterfläche",
      alt: "Schotterfläche mit sauberer Kante und Pflasterabschluss",
      width: 900,
      height: 675,
    },
    {
      file: "project-16-schotterbeet-toranlage",
      category: "aussenanlagen",
      title: "Schotterbeet an Toranlage",
      alt: "Schotterbeet mit Gräsern und Stauden neben einer Toranlage",
      width: 900,
      height: 675,
    },

    // ── Pflege ───────────────────────────────────────────────────────────────
    {
      file: "project-10-rueckschnittarbeiten-hubsteiger",
      category: "pflege",
      title: "Rückschnittarbeiten",
      alt: "Rückschnittarbeiten mit Hubsteiger an einer hohen Hecke",
      width: 1600,
      height: 1200,
    },
    {
      file: "project-11-rueckschnittarbeiten-strasse",
      category: "pflege",
      title: "Rückschnittarbeiten an der Straße",
      alt: "Rückschnittarbeiten mit Arbeitsfahrzeugen und Absicherung an der Straße",
      width: 1600,
      height: 1200,
    },
  ],

  categories: [
    {
      id: "gartenbau",
      icon: "🌿",
      label: "Gartenbau",
      description: "Hochbeete, Bepflanzung, Wege und Gärten",
    },
    {
      id: "erdarbeiten",
      icon: "🚜",
      label: "Erdarbeiten",
      description: "Mini-Bagger, Ausschachtungen und Bodenarbeiten",
    },
    {
      id: "pflaster",
      icon: "🪨",
      label: "Pflasterarbeiten",
      description: "Einfahrten, Terrassen, Wege und Pflasterflächen",
    },
    {
      id: "aussenanlagen",
      icon: "🏡",
      label: "Außenanlagen",
      description: "Komplettanlagen, Zäune, Mauern und Grundstücksgestaltung",
    },
    {
      id: "pflege",
      icon: "🧹",
      label: "Pflege",
      description: "Heckenschnitt, Baumpflege und Saisonarbeiten",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Galerie: Rendering & Accordion                                             */
/* -------------------------------------------------------------------------- */

const GALLERY_PATH = "assets/images/gallery";

const mediaItemTemplate = (image) => {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "media-item";
  item.dataset.lightboxSrc = `${GALLERY_PATH}/${image.file}.webp`;
  item.dataset.lightboxTitle = image.title;
  item.setAttribute("aria-label", `${image.title} in Großansicht öffnen`);

  const img = document.createElement("img");
  img.src = `${GALLERY_PATH}/${image.file}-thumb.webp`;
  img.alt = image.alt;
  img.decoding = "async";
  img.loading = image.eager ? "eager" : "lazy";
  img.width = image.width;
  img.height = image.height;
  item.appendChild(img);

  const caption = document.createElement("span");
  caption.className = "media-caption";
  caption.innerHTML = `<small>${escapeHtml(image.categoryLabel)}</small><strong>${escapeHtml(
    image.title
  )}</strong>`;
  item.appendChild(caption);

  return item;
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "\u0026amp;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;")
    .replace(/"/g, "\u0026quot;")
    .replace(/'/g, "\u0026#39;");

const buildGallery = () => {
  if (!galleryAccordion) return;

  const byCategory = (categoryId) => GALLERY.images.filter((img) => img.category === categoryId);
  const categoryLabel = (categoryId) =>
    GALLERY.categories.find((cat) => cat.id === categoryId)?.label ?? categoryId;

  GALLERY.categories.forEach((category) => {
    const images = byCategory(category.id);
    if (!images.length) return;

    const panel = document.createElement("section");
    panel.className = "gallery-panel";

    const heading = document.createElement("button");
    heading.type = "button";
    heading.className = "gallery-panel__header";
    heading.setAttribute("aria-expanded", "false");
    heading.setAttribute("aria-controls", `gallery-panel-${category.id}`);
    heading.id = `gallery-panel-button-${category.id}`;
    heading.innerHTML = `
      <span class="gallery-panel__icon" aria-hidden="true">${category.icon}</span>
      <span class="gallery-panel__title">
        <strong>${escapeHtml(category.label)}</strong>
        <small>${escapeHtml(category.description)}</small>
      </span>
      <span class="gallery-panel__meta">
        <span class="gallery-panel__count">${images.length} ${
      images.length === 1 ? "Bild" : "Bilder"
    }</span>
        <i class="gallery-panel__arrow" aria-hidden="true">▼</i>
      </span>
    `;

    const content = document.createElement("div");
    content.className = "gallery-panel__content";
    content.id = `gallery-panel-${category.id}`;
    content.setAttribute("role", "region");
    content.setAttribute("aria-labelledby", `gallery-panel-button-${category.id}`);

    const grid = document.createElement("div");
    grid.className = "media-grid";

    images.forEach((image) => {
      grid.appendChild(mediaItemTemplate({ ...image, categoryLabel: categoryLabel(image.category) }));
    });

    content.appendChild(grid);
    panel.appendChild(heading);
    panel.appendChild(content);
    galleryAccordion.appendChild(panel);
  });
};

const accordionState = {
  openPanel: null,
  animationTimer: null,
};

const closePanel = (panel) => {
  const header = panel.querySelector(".gallery-panel__header");
  const content = panel.querySelector(".gallery-panel__content");
  if (!content || content.classList.contains("is-closing")) return;

  content.classList.add("is-closing");
  header.setAttribute("aria-expanded", "false");

  const finishClose = () => {
    content.classList.remove("is-open", "is-closing");
    content.style.maxHeight = "";
    panel.classList.remove("is-open");
  };

  clearTimeout(accordionState.animationTimer);
  accordionState.animationTimer = setTimeout(finishClose, 300);
};

const openPanel = (panel) => {
  const header = panel.querySelector(".gallery-panel__header");
  const content = panel.querySelector(".gallery-panel__content");
  if (!content) return;

  // Vorher geöffnetes Panel schließen (nur eine Kategorie gleichzeitig offen)
  if (accordionState.openPanel && accordionState.openPanel !== panel) {
    closePanel(accordionState.openPanel);
  }

  clearTimeout(accordionState.animationTimer);
  content.classList.remove("is-closing");
  content.classList.add("is-open");
  header.setAttribute("aria-expanded", "true");
  panel.classList.add("is-open");
  content.style.maxHeight = `${content.scrollHeight}px`;

  accordionState.openPanel = panel;
};

const handleAccordionClick = (event) => {
  const header = event.target.closest(".gallery-panel__header");
  if (!header) return;

  const panel = header.closest(".gallery-panel");
  const content = panel.querySelector(".gallery-panel__content");
  const isOpen = content.classList.contains("is-open");

  if (isOpen) {
    closePanel(panel);
    accordionState.openPanel = null;
  } else {
    openPanel(panel);
  }
};

const initGallery = () => {
  buildGallery();
  if (!galleryAccordion) return;
  galleryAccordion.addEventListener("click", handleAccordionClick);

  // Nach dem Rendering die Lightbox an die dynamisch erzeugten Bilder koppeln
  initLightbox();
};

/* -------------------------------------------------------------------------- */
/*  Navigation, Scroll & Reveal                                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*  Lightbox                                                                   */
/* -------------------------------------------------------------------------- */

let lightboxItems = [];

const collectLightboxItems = () => {
  lightboxItems = Array.from(document.querySelectorAll("[data-lightbox-src]"));
};

const visibleLightboxItems = () => lightboxItems.filter((item) => !item.closest(".gallery-panel__content.is-closing"));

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

const initLightbox = () => {
  if (!lightbox) return;
  collectLightboxItems();

  // Event-Delegation: auch zukünftig dynamisch erzeugte Bilder abdecken
  document.addEventListener("click", (event) => {
    const item = event.target.closest("[data-lightbox-src]");
    if (item) openLightbox(item);
  });

  lightbox.addEventListener("close", () => {
    document.body.classList.remove("is-modal-open");
    lightbox.querySelector("img").removeAttribute("src");
    lastFocusedElement?.focus?.();
  });

  lightbox.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
  lightbox.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => moveLightbox(-1));
  lightbox.querySelector("[data-lightbox-next]")?.addEventListener("click", () => moveLightbox(1));

  lightbox.addEventListener("click", (event) => {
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
};

/* -------------------------------------------------------------------------- */
/*  Start                                                                      */
/* -------------------------------------------------------------------------- */

initGallery();