/**
 * Personal Digital CV — Logika Render & Interaktivitas
 * Seluruh teks & data konten diambil dari `data.js` (`window.CV_DATA`).
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const data = window.CV_DATA || {};

  // Render seluruh konten dari data.js sebelum inisialisasi event & animasi
  renderCVContent(data);

  // Inisialisasi ikon Lucide
  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };
  refreshIcons();

  // Tahun dinamis di footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initThemeToggle(data.meta?.defaultTheme);
  initNavigation();
  initTypingEffect(prefersReducedMotion);
  initTelecomCanvas(prefersReducedMotion);
  initSplashScreen(data, prefersReducedMotion, () => {
    initScrollReveal();
  });
  initSkillFilters();
  initInteractiveTimeline();
  initExperienceCarousels();
  initPhotoModal();
  initCopyEmail(refreshIcons);
  initDownloadCV(data);
  initBackToTop();
});

/* ==========================================================================
   0. Helper DOM & Render Konten dari data.js
   ========================================================================== */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function createIcon(name, className) {
  const icon = document.createElement("i");
  icon.setAttribute("data-lucide", name || "circle");
  icon.setAttribute("aria-hidden", "true");
  if (className) icon.className = className;
  return icon;
}

function renderSectionHeader(containerId, sectionData) {
  const container = document.getElementById(containerId);
  if (!container || !sectionData) return;

  container.replaceChildren();

  const eyebrow = el("span", "section-eyebrow");
  eyebrow.appendChild(createIcon(sectionData.eyebrowIcon || "sparkles"));
  eyebrow.appendChild(el("span", "", sectionData.eyebrow || ""));

  const title = el("h2", "section-title");
  title.appendChild(document.createTextNode(sectionData.titlePrefix || ""));
  if (sectionData.titlePrefix && !sectionData.titlePrefix.endsWith(" ")) {
    // Tambahkan spasi hanya jika bukan kata yang disambung (misal Edu + cation)
    const joinedWords = ["Edu", "Expe", "Certifi"];
    if (!joinedWords.includes(sectionData.titlePrefix)) {
      title.appendChild(document.createTextNode(" "));
    }
  }
  const highlight = el("span", "gradient-text", sectionData.titleHighlight || "");
  title.appendChild(highlight);

  const subtitle = el("p", "section-subtitle", sectionData.subtitle || "");

  container.append(eyebrow, title, subtitle);
}

function renderCVContent(data) {
  // Meta & Page Title
  if (data.meta) {
    if (data.meta.pageTitle) document.title = data.meta.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && data.meta.description) {
      descMeta.setAttribute("content", data.meta.description);
    }
    const authorMeta = document.querySelector('meta[name="author"]');
    if (authorMeta && data.meta.author) {
      authorMeta.setAttribute("content", data.meta.author);
    }
  }

  renderNavbar(data.navbar);
  renderHero(data.hero);
  renderAbout(data.about);
  renderEducation(data.education);
  renderSkills(data.skills);
  renderExperience(data.experience);
  renderProjects(data.projects);
  renderCertificates(data.certificates);
  renderContact(data.contact);
  renderFooter(data.footer);
}

function renderNavbar(navbar) {
  if (!navbar) return;

  const brand = document.getElementById("nav-brand");
  if (brand) {
    brand.replaceChildren();
    brand.setAttribute("aria-label", `Beranda ${navbar.brandName || ""}`);

    const brandIcon = el("span", "brand-icon");
    brandIcon.setAttribute("aria-hidden", "true");
    brandIcon.appendChild(createIcon(navbar.brandIcon || "radio"));

    const brandText = el("span", "brand-text");
    brandText.appendChild(document.createTextNode(navbar.brandName || ""));
    if (navbar.brandDot) {
      brandText.appendChild(el("span", "brand-dot", navbar.brandDot));
    }
    brand.append(brandIcon, brandText);
  }

  const navLinks = document.getElementById("nav-links");
  const mobileNav = document.getElementById("mobile-nav");
  if (navLinks && Array.isArray(navbar.links)) {
    navLinks.replaceChildren();
    navbar.links.forEach((item) => {
      const a = el("a", "nav-link", item.label);
      a.setAttribute("href", item.href || "#");
      navLinks.appendChild(a);
    });
  }

  if (mobileNav && Array.isArray(navbar.links)) {
    mobileNav.replaceChildren();
    navbar.links.forEach((item) => {
      const a = el("a", "mobile-nav-link", item.mobileLabel || item.label);
      a.setAttribute("href", item.href || "#");
      mobileNav.appendChild(a);
    });
  }
}

function renderHero(hero) {
  if (!hero) return;

  const content = document.getElementById("hero-content");
  if (content) {
    content.replaceChildren();

    const badge = el("div", "hero-badge");
    const pulseDot = el("span", "pulse-dot");
    pulseDot.setAttribute("aria-hidden", "true");
    badge.append(pulseDot, createIcon(hero.badgeIcon || "antenna"), el("span", "", hero.badgeText || ""));

    const title = el("h1", "hero-title");
    title.appendChild(document.createTextNode(`${hero.greetingPrefix || "Halo, Saya"} `));
    title.appendChild(el("span", "gradient-text", hero.fullName || ""));

    const tagline = el("p", "hero-tagline");
    const prefix = el("span", "tagline-prefix", ">_");
    prefix.setAttribute("aria-hidden", "true");

    const typingTexts = Array.isArray(hero.typingTexts) ? hero.typingTexts : [];
    const typingSpan = el("span", "typing-text", typingTexts[0] || "");
    typingSpan.id = "typing-text";
    typingSpan.setAttribute("data-typing-texts", typingTexts.join("|"));

    const cursor = el("span", "typing-cursor");
    cursor.setAttribute("aria-hidden", "true");
    tagline.append(prefix, typingSpan, cursor);

    const desc = el("p", "hero-description", hero.description || "");

    const ctaWrap = el("div", "hero-cta");
    if (hero.ctas) {
      const contactBtn = el("a", "btn btn-primary");
      contactBtn.setAttribute("href", hero.ctas.contactHref || "#contact");
      contactBtn.append(createIcon("send"), el("span", "", hero.ctas.contactLabel || "Hubungi Saya"));

      const cvBtn = el("button", "btn btn-cv js-download-cv");
      cvBtn.type = "button";
      cvBtn.append(createIcon("download"), el("span", "", hero.ctas.cvLabel || "Download CV"));

      const projBtn = el("a", "btn btn-secondary");
      projBtn.setAttribute("href", hero.ctas.projectsHref || "#projects");
      projBtn.append(createIcon("layers"), el("span", "", hero.ctas.projectsLabel || "Lihat Proyek"));

      ctaWrap.append(contactBtn, cvBtn, projBtn);
    }

    const highlightsList = el("ul", "hero-highlights");
    highlightsList.setAttribute("aria-label", "Fokus utama");
    (hero.highlights || []).forEach((hl) => {
      const li = el("li", "highlight-chip");
      li.append(createIcon(hl.icon || "sparkles"), el("span", "", hl.text || ""));
      highlightsList.appendChild(li);
    });

    content.append(badge, title, tagline, desc, ctaWrap, highlightsList);
  }

  const visual = document.getElementById("hero-visual");
  if (visual) {
    visual.replaceChildren();

    const rings = el("div", "signal-rings");
    rings.setAttribute("aria-hidden", "true");
    rings.append(
      el("span", "signal-ring ring-1"),
      el("span", "signal-ring ring-2"),
      el("span", "signal-ring ring-3")
    );

    const frame = el("div", "portrait-frame");
    if (hero.portrait) {
      const img = el("img", "portrait-img");
      img.src = hero.portrait.src || "assets/foto.jpg";
      img.alt = hero.portrait.alt || "Foto profil";
      img.width = 380;
      img.height = 440;
      img.loading = "eager";
      frame.appendChild(img);
    }

    visual.append(rings, frame);

    (hero.floatingCards || []).forEach((card) => {
      const posClass = card.position === "bottom" ? "floating-card-bottom" : "floating-card-top";
      const cardEl = el("div", `floating-card ${posClass} glass-card`);
      cardEl.setAttribute("aria-hidden", "true");

      const iconWrap = el("span", `floating-icon icon-${card.iconColor || "teal"}`);
      iconWrap.appendChild(createIcon(card.icon || "sparkles"));

      const textWrap = document.createElement("div");
      textWrap.append(
        el("span", "floating-label", card.label || ""),
        el("strong", "floating-value", card.value || "")
      );

      cardEl.append(iconWrap, textWrap);
      visual.appendChild(cardEl);
    });
  }
}

function renderAbout(about) {
  if (!about) return;
  renderSectionHeader("about-header", about);

  const container = document.getElementById("about-content");
  if (!container) return;
  container.replaceChildren();

  if (about.intro) {
    const introCard = el("div", "about-intro glass-card reveal");
    const introIcon = el("div", "about-intro-icon");
    introIcon.setAttribute("aria-hidden", "true");
    introIcon.appendChild(createIcon(about.intro.icon || "satellite-dish"));
    const introText = el("p", "", about.intro.text || "");
    introCard.append(introIcon, introText);
    container.appendChild(introCard);
  }

  const grid = el("div", "about-grid");
  (about.cards || []).forEach((item, idx) => {
    const card = el("article", "glass-card about-card reveal");
    card.style.setProperty("--reveal-delay", `${idx * 110}ms`);
    const iconBox = el("div", `card-icon icon-${item.iconColor || "purple"}`);
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(createIcon(item.icon || "compass"));

    const h3 = el("h3", "", item.title || "");
    const p = el("p", "", item.description || "");
    card.append(iconBox, h3, p);
    grid.appendChild(card);
  });

  container.appendChild(grid);
}

function renderEducation(education) {
  if (!education) return;
  renderSectionHeader("education-header", education);

  const timeline = document.getElementById("education-timeline");
  if (!timeline) return;
  timeline.replaceChildren();

  (education.items || []).forEach((item, idx) => {
    const isOpen = Boolean(item.isOpen);
    const dirClass = idx % 2 === 0 ? "reveal-left" : "reveal-right";
    const article = el("article", `timeline-item${isOpen ? " is-open" : ""} reveal ${dirClass}`);
    article.style.setProperty("--reveal-delay", `${idx * 120}ms`);

    const nodeColorClass = item.nodeColor && item.nodeColor !== "purple" ? ` node-${item.nodeColor}` : "";
    const nodeBtn = el("button", `timeline-node${nodeColorClass}`);
    nodeBtn.type = "button";
    nodeBtn.setAttribute("aria-expanded", String(isOpen));
    nodeBtn.setAttribute("aria-label", `Tampilkan detail pendidikan ${item.title || ""}`);
    nodeBtn.appendChild(createIcon(item.icon || "graduation-cap"));

    const card = el("div", "timeline-card glass-card");
    const header = el("div", "timeline-header");

    const info = document.createElement("div");
    const period = el("span", "timeline-period");
    period.append(createIcon("calendar"), document.createTextNode(` ${item.period || ""}`));
    const h3 = el("h3", "", item.title || "");
    const place = el("p", "timeline-place", item.place || "");
    info.append(period, h3, place);

    const toggleBtn = el("button", "timeline-toggle");
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.append(el("span", "", "Detail"), createIcon("chevron-down"));

    header.append(info, toggleBtn);

    const body = el("div", "timeline-body");
    body.appendChild(el("p", "", item.description || ""));

    if (Array.isArray(item.highlights) && item.highlights.length > 0) {
      const ul = el("ul", "timeline-meta-list");
      item.highlights.forEach((hl) => {
        const li = document.createElement("li");
        li.append(createIcon("check-circle-2"), document.createTextNode(` ${hl}`));
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }

    card.append(header, body);
    article.append(nodeBtn, card);
    timeline.appendChild(article);
  });
}

function renderSkills(skills) {
  if (!skills) return;
  renderSectionHeader("skills-header", skills);

  const container = document.getElementById("skills-content");
  if (!container) return;
  container.replaceChildren();

  // Daftar Kartu Skills (tanpa pembedaan Teknis/Nonteknis, tanpa persentase & bar)
  const skillItems = skills.items || skills.bars || [];
  const barsGrid = el("div", "skills-bars-grid");
  skillItems.forEach((item, idx) => {
    const card = el("article", "glass-card skill-card reveal");
    card.style.setProperty("--reveal-delay", `${idx * 85}ms`);

    const head = el("div", "skill-card-head");
    const titleWrap = el("div", "skill-title-wrap");

    const iconBox = el("span", `skill-icon icon-${item.iconColor || "purple"}`);
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(createIcon(item.icon || "cpu"));

    const h3 = el("h3", "", item.title || "");
    titleWrap.append(iconBox, h3);

    head.appendChild(titleWrap);

    const note = el("p", "skill-note", item.note || "");
    card.append(head, note);
    barsGrid.appendChild(card);
  });

  // Chips
  const chipsCard = el("div", "skills-chips-wrap glass-card reveal reveal-scale");
  const chipsTitle = el("h3", "chips-title");
  chipsTitle.append(
    createIcon(skills.chipsIcon || "wrench"),
    el("span", "", skills.chipsTitle || "Tools & Kompetensi Lainnya")
  );

  const chipsList = el("div", "skill-chips");
  (skills.chips || []).forEach((chip) => {
    const span = el("span", "skill-chip");
    span.append(createIcon(chip.icon || "check"), document.createTextNode(chip.label || ""));
    chipsList.appendChild(span);
  });

  chipsCard.append(chipsTitle, chipsList);
  container.append(barsGrid, chipsCard);
}

function renderExperience(experience) {
  if (!experience) return;
  renderSectionHeader("experience-header", experience);

  const timeline = document.getElementById("experience-timeline");
  if (!timeline) return;
  timeline.replaceChildren();

  (experience.items || []).forEach((item, expIndex) => {
    const isOpen = Boolean(item.isOpen);
    const dirClass = expIndex % 2 === 0 ? "reveal-left" : "reveal-right";
    const article = el("article", `timeline-item${isOpen ? " is-open" : ""} reveal ${dirClass}`);
    article.style.setProperty("--reveal-delay", `${expIndex * 100}ms`);

    const nodeColorClass = item.nodeColor && item.nodeColor !== "purple" ? ` node-${item.nodeColor}` : "";
    const nodeBtn = el("button", `timeline-node${nodeColorClass}`);
    nodeBtn.type = "button";
    nodeBtn.setAttribute("aria-expanded", String(isOpen));
    nodeBtn.setAttribute("aria-label", `Tampilkan detail pengalaman ${item.title || ""}`);
    nodeBtn.appendChild(createIcon(item.icon || "briefcase"));

    const card = el("div", "timeline-card glass-card");
    const header = el("div", "timeline-header");

    const info = document.createElement("div");
    const period = el("span", "timeline-period");
    period.append(createIcon("calendar"), document.createTextNode(` ${item.period || ""}`));
    const h3 = el("h3", "", item.title || "");
    const place = el("p", "timeline-place", item.place || "");
    info.append(period, h3, place);

    const toggleBtn = el("button", "timeline-toggle");
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.append(el("span", "", "Detail"), createIcon("chevron-down"));

    header.append(info, toggleBtn);

    const body = el("div", "timeline-body");

    // Normalisasi array foto (mendukung 1, banyak, atau 0 foto)
    let photos = [];
    if (Array.isArray(item.photos)) {
      photos = item.photos.filter((p) => p && p.src);
    } else if (item.photo && item.photo.src) {
      photos = [item.photo];
    }

    const gridClass =
      photos.length === 0
        ? "timeline-body-grid timeline-body-grid--single"
        : "timeline-body-grid";

    const bodyGrid = el("div", gridClass);

    const details = el("div", "timeline-details");
    details.appendChild(el("p", "", item.description || ""));

    if (Array.isArray(item.highlights) && item.highlights.length > 0) {
      const ul = el("ul", "timeline-meta-list");
      item.highlights.forEach((hl) => {
        const li = document.createElement("li");
        li.append(createIcon("check-circle-2"), document.createTextNode(` ${hl}`));
        ul.appendChild(li);
      });
      details.appendChild(ul);
    }

    bodyGrid.appendChild(details);

    if (photos.length > 0) {
      const hasMultiple = photos.length > 1;
      const carousel = el("figure", "timeline-photo timeline-carousel");
      carousel.setAttribute("data-exp-index", String(expIndex));
      carousel.setAttribute("data-active-index", "0");
      if (hasMultiple) {
        carousel.setAttribute("aria-roledescription", "carousel");
        carousel.setAttribute("aria-label", `Galeri foto ${item.title || "pengalaman"}`);
      }

      const stage = el("div", "timeline-carousel-viewport");
      const track = el("div", "timeline-carousel-track");

      photos.forEach((photo, photoIdx) => {
        const slide = el("div", "timeline-carousel-slide");
        const photoBtn = el("button", "timeline-photo-btn");
        photoBtn.type = "button";
        photoBtn.setAttribute("data-exp-index", String(expIndex));
        photoBtn.setAttribute("data-photo-index", String(photoIdx));
        photoBtn.setAttribute(
          "aria-label",
          `Perbesar foto ${photoIdx + 1} dari ${photos.length}: ${photo.caption || item.title || ""}`
        );

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || `Dokumentasi ${item.title || "pengalaman"} ${photoIdx + 1}`;
        img.loading = "lazy";
        img.draggable = false;

        const zoomBadge = el("span", "photo-zoom-badge");
        zoomBadge.setAttribute("aria-hidden", "true");
        zoomBadge.appendChild(createIcon("zoom-in"));

        photoBtn.append(img, zoomBadge);
        slide.appendChild(photoBtn);
        track.appendChild(slide);
      });

      stage.appendChild(track);

      if (hasMultiple) {
        const counter = el("span", "carousel-counter", `1 / ${photos.length}`);
        counter.setAttribute("aria-live", "polite");

        const prevBtn = el("button", "carousel-btn carousel-btn-prev");
        prevBtn.type = "button";
        prevBtn.setAttribute("aria-label", "Foto sebelumnya");
        prevBtn.appendChild(createIcon("chevron-left"));

        const nextBtn = el("button", "carousel-btn carousel-btn-next");
        nextBtn.type = "button";
        nextBtn.setAttribute("aria-label", "Foto selanjutnya");
        nextBtn.appendChild(createIcon("chevron-right"));

        stage.append(counter, prevBtn, nextBtn);
      }

      carousel.appendChild(stage);

      const firstCaption = photos[0].caption || "";
      const hasAnyCaption = photos.some((p) => Boolean(p.caption));
      if (hasAnyCaption || hasMultiple) {
        const footerBar = el("figcaption", "timeline-carousel-footer");

        const captionRow = el("div", "carousel-caption-row");
        captionRow.appendChild(createIcon("camera"));
        const captionText = el("span", "carousel-caption-text", firstCaption);
        captionRow.appendChild(captionText);
        footerBar.appendChild(captionRow);

        if (hasMultiple) {
          const dots = el("div", "carousel-dots");
          dots.setAttribute("role", "tablist");
          dots.setAttribute("aria-label", "Pilih foto dokumentasi");
          photos.forEach((_, dotIdx) => {
            const dot = el("button", `carousel-dot${dotIdx === 0 ? " is-active" : ""}`);
            dot.type = "button";
            dot.setAttribute("data-slide-to", String(dotIdx));
            dot.setAttribute("aria-label", `Foto ${dotIdx + 1}`);
            dot.setAttribute("aria-selected", String(dotIdx === 0));
            dots.appendChild(dot);
          });
          footerBar.appendChild(dots);
        }

        carousel.appendChild(footerBar);
      }

      bodyGrid.appendChild(carousel);
    }

    body.appendChild(bodyGrid);
    card.append(header, body);
    article.append(nodeBtn, card);
    timeline.appendChild(article);
  });
}

function renderProjects(projects) {
  if (!projects) return;
  renderSectionHeader("projects-header", projects);

  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.replaceChildren();
  const items = projects.items || [];
  grid.setAttribute("data-count", String(items.length));

  items.forEach((proj, idx) => {
    const dirClass = idx % 2 === 0 ? "reveal-left" : "reveal-right";
    const article = el("article", `glass-card project-card reveal ${dirClass}`);
    article.style.setProperty("--reveal-delay", `${idx * 110}ms`);

    const banner = el("div", `project-banner banner-${proj.bannerColor || "purple"}`);
    const pattern = el("div", "project-banner-pattern");
    pattern.setAttribute("aria-hidden", "true");
    const bannerIcon = el("span", "project-banner-icon");
    bannerIcon.setAttribute("aria-hidden", "true");
    bannerIcon.appendChild(createIcon(proj.icon || "folder-git-2"));
    const yearBadge = el("span", "project-year-badge", proj.year || "");
    banner.append(pattern, bannerIcon, yearBadge);

    const body = el("div", "project-body");
    body.appendChild(el("span", "project-category", proj.category || ""));
    body.appendChild(el("h3", "", proj.title || ""));
    body.appendChild(el("p", "", proj.description || proj.summary || proj.shortDesc || ""));

    const tags = el("div", "project-tags");
    (proj.tags || []).forEach((tag) => {
      tags.appendChild(el("span", "", tag));
    });

    body.append(tags);
    article.append(banner, body);
    grid.appendChild(article);
  });
}

function formatCertSubtitle(cert) {
  if (!cert) return "";
  const parts = [];
  if (cert.issuer) parts.push(cert.issuer);
  const dateStr = cert.issuedDate || cert.year;
  if (dateStr) parts.push(`Terbit: ${dateStr}`);
  return parts.join(" • ");
}

function normalizeExternalUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed || trimmed === "#") return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, "")}`;
}

function buildGmailComposeUrl(address, subject) {
  const cleanEmail = String(address || "").trim();
  if (!cleanEmail) return "#";
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: cleanEmail,
  });
  if (subject) params.set("su", String(subject).trim());
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function renderCertificates(certificates) {
  if (!certificates) return;
  renderSectionHeader("certificates-header", certificates);

  const grid = document.getElementById("certificates-grid");
  if (!grid) return;
  grid.replaceChildren();

  const items = certificates.items || [];
  grid.setAttribute("data-count", String(items.length));

  items.forEach((cert, certIdx) => {
    const dirClass = certIdx % 2 === 0 ? "reveal-left" : "reveal-right";
    const article = el("article", `glass-card cert-card cert-image-card reveal ${dirClass}`);
    article.style.setProperty("--reveal-delay", `${certIdx * 100}ms`);

    const media = el("div", "cert-media");
    const btn = el("button", "cert-photo-btn");
    btn.type = "button";
    btn.setAttribute("data-cert-index", String(certIdx));
    btn.setAttribute("aria-label", `Perbesar ${cert.title || cert.alt || `Sertifikat ${certIdx + 1}`}`);

    const img = document.createElement("img");
    img.src = cert.image || "";
    img.alt = cert.alt || cert.title || `Sertifikat ${certIdx + 1}`;
    img.loading = "lazy";

    const zoomBadge = el("span", "photo-zoom-badge");
    zoomBadge.setAttribute("aria-hidden", "true");
    zoomBadge.appendChild(createIcon("zoom-in"));

    btn.append(img, zoomBadge);
    media.appendChild(btn);

    if (cert.category) {
      media.appendChild(el("span", "cert-category-badge", cert.category));
    }

    const body = el("div", "cert-body");
    const issuedDate = cert.issuedDate || cert.year;
    if (issuedDate) {
      const metaRow = el("div", "cert-meta-row");
      const dateBadge = el("span", "cert-date");
      dateBadge.append(createIcon("calendar"), el("span", "", `Terbit: ${issuedDate}`));
      metaRow.appendChild(dateBadge);
      body.appendChild(metaRow);
    }

    const titleEl = el("h3", "cert-title", cert.title || `Sertifikat ${certIdx + 1}`);
    body.appendChild(titleEl);

    if (cert.issuer) {
      const issuerEl = el("p", "cert-issuer");
      issuerEl.append(createIcon("building-2"), el("span", "", cert.issuer));
      body.appendChild(issuerEl);
    }

    if (cert.description) {
      body.appendChild(el("p", "cert-desc", cert.description));
    }

    const actions = el("div", "cert-actions");
    const viewBtn = el("button", "cert-view-btn");
    viewBtn.type = "button";
    viewBtn.setAttribute("data-cert-index", String(certIdx));
    viewBtn.append(createIcon("eye"), el("span", "", "Lihat Detail"));
    actions.appendChild(viewBtn);

    const credentialHref = normalizeExternalUrl(cert.credentialUrl);
    if (credentialHref) {
      const credLink = el("a", "cert-link");
      credLink.href = credentialHref;
      credLink.target = "_blank";
      credLink.rel = "noopener noreferrer";
      credLink.append(createIcon("external-link"), el("span", "", "Verifikasi"));
      actions.appendChild(credLink);
    }

    body.appendChild(actions);
    article.append(media, body);
    grid.appendChild(article);
  });
}

function renderContact(contact) {
  if (!contact) return;
  renderSectionHeader("contact-header", contact);

  const grid = document.getElementById("contact-grid");
  if (!grid) return;
  grid.replaceChildren();

  if (contact.email) {
    const emailCard = el("article", "glass-card contact-card reveal");
    const iconBox = el("div", `contact-icon icon-${contact.email.iconColor || "purple"}`);
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(createIcon(contact.email.icon || "mail"));

    const emailAddress = String(contact.email.address || "").trim();
    const gmailHref = buildGmailComposeUrl(emailAddress, contact.email.subject);

    const h3 = el("h3", "", contact.email.title || "Email");
    const val = el("a", "contact-value contact-value-link", emailAddress);
    val.id = "email-value";
    val.href = gmailHref;
    val.target = "_blank";
    val.rel = "noopener noreferrer";
    val.setAttribute("aria-label", `Kirim email ke ${emailAddress}`);

    const actions = el("div", "contact-actions");
    const sendLink = el("a", "btn btn-primary btn-sm");
    sendLink.href = gmailHref;
    sendLink.target = "_blank";
    sendLink.rel = "noopener noreferrer";
    sendLink.append(createIcon("send"), el("span", "", contact.email.sendLabel || "Kirim Email"));

    const copyBtn = el("button", "btn btn-secondary btn-sm copy-email-btn");
    copyBtn.type = "button";
    copyBtn.setAttribute("data-copy-target", "email-value");
    copyBtn.append(createIcon("copy"), el("span", "", contact.email.copyLabel || "Salin"));

    actions.append(sendLink, copyBtn);
    emailCard.append(iconBox, h3, val, actions);
    grid.appendChild(emailCard);
  }

  (contact.socials || []).forEach((soc, idx) => {
    const card = el("article", "glass-card contact-card reveal");
    card.style.setProperty("--reveal-delay", `${(idx + 1) * 110}ms`);
    const iconBox = el("div", `contact-icon icon-${soc.iconColor || "teal"}`);
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(createIcon(soc.icon || "link"));

    const targetUrl = normalizeExternalUrl(soc.url) || normalizeExternalUrl(soc.displayText) || "#";

    const h3 = el("h3", "", soc.title || "");
    const val = el("a", "contact-value contact-value-link", soc.displayText || targetUrl);
    val.href = targetUrl;
    if (targetUrl !== "#") {
      val.target = "_blank";
      val.rel = "noopener noreferrer";
    }
    val.setAttribute("aria-label", `Buka ${soc.title || "profil"} (${soc.displayText || targetUrl})`);

    const actions = el("div", "contact-actions");
    const link = el("a", "btn btn-secondary btn-sm");
    link.href = targetUrl;
    if (targetUrl !== "#") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.append(createIcon("external-link"), el("span", "", soc.buttonLabel || "Buka"));

    actions.appendChild(link);
    card.append(iconBox, h3, val, actions);
    grid.appendChild(card);
  });
}

function renderFooter(footer) {
  if (!footer) return;
  const container = document.getElementById("footer-inner");
  if (!container) return;
  container.replaceChildren();

  const copy = el("p", "footer-copy");
  copy.appendChild(document.createTextNode("© "));
  const yearSpan = el("span", "", String(new Date().getFullYear()));
  yearSpan.id = "current-year";
  copy.appendChild(yearSpan);
  copy.appendChild(document.createTextNode(" "));
  copy.appendChild(el("strong", "", footer.ownerName || ""));
  copy.appendChild(document.createTextNode(`. ${footer.tagline || ""}`));

  const links = el("div", "footer-links");
  (footer.links || []).forEach((item) => {
    if (item.action === "download-cv") {
      const btn = el("button", "footer-download-btn js-download-cv", item.label || "Download CV");
      btn.type = "button";
      links.appendChild(btn);
    } else {
      const a = el("a", "", item.label || "");
      a.href = item.href || "#";
      if (item.download) {
        a.setAttribute("download", item.download);
      }
      links.appendChild(a);
    }
  });

  container.append(copy, links);
}

/* ==========================================================================
   0b. Opening Logo Splash Screen
   ========================================================================== */
function initSplashScreen(data, prefersReducedMotion, onRevealReady) {
  const splashEl = document.getElementById("splash-screen");
  const triggerReveal = typeof onRevealReady === "function" ? onRevealReady : () => {};
  if (!splashEl) {
    document.body.classList.remove("is-splash-active");
    triggerReveal();
    return;
  }

  const splashCfg = (data && data.splash) || {};
  if (splashCfg.enabled === false) {
    splashEl.hidden = true;
    document.body.classList.remove("is-splash-active");
    triggerReveal();
    return;
  }

  const nameEl = document.getElementById("splash-name");
  const signatureName =
    splashCfg.signatureName || (data && data.hero && data.hero.fullName) || "Toyyibatul Udzma";
  if (nameEl) {
    nameEl.textContent = signatureName;
  }
  splashEl.setAttribute("aria-label", `Membuka portofolio ${signatureName}`);

  const loadingTextEl = document.getElementById("splash-loading-text");
  if (loadingTextEl && splashCfg.loadingText) {
    loadingTextEl.textContent = splashCfg.loadingText;
  }

  const rawDuration = Number(splashCfg.durationMs);
  const durationMs = prefersReducedMotion
    ? 450
    : Number.isFinite(rawDuration) && rawDuration >= 500
      ? rawDuration
      : 2400;

  const loaderBar = splashEl.querySelector(".splash-loader-bar");
  if (loaderBar) {
    loaderBar.style.animationDuration = `${Math.max(350, durationMs - 150)}ms`;
  }

  let dismissed = false;
  let autoTimer = null;
  let hideTimer = null;

  const restartAnimatedNodes = () => {
    const animatedEls = splashEl.querySelectorAll(".splash-logo, .splash-brand, .splash-loader-wrap, .splash-loader-bar");
    animatedEls.forEach((node) => {
      node.style.animation = "none";
    });
    void splashEl.offsetWidth;
    animatedEls.forEach((node) => {
      node.style.animation = "";
    });
    if (loaderBar) {
      loaderBar.style.animationDuration = `${Math.max(350, durationMs - 150)}ms`;
    }
  };

  const dismissSplash = () => {
    if (dismissed) return;
    dismissed = true;
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }

    splashEl.classList.add("is-leaving");
    document.body.classList.remove("is-splash-active");
    triggerReveal();

    if (hideTimer) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(
      () => {
        splashEl.hidden = true;
      },
      prefersReducedMotion ? 50 : 520
    );
  };

  const startSplash = () => {
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (hideTimer) {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    }

    dismissed = false;
    splashEl.hidden = false;
    splashEl.classList.remove("is-leaving");
    document.body.classList.add("is-splash-active");
    restartAnimatedNodes();
    autoTimer = window.setTimeout(dismissSplash, durationMs);
  };

  autoTimer = window.setTimeout(dismissSplash, durationMs);
  splashEl.addEventListener("click", dismissSplash);
  document.addEventListener("keydown", (event) => {
    if (!dismissed && (event.key === "Escape" || event.key === "Enter" || event.key === " ")) {
      if (event.key === " ") event.preventDefault();
      dismissSplash();
    }
  });

  const navBrand = document.getElementById("nav-brand");
  if (navBrand) {
    navBrand.addEventListener("click", (event) => {
      event.preventDefault();
      const mobileMenu = document.getElementById("mobile-menu");
      const menuToggle = document.getElementById("menu-toggle");
      if (mobileMenu && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
      }
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
      }
      window.scrollTo({ top: 0, behavior: "auto" });
      startSplash();
    });
  }
}

/* ==========================================================================
   1. Dark / Light Mode Toggle
   ========================================================================== */
function initThemeToggle(defaultTheme) {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const getSavedTheme = () => {
    try {
      return localStorage.getItem("toyyibatul-cv-theme");
    } catch {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem("toyyibatul-cv-theme", theme);
    } catch {
      // Abaikan jika storage diblokir browser
    }
  };

  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    const isLight = theme === "light";

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Ubah ke mode gelap" : "Ubah ke mode terang"
      );
    }

    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f4f7fc" : "#070b18");
    }
  };

  const initialTheme = getSavedTheme() || defaultTheme || "dark";
  applyTheme(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = html.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }
}

/* ==========================================================================
   2. Sticky Navbar, Active Link & Mobile Menu
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const updateNavbarScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateNavbarScroll();
  window.addEventListener("scroll", updateNavbarScroll, { passive: true });

  const setMenuState = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    mobileMenu.hidden = !open;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && !mobileMenu.hidden) {
        setMenuState(false);
      }
    });
  }

  // Highlight menu aktif sesuai section yang sedang terlihat
  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${sectionId}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -52% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   3. Efek Typing pada Tagline Hero
   ========================================================================== */
function initTypingEffect(prefersReducedMotion) {
  const typingEl = document.getElementById("typing-text");
  if (!typingEl) return;

  const raw = typingEl.getAttribute("data-typing-texts") || typingEl.textContent || "";
  const phrases = raw
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

  if (phrases.length === 0) return;
  if (prefersReducedMotion || phrases.length === 1) {
    typingEl.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(tick, 320);
        return;
      }
      window.setTimeout(tick, 36);
    } else {
      charIndex += 1;
      typingEl.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex >= currentPhrase.length) {
        isDeleting = true;
        window.setTimeout(tick, 1850);
        return;
      }
      window.setTimeout(tick, 68);
    }
  };

  window.setTimeout(tick, 1600);
}

/* ==========================================================================
   4. Background Canvas Motif Jaringan Telekomunikasi (Nodes & Signal Pulses)
   ========================================================================== */
function initTelecomCanvas(prefersReducedMotion) {
  const canvas = document.getElementById("network-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let pulses = [];
  let animId = null;

  const palette = ["#8b5cf6", "#14b8a6", "#fb7185"];

  const setupCanvas = () => {
    const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : null;
    width = rect ? rect.width : window.innerWidth;
    height = rect ? rect.height : window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 640 ? 22 : width < 1024 ? 34 : 48;
    nodes = Array.from({ length: targetCount }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.8 + Math.random() * 2,
      color: palette[index % palette.length],
    }));

    pulses = [];
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const maxDist = width < 640 ? 115 : 145;

    // Gambar koneksi antar node
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (isLight ? 0.22 : 0.28);
          ctx.strokeStyle = isLight
            ? `rgba(100, 116, 139, ${alpha})`
            : `rgba(148, 163, 184, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          // Sesekali kirim pulsa sinyal antar node
          if (!prefersReducedMotion && pulses.length < 10 && Math.random() < 0.0012) {
            pulses.push({
              from: a,
              to: b,
              progress: 0,
              speed: 0.015 + Math.random() * 0.015,
              color: a.color,
            });
          }
        }
      }
    }

    // Gambar pulsa sinyal bergerak
    for (let k = pulses.length - 1; k >= 0; k -= 1) {
      const pulse = pulses[k];
      pulse.progress += pulse.speed;
      if (pulse.progress >= 1) {
        pulses.splice(k, 1);
        continue;
      }

      const px = pulse.from.x + (pulse.to.x - pulse.from.x) * pulse.progress;
      const py = pulse.from.y + (pulse.to.y - pulse.from.y) * pulse.progress;
      ctx.fillStyle = pulse.color;
      ctx.beginPath();
      ctx.arc(px, py, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gambar titik node
    nodes.forEach((node) => {
      ctx.fillStyle = node.color;
      ctx.globalAlpha = isLight ? 0.65 : 0.8;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  };

  const animate = () => {
    nodes.forEach((node) => {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
    });

    drawFrame();
    animId = window.requestAnimationFrame(animate);
  };

  setupCanvas();
  drawFrame();

  if (!prefersReducedMotion) {
    animId = window.requestAnimationFrame(animate);
  }

  let resizeTimer;
  let lastWidth = width;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const currentWidth = canvas.parentElement
        ? canvas.parentElement.getBoundingClientRect().width
        : window.innerWidth;
      if (Math.abs(currentWidth - lastWidth) < 8) return;
      lastWidth = currentWidth;
      if (animId && prefersReducedMotion) {
        window.cancelAnimationFrame(animId);
      }
      setupCanvas();
      drawFrame();
    }, 180);
  });
}

/* ==========================================================================
   5. Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => {
      el.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -32px 0px",
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. Filter Skills (Semua / Teknis / Nonteknis)
   ========================================================================== */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  const skillChips = document.querySelectorAll(".skill-chip");

  if (filterBtns.length === 0) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const match = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !match);

        if (match) {
          card.classList.add("is-visible");
        }
      });

      skillChips.forEach((chip) => {
        const category = chip.getAttribute("data-category");
        const match = selected === "all" || category === selected;
        chip.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ==========================================================================
   7. Interactive Timeline (Education & Experience)
   ========================================================================== */
function initInteractiveTimeline() {
  const items = document.querySelectorAll(".timeline-item");

  items.forEach((item) => {
    const nodeBtn = item.querySelector(".timeline-node");
    const toggleBtn = item.querySelector(".timeline-toggle");
    const header = item.querySelector(".timeline-header");

    const toggleItem = () => {
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);

      if (nodeBtn) nodeBtn.setAttribute("aria-expanded", String(willOpen));
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(willOpen));
    };

    if (nodeBtn) {
      nodeBtn.addEventListener("click", toggleItem);
    }

    if (header) {
      header.addEventListener("click", (event) => {
        // Cegah double-toggle saat mengklik tombol toggle di dalam header
        if (event.target.closest(".timeline-toggle")) return;
        toggleItem();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggleItem);
    }
  });
}

/* ==========================================================================
   7b. Carousel Geser Foto pada Pengalaman
   ========================================================================== */
function initExperienceCarousels() {
  const carousels = document.querySelectorAll(".timeline-carousel");
  const expItems = (window.CV_DATA && window.CV_DATA.experience && window.CV_DATA.experience.items) || [];

  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".timeline-carousel-track");
    const viewport = carousel.querySelector(".timeline-carousel-viewport");
    const slides = carousel.querySelectorAll(".timeline-carousel-slide");
    if (!track || !viewport || slides.length <= 1) return;

    const expIndex = Number(carousel.getAttribute("data-exp-index"));
    const item = expItems[expIndex] || {};
    const photos = Array.isArray(item.photos) ? item.photos.filter((p) => p && p.src) : [];

    const prevBtn = carousel.querySelector(".carousel-btn-prev");
    const nextBtn = carousel.querySelector(".carousel-btn-next");
    const counterEl = carousel.querySelector(".carousel-counter");
    const captionEl = carousel.querySelector(".carousel-caption-text");
    const dots = carousel.querySelectorAll(".carousel-dot");

    let currentIndex = 0;

    const goToSlide = (nextIdx) => {
      const total = slides.length;
      currentIndex = ((nextIdx % total) + total) % total;
      carousel.setAttribute("data-active-index", String(currentIndex));
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      if (counterEl) {
        counterEl.textContent = `${currentIndex + 1} / ${total}`;
      }

      if (captionEl && photos[currentIndex]) {
        captionEl.textContent = photos[currentIndex].caption || "";
      }

      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        goToSlide(currentIndex + 1);
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", (event) => {
        event.stopPropagation();
        const target = Number(dot.getAttribute("data-slide-to"));
        if (!Number.isNaN(target)) goToSlide(target);
      });
    });

    // Dukungan geser (swipe / drag horizontal)
    let startX = 0;
    let startY = 0;
    let isPointerDown = false;
    let didSwipe = false;

    viewport.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".carousel-btn")) return;
      isPointerDown = true;
      didSwipe = false;
      startX = event.clientX;
      startY = event.clientY;
    });

    viewport.addEventListener("pointerup", (event) => {
      if (!isPointerDown) return;
      isPointerDown = false;

      const diffX = event.clientX - startX;
      const diffY = event.clientY - startY;

      if (Math.abs(diffX) > 36 && Math.abs(diffX) > Math.abs(diffY)) {
        didSwipe = true;
        if (diffX < 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
      }
    });

    viewport.addEventListener("pointercancel", () => {
      isPointerDown = false;
    });

    // Cegah buka modal saat user baru selesai swipe
    viewport.addEventListener(
      "click",
      (event) => {
        if (didSwipe) {
          event.preventDefault();
          event.stopPropagation();
          didSwipe = false;
        }
      },
      true
    );
  });
}

/* ==========================================================================
   8. Modal Lightbox Foto (Pengalaman & Sertifikat)
   ========================================================================== */
function initPhotoModal() {
  const modal = document.getElementById("photo-modal");
  const closeBtn = document.getElementById("photo-modal-close");
  const prevBtn = document.getElementById("photo-modal-prev");
  const nextBtn = document.getElementById("photo-modal-next");
  const imgEl = document.getElementById("photo-modal-img");
  const expTitleEl = document.getElementById("photo-modal-exp");
  const counterEl = document.getElementById("photo-modal-counter");
  const captionEl = document.getElementById("photo-modal-caption");

  const expPhotoButtons = document.querySelectorAll(".timeline-photo-btn");
  const certPhotoButtons = document.querySelectorAll(".cert-photo-btn, .cert-view-btn");
  const expItems = (window.CV_DATA && window.CV_DATA.experience && window.CV_DATA.experience.items) || [];
  const certItems = (window.CV_DATA && window.CV_DATA.certificates && window.CV_DATA.certificates.items) || [];

  if (!modal || (expPhotoButtons.length === 0 && certPhotoButtons.length === 0)) return;

  let activePhotos = [];
  let activeIndex = 0;
  let activeTitle = "";
  let lastTrigger = null;

  const renderSlide = () => {
    const current = activePhotos[activeIndex];
    if (!current || !imgEl) return;

    imgEl.src = current.src;
    imgEl.alt = current.alt || current.title || activeTitle || "Dokumentasi";

    if (expTitleEl) expTitleEl.textContent = current.title || activeTitle;
    if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${activePhotos.length}`;
    if (captionEl) captionEl.textContent = current.caption || "";

    const hasMultiple = activePhotos.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
  };

  const openModalWithPhotos = (photos, startIndex, title, triggerBtn) => {
    if (!photos || photos.length === 0) return;
    activePhotos = photos;
    activeIndex = Math.max(0, Math.min(startIndex, photos.length - 1));
    activeTitle = title || "Dokumentasi";
    lastTrigger = triggerBtn;

    renderSlide();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  const closePhotoModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  const showPrev = () => {
    if (activePhotos.length <= 1) return;
    activeIndex = (activeIndex - 1 + activePhotos.length) % activePhotos.length;
    renderSlide();
  };

  const showNext = () => {
    if (activePhotos.length <= 1) return;
    activeIndex = (activeIndex + 1) % activePhotos.length;
    renderSlide();
  };

  expPhotoButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const expIndex = Number(btn.getAttribute("data-exp-index"));
      const photoIndex = Number(btn.getAttribute("data-photo-index"));
      const item = expItems[expIndex];
      if (!item) return;

      let photos = [];
      if (Array.isArray(item.photos)) {
        photos = item.photos.filter((p) => p && p.src);
      } else if (item.photo && item.photo.src) {
        photos = [item.photo];
      }
      openModalWithPhotos(photos, photoIndex, item.title || "Dokumentasi Pengalaman", btn);
    });
  });

  certPhotoButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const certIndex = Number(btn.getAttribute("data-cert-index"));
      const photos = certItems
        .map((c, idx) => ({ item: c, originalIndex: idx }))
        .filter((entry) => entry.item && entry.item.image)
        .map(({ item: c, originalIndex }) => ({
          originalIndex,
          src: c.image,
          alt: c.alt || c.title || `Sertifikat ${originalIndex + 1}`,
          title: c.title || `Sertifikat ${originalIndex + 1}`,
          caption: formatCertSubtitle(c) || c.alt || "",
        }));
      const startIndex = Math.max(
        0,
        photos.findIndex((p) => p.originalIndex === certIndex)
      );
      openModalWithPhotos(photos, startIndex, "Sertifikat Kompetensi", btn);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", showPrev);
  if (nextBtn) nextBtn.addEventListener("click", showNext);
  if (closeBtn) closeBtn.addEventListener("click", closePhotoModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closePhotoModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") closePhotoModal();
    if (event.key === "ArrowLeft") showPrev();
    if (event.key === "ArrowRight") showNext();
  });
}

/* ==========================================================================
   9. Generate & Download CV PDF Langsung dari Data Web (data.js)
   ========================================================================== */
function sanitizePdfText(str) {
  return String(str || "")
    .replace(/[\u2014\u2013]/g, "-")
    .replace(/[\u2022\u25CF]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapePdfLiteral(str) {
  return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function estimateTextWidth(text, fontSize, isBold) {
  let sum = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if ("ilI.,;:'!| ".includes(ch)) sum += 0.28;
    else if ("mwMW@#%&".includes(ch)) sum += 0.82;
    else if (ch >= "A" && ch <= "Z") sum += 0.68;
    else sum += 0.52;
  }
  return sum * fontSize * (isBold ? 1.05 : 1);
}

function wrapPdfLines(text, maxWidth, fontSize, isBold) {
  const clean = sanitizePdfText(text);
  if (!clean) return [];
  const words = clean.split(" ");
  const lines = [];
  let current = "";

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, fontSize, isBold) <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function buildCVPdfBytes(data) {
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN_X = 48;
  const MARGIN_TOP = 52;
  const MARGIN_BOTTOM = 48;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;

  const pages = [[]];
  let y = PAGE_H - MARGIN_TOP;

  const ensureSpace = (neededHeight) => {
    if (y - neededHeight < MARGIN_BOTTOM) {
      pages.push([]);
      y = PAGE_H - MARGIN_TOP;
    }
  };

  const pushCmd = (cmd) => {
    pages[pages.length - 1].push(cmd);
  };

  const drawTextLine = (text, x, yPos, size, bold, rgb) => {
    const fontKey = bold ? "/F2" : "/F1";
    const [r, g, b] = rgb || [0.1, 0.14, 0.22];
    const escaped = escapePdfLiteral(sanitizePdfText(text));
    pushCmd(`BT ${fontKey} ${size} Tf ${r} ${g} ${b} rg 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm (${escaped}) Tj ET`);
  };

  const drawParagraph = (text, opts = {}) => {
    const size = opts.size || 10;
    const lineHeight = opts.lineHeight || size * 1.45;
    const bold = Boolean(opts.bold);
    const indent = opts.indent || 0;
    const rgb = opts.rgb || [0.18, 0.22, 0.3];
    const lines = wrapPdfLines(text, CONTENT_W - indent, size, bold);

    lines.forEach((line) => {
      ensureSpace(lineHeight);
      drawTextLine(line, MARGIN_X + indent, y, size, bold, rgb);
      y -= lineHeight;
    });
  };

  const drawSectionHeading = (title) => {
    ensureSpace(34);
    y -= 8;
    drawTextLine(title.toUpperCase(), MARGIN_X, y, 11.5, true, [0.32, 0.18, 0.65]);
    y -= 5;
    pushCmd(`0.08 0.56 0.52 RG 1.1 w ${MARGIN_X} ${y.toFixed(2)} m ${(PAGE_W - MARGIN_X).toFixed(2)} ${y.toFixed(2)} l S`);
    y -= 15;
  };

  const hero = data.hero || {};
  const about = data.about || {};
  const contact = data.contact || {};
  const education = data.education || {};
  const experience = data.experience || {};
  const projects = data.projects || {};
  const skills = data.skills || {};
  const certificates = data.certificates || {};

  // Header Nama & Kontak
  drawTextLine(hero.fullName || "Personal Digital CV", MARGIN_X, y, 20, true, [0.06, 0.09, 0.18]);
  y -= 20;

  if (hero.badgeText) {
    drawParagraph(hero.badgeText, { size: 10.5, bold: true, rgb: [0.05, 0.48, 0.45] });
  }

  const contactParts = [];
  if (contact.email && contact.email.address) contactParts.push(contact.email.address);
  (contact.socials || []).forEach((s) => {
    if (s.displayText) contactParts.push(s.displayText);
  });
  const domisili = (hero.floatingCards || []).find((c) => c.label === "Domisili");
  if (domisili && domisili.value) contactParts.push(domisili.value);

  if (contactParts.length > 0) {
    drawParagraph(contactParts.join("  |  "), { size: 9, rgb: [0.32, 0.38, 0.46] });
  }

  y -= 4;
  pushCmd(`0.35 0.24 0.72 RG 1.5 w ${MARGIN_X} ${y.toFixed(2)} m ${(PAGE_W - MARGIN_X).toFixed(2)} ${y.toFixed(2)} l S`);
  y -= 10;

  // Profil
  if (hero.description || (about.intro && about.intro.text)) {
    drawSectionHeading("Profil");
    if (hero.description) {
      drawParagraph(hero.description, { size: 9.8 });
      y -= 3;
    }
    if (about.intro && about.intro.text) {
      drawParagraph(about.intro.text, { size: 9.5, rgb: [0.25, 0.3, 0.38] });
    }
  }

  // Pendidikan
  if (Array.isArray(education.items) && education.items.length > 0) {
    drawSectionHeading("Pendidikan");
    education.items.forEach((edu) => {
      ensureSpace(34);
      const header = edu.period ? `${edu.title || ""} (${edu.period})` : edu.title || "";
      drawParagraph(header, { size: 10.5, bold: true, rgb: [0.08, 0.12, 0.2] });
      if (edu.place) drawParagraph(edu.place, { size: 9.5, bold: true, rgb: [0.05, 0.48, 0.45] });
      if (edu.description) drawParagraph(edu.description, { size: 9.5 });
      (edu.highlights || []).forEach((hl) => {
        drawParagraph(`- ${hl}`, { size: 9.2, indent: 10 });
      });
      y -= 6;
    });
  }

  // Pengalaman
  if (Array.isArray(experience.items) && experience.items.length > 0) {
    drawSectionHeading("Pengalaman");
    experience.items.forEach((exp) => {
      ensureSpace(34);
      const header = exp.period ? `${exp.title || ""} (${exp.period})` : exp.title || "";
      drawParagraph(header, { size: 10.5, bold: true, rgb: [0.08, 0.12, 0.2] });
      if (exp.place) drawParagraph(exp.place, { size: 9.5, bold: true, rgb: [0.05, 0.48, 0.45] });
      if (exp.description) drawParagraph(exp.description, { size: 9.5 });
      (exp.highlights || []).forEach((hl) => {
        drawParagraph(`- ${hl}`, { size: 9.2, indent: 10 });
      });
      y -= 6;
    });
  }

  // Proyek
  if (Array.isArray(projects.items) && projects.items.length > 0) {
    drawSectionHeading("Proyek");
    projects.items.forEach((proj) => {
      ensureSpace(30);
      drawParagraph(proj.title || "", { size: 10.2, bold: true, rgb: [0.08, 0.12, 0.2] });
      const desc = proj.description || proj.summary || proj.shortDesc || "";
      if (desc) drawParagraph(desc, { size: 9.4, indent: 10 });
      if (Array.isArray(proj.tags) && proj.tags.length > 0) {
        drawParagraph(`Teknologi: ${proj.tags.join(", ")}`, { size: 8.8, indent: 10, rgb: [0.34, 0.4, 0.48] });
      }
      y -= 5;
    });
  }

  // Keahlian
  const skillList = skills.items || skills.bars || [];
  if (skillList.length > 0 || (Array.isArray(skills.chips) && skills.chips.length > 0)) {
    drawSectionHeading("Keahlian");
    skillList.forEach((sk) => {
      const line = sk.note ? `- ${sk.title}: ${sk.note}` : `- ${sk.title}`;
      drawParagraph(line, { size: 9.4, indent: 6 });
    });
    if (Array.isArray(skills.chips) && skills.chips.length > 0) {
      const chipNames = skills.chips.map((c) => c.label).filter(Boolean).join(", ");
      if (chipNames) {
        y -= 2;
        drawParagraph(`Tools & Kompetensi Lainnya: ${chipNames}`, { size: 9.2, rgb: [0.25, 0.3, 0.38] });
      }
    }
  }

  // Sertifikasi
  const certList = certificates.items || [];
  if (certList.length > 0) {
    drawSectionHeading("Sertifikasi");
    certList.forEach((cert) => {
      const title = cert.title || cert.alt || "";
      const meta = formatCertSubtitle(cert);
      const label = meta ? `${title} (${meta})` : title;
      if (label) drawParagraph(`- ${label}`, { size: 9.4, indent: 6 });
    });
  }

  // Rakit file PDF 1.4 yang valid
  const encoder = new TextEncoder();
  const objects = [];
  const pageCount = pages.length;
  const pageObjNums = [];

  for (let i = 0; i < pageCount; i += 1) {
    pageObjNums.push(5 + i * 2 + 1);
  }

  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageCount} >>\nendobj\n`
  );
  objects.push("3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n");
  objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n");

  for (let i = 0; i < pageCount; i += 1) {
    const streamObjNum = 5 + i * 2;
    const pageObjNum = streamObjNum + 1;
    const streamContent = pages[i].join("\n") + "\n";
    const streamLen = encoder.encode(streamContent).length;

    objects.push(
      `${streamObjNum} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamContent}endstream\nendobj\n`
    );
    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamObjNum} 0 R >>\nendobj\n`
    );
  }

  const header = "%PDF-1.4\n";
  const parts = [encoder.encode(header)];
  let offset = parts[0].length;
  const offsets = [0];

  objects.forEach((objStr) => {
    offsets.push(offset);
    const bytes = encoder.encode(objStr);
    parts.push(bytes);
    offset += bytes.length;
  });

  const xrefOffset = offset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  parts.push(encoder.encode(xref + trailer));

  const totalLen = parts.reduce((acc, arr) => acc + arr.length, 0);
  const result = new Uint8Array(totalLen);
  let pos = 0;
  parts.forEach((arr) => {
    result.set(arr, pos);
    pos += arr.length;
  });
  return result;
}

function initDownloadCV(data) {
  const buttons = document.querySelectorAll(".js-download-cv");
  if (buttons.length === 0) return;

  const fileName =
    (data.hero && data.hero.ctas && data.hero.ctas.cvDownloadName) || "CV-Toyyibatul-Udzma.pdf";

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pdfBytes = buildCVPdfBytes(data);
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1500);
    });
  });
}

/* ==========================================================================
   9. Salin Email ke Clipboard
   ========================================================================== */
function initCopyEmail(refreshIcons) {
  const copyButtons = document.querySelectorAll(".copy-email-btn");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      const text = targetEl ? targetEl.textContent.trim() : "";
      if (!text) return;

      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        copied = document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      if (copied) {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i data-lucide="check" aria-hidden="true"></i><span>Tersalin</span>';
        refreshIcons();
        window.setTimeout(() => {
          btn.innerHTML = originalHtml;
          refreshIcons();
        }, 2000);
      }
    });
  });
}

/* ==========================================================================
   10. Tombol Back-to-Top
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    backToTopBtn.classList.toggle("is-visible", window.scrollY > 360);
  };

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
