(function () {
  "use strict";

  const portfolioData = window.PORTFOLIO_DATA;
  if (!portfolioData) {
    console.error("Portfolio data failed to load.");
    return;
  }

  /* ========================================================================
     Icon Library (Inline SVGs for crisp, dependency-free rendering)
     ======================================================================== */
  const ICONS = {
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    terminal: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    database: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
    search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    git: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>`,
    video: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>`,
    zoom: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    globe: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  };

  const $ = (selector) => document.querySelector(selector);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  /* ========================================================================
     Render Portfolio Sections
     ======================================================================== */
  function renderIdentityAndHero() {
    const { identity, hero } = portfolioData;
    document.title = `${identity.name} — Portfolio`;

    $("#brand-initials").textContent = identity.initials;
    $("#brand-name").textContent = identity.name;
    $("#brand-role").textContent = identity.roleTitle;

    const availabilityPill = $("#availability-pill");
    if (!identity.availability.active && availabilityPill) {
      availabilityPill.hidden = true;
    } else {
      $("#availability-text").textContent = identity.availability.label;
    }

    $("#hero-eyebrow").textContent = hero.eyebrow;

    const headlineEl = $("#hero-headline");
    const words = hero.headline.split(" ");
    if (words.length > 4) {
      const splitIdx = Math.max(words.length - 4, 1);
      const lead = words.slice(0, splitIdx).join(" ") + " ";
      const accent = words.slice(splitIdx).join(" ");
      headlineEl.textContent = "";
      headlineEl.append(document.createTextNode(lead));
      headlineEl.append(el("span", "accent-word", accent));
    } else {
      headlineEl.textContent = hero.headline;
    }

    $("#hero-subheadline").textContent = hero.subheadline;
    $("#hero-cta-primary").querySelector("span").textContent = hero.primaryCta.label;
    $("#hero-cta-primary").setAttribute("href", hero.primaryCta.href);
    $("#hero-cta-secondary").textContent = hero.secondaryCta.label;
    $("#hero-cta-secondary").setAttribute("href", hero.secondaryCta.href);

    const heroImg = $("#hero-visual-img");
    heroImg.src = hero.visual.src;
    heroImg.alt = hero.visual.alt;
    $("#hero-caption-left").textContent = hero.visual.captionLeft;
    $("#hero-caption-right").textContent = hero.visual.captionRight;

    const metricsWrap = $("#hero-metrics");
    metricsWrap.textContent = "";
    hero.metrics.forEach((metric) => {
      const item = el("div");
      item.append(el("div", "metric-value", metric.value));
      item.append(el("div", "metric-label", metric.label));
      metricsWrap.append(item);
    });
  }

  function renderAbout() {
    const { about } = portfolioData;
    $("#about-eyebrow").textContent = about.eyebrow;
    $("#about-title").textContent = about.title;

    const paragraphsWrap = $("#about-paragraphs");
    paragraphsWrap.textContent = "";
    about.paragraphs.forEach((text) => {
      paragraphsWrap.append(el("p", "", text));
    });

    const toolkitWrap = $("#about-toolkit");
    toolkitWrap.textContent = "";
    about.toolkit.forEach((item) => {
      toolkitWrap.append(el("span", "pill", item));
    });

    const grid = $("#disciplines-grid");
    grid.textContent = "";
    about.disciplines.forEach((item) => {
      const card = el(
        "article",
        `spotlight-card discipline-card${item.span === 2 ? " discipline-card--wide" : ""} reveal`
      );

      const top = el("div", "discipline-top");
      const iconBox = el("div", "discipline-icon");
      iconBox.innerHTML = ICONS[item.icon] || ICONS.spark;
      top.append(iconBox, el("span", "discipline-index", item.index));

      const body = el("div");
      body.append(el("h3", "", item.title));
      body.append(el("p", "", item.description));

      const tags = el("div", "discipline-tags");
      item.tags.forEach((tag) => tags.append(el("span", "tag-chip", tag)));

      card.append(top, body, tags);
      grid.append(card);
    });
  }

  let activeCategory = "All";

  function renderWorkSection() {
    const { work } = portfolioData;
    $("#work-eyebrow").textContent = work.eyebrow;
    $("#work-title").textContent = work.title;
    $("#work-subtitle").textContent = work.subtitle;

    const filtersWrap = $("#work-filters");
    filtersWrap.textContent = "";
    work.categories.forEach((category) => {
      const btn = el(
        "button",
        `filter-btn${category === activeCategory ? " active" : ""}`,
        category
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = category;
        renderWorkSection();
        bindSpotlightCards();
        observeReveals();
      });
      filtersWrap.append(btn);
    });

    const grid = $("#projects-grid");
    grid.textContent = "";

    const filtered =
      activeCategory === "All"
        ? work.projects
        : work.projects.filter((p) => p.category === activeCategory);

    filtered.forEach((project, idx) => {
      const isFeatured = project.featured && activeCategory === "All" && idx === 0;
      const card = el(
        "article",
        `spotlight-card project-card${isFeatured ? " project-card--featured" : ""} reveal`
      );

      const media = el("div", "project-media");
      const img = el("img");
      img.src = project.image;
      img.alt = project.imageAlt;
      img.loading = "lazy";
      media.append(img, el("span", "project-badge", project.category));
      const hasLive = Boolean(project.liveUrl);
      media.addEventListener("click", () =>
        openProjectModal(project, hasLive ? "live" : "overview")
      );

      const body = el("div", "project-body");
      const header = el("div");
      const meta = el("div", "project-meta");
      meta.append(el("span", "", project.client), el("span", "", project.year));

      const titleEl = el("h3", "project-title", project.title);
      titleEl.addEventListener("click", () =>
        openProjectModal(project, hasLive ? "live" : "overview")
      );

      header.append(meta, titleEl, el("p", "project-summary", project.summary));

      const tags = el("div", "discipline-tags");
      project.tags.slice(0, 4).forEach((t) => tags.append(el("span", "tag-chip", t)));

      const footer = el("div", "project-footer");
      const actionsRow = el("div", "project-actions-row");

      const previewBtn = el("button", "project-btn project-btn--preview");
      previewBtn.type = "button";
      const playIcon = el("span");
      playIcon.innerHTML = hasLive ? ICONS.play : ICONS.code;
      previewBtn.append(
        playIcon,
        el("span", "", hasLive ? "Interactive Preview" : "View Case Study")
      );
      previewBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openProjectModal(project, hasLive ? "live" : "overview");
      });

      actionsRow.append(previewBtn);

      if (hasLive) {
        const liveLink = el("a", "project-btn project-btn--live");
        liveLink.href = project.liveUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        const extIcon = el("span");
        extIcon.innerHTML = ICONS.external;
        liveLink.append(el("span", "", "Open Live"), extIcon);
        liveLink.addEventListener("click", (e) => e.stopPropagation());
        actionsRow.append(liveLink);
      } else if (project.repoUrl) {
        const repoLink = el("a", "project-btn project-btn--live");
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        const ghIcon = el("span");
        ghIcon.innerHTML = ICONS.github;
        repoLink.append(ghIcon, el("span", "", project.repoLabel || "View on GitHub"));
        repoLink.addEventListener("click", (e) => e.stopPropagation());
        actionsRow.append(repoLink);
      }

      footer.append(tags, actionsRow);
      body.append(header, footer);
      card.append(media, body);

      grid.append(card);
    });
  }

  let activeSampleCategory = "All";

  function renderCreativeSamples() {
    const samples = portfolioData.creativeSamples;
    if (!samples) return;

    $("#samples-eyebrow").textContent = samples.eyebrow;
    $("#samples-title").textContent = samples.title;
    $("#samples-subtitle").textContent = samples.subtitle;

    const filtersWrap = $("#samples-filters");
    filtersWrap.textContent = "";
    samples.categories.forEach((category) => {
      const btn = el(
        "button",
        `filter-btn${category === activeSampleCategory ? " active" : ""}`,
        category
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeSampleCategory));
      btn.addEventListener("click", () => {
        activeSampleCategory = category;
        renderCreativeSamples();
        bindSpotlightCards();
        observeReveals();
      });
      filtersWrap.append(btn);
    });

    const grid = $("#samples-grid");
    grid.textContent = "";

    const filtered =
      activeSampleCategory === "All"
        ? samples.items
        : samples.items.filter((item) => item.category === activeSampleCategory);

    filtered.forEach((item) => {
      const card = el("article", "spotlight-card sample-card reveal");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect sample: ${item.title}`);

      const thumb = el("div", "sample-thumb");
      const img = el("img");
      img.src = item.thumbnail;
      img.alt = item.title;
      img.loading = "lazy";

      const overlay = el("div", "sample-overlay");
      const pill = el("span", "sample-play-pill");
      const iconSpan = el("span");
      iconSpan.innerHTML = item.type === "video" ? ICONS.play : ICONS.zoom;
      pill.append(
        iconSpan,
        el("span", "", item.type === "video" ? "Play Video Sample" : "Inspect Poster")
      );
      overlay.append(pill);

      thumb.append(img, el("span", "project-badge", item.badge), overlay);
      if (item.duration) {
        thumb.append(el("span", "sample-duration", item.duration));
      }

      const body = el("div", "sample-body");
      const top = el("div");
      top.append(el("h3", "sample-title", item.title), el("p", "sample-desc", item.description));

      const tags = el("div", "discipline-tags");
      item.tools.forEach((tool) => tags.append(el("span", "tag-chip", tool)));

      body.append(top, tags);
      card.append(thumb, body);

      const openHandler = () => openMediaModal(item);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.append(card);
    });
  }

  function renderCredentials() {
    const { experience } = portfolioData;
    $("#exp-eyebrow").textContent = experience.eyebrow;
    $("#exp-title").textContent = experience.title;

    const workList = $("#work-experience-list");
    if (workList && experience.workHistory) {
      workList.textContent = "";
      experience.workHistory.forEach((job) => {
        const card = el("article", "spotlight-card exp-card reveal");
        const left = el("div");
        left.append(el("div", "exp-period", job.period));
        left.append(el("div", "exp-location", job.location));

        const right = el("div");
        right.append(el("h4", "exp-role", job.role));
        right.append(el("div", "exp-org", job.organization));

        if (job.highlights && job.highlights.length) {
          const ul = el("ul", "exp-highlights");
          job.highlights.forEach((h) => ul.append(el("li", "", h)));
          right.append(ul);
        }

        card.append(left, right);
        workList.append(card);
      });
    }

    const certList = $("#certifications-list");
    certList.textContent = "";
    experience.certifications.forEach((cert) => {
      const card = el("article", "spotlight-card cert-card reveal");
      const top = el("div", "cert-top");
      top.append(el("span", "cert-issuer", cert.issuer), el("span", "cert-badge", cert.badge));
      card.append(top, el("h4", "cert-title", cert.title), el("p", "cert-detail", cert.detail));
      certList.append(card);
    });

    const availCard = $("#availability-card");
    availCard.textContent = "";
    availCard.append(el("h3", "", experience.availabilityNote.title));
    const ul = el("ul");
    experience.availabilityNote.bullets.forEach((b) => ul.append(el("li", "", b)));
    availCard.append(ul);

    const eduList = $("#experience-list");
    eduList.textContent = "";
    experience.education.forEach((item) => {
      const card = el("article", "spotlight-card exp-card reveal");
      const left = el("div");
      left.append(el("div", "exp-period", item.period));
      left.append(el("div", "exp-location", item.location));

      const right = el("div");
      right.append(el("h4", "exp-role", item.role));
      right.append(el("div", "exp-org", item.organization));
      right.append(el("p", "exp-summary", item.summary));

      card.append(left, right);
      eduList.append(card);
    });
  }

  function renderContactAndFooter() {
    const { contact, footer, identity } = portfolioData;
    $("#contact-eyebrow").textContent = contact.eyebrow;
    $("#contact-headline").textContent = contact.headline;
    $("#contact-subtext").textContent = contact.subtext;
    $("#contact-email").textContent = contact.email;
    $("#contact-phone").textContent = contact.phone;
    $("#contact-location").textContent = contact.location;

    const socialRow = $("#social-row");
    socialRow.textContent = "";
    contact.socials.forEach((social) => {
      const a = el("a", "social-pill");
      a.href = social.href;
      if (social.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      const iconSpan = el("span");
      iconSpan.innerHTML = ICONS[social.icon] || ICONS.globe;
      a.append(iconSpan, el("span", "", social.label));
      socialRow.append(a);
    });

    const year = new Date().getFullYear();
    $("#footer-copy").textContent = `© ${year} ${identity.name}. All rights reserved.`;
    $("#footer-note").textContent = footer.note;
  }

  /* ========================================================================
     Interactive Showcase Modal Logic
     ======================================================================== */
  let currentProject = null;
  let lastFocusedTrigger = null;
  let previewLoaderTimer = null;

  function switchModalTab(mode) {
    const liveTab = $("#tab-live");
    const overviewTab = $("#tab-overview");
    const livePanel = $("#panel-live");
    const overviewPanel = $("#panel-overview");

    const isLive = mode === "live";
    liveTab.classList.toggle("active", isLive);
    overviewTab.classList.toggle("active", !isLive);
    liveTab.setAttribute("aria-selected", String(isLive));
    overviewTab.setAttribute("aria-selected", String(!isLive));

    livePanel.hidden = !isLive;
    overviewPanel.hidden = isLive;
  }

  function setPreviewViewport(viewport) {
    const frame = $("#preview-iframe");
    frame.classList.remove("is-tablet", "is-mobile");
    if (viewport === "tablet") frame.classList.add("is-tablet");
    if (viewport === "mobile") frame.classList.add("is-mobile");

    document.querySelectorAll(".viewport-btn[data-viewport]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.viewport === viewport);
    });
  }

  function openProjectModal(project, initialMode) {
    lastFocusedTrigger = document.activeElement;
    currentProject = project;
    const backdrop = $("#project-modal");
    const hasLive = Boolean(project.liveUrl);

    const liveTab = $("#tab-live");
    const extLink = $("#modal-external-link");
    const frame = $("#preview-iframe");
    const loader = $("#preview-loader");

    liveTab.hidden = !hasLive;
    clearTimeout(previewLoaderTimer);

    if (hasLive) {
      $("#preview-url-text").textContent = project.liveUrl;
      extLink.href = project.liveUrl;
      extLink.querySelector("span").textContent = "Open in New Tab";
      extLink.hidden = false;
      if (loader) loader.hidden = false;
      const hideLoader = () => {
        if (loader) loader.hidden = true;
      };
      frame.onload = hideLoader;
      frame.onerror = hideLoader;
      previewLoaderTimer = setTimeout(hideLoader, 3500);
      frame.src = project.liveUrl;
      setPreviewViewport("desktop");
    } else {
      frame.src = "about:blank";
      if (project.repoUrl) {
        extLink.href = project.repoUrl;
        extLink.querySelector("span").textContent = project.repoLabel || "View on GitHub";
        extLink.hidden = false;
      } else {
        extLink.hidden = true;
      }
    }

    $("#modal-image").src = project.image;
    $("#modal-image").alt = project.imageAlt;
    $("#modal-client").textContent = `${project.client} · ${project.category}`;
    $("#modal-year").textContent = project.year;
    $("#modal-title").textContent = project.title;
    $("#modal-summary").textContent = project.summary;
    $("#modal-challenge").textContent = project.challenge;
    $("#modal-approach").textContent = project.approach;
    $("#modal-outcome").textContent = project.outcome;

    const metricsWrap = $("#modal-metrics");
    metricsWrap.textContent = "";
    project.metrics.forEach((m) => {
      const box = el("div", "modal-metric-box");
      box.append(el("div", "modal-metric-val", m.value));
      box.append(el("div", "modal-metric-lbl", m.label));
      metricsWrap.append(box);
    });

    const tagsWrap = $("#modal-tags");
    tagsWrap.textContent = "";
    project.tags.forEach((t) => tagsWrap.append(el("span", "tag-chip", t)));

    switchModalTab(hasLive ? initialMode || "live" : "overview");

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $("#modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const backdrop = $("#project-modal");
    if (!backdrop.classList.contains("open")) return;
    clearTimeout(previewLoaderTimer);
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    $("#preview-iframe").src = "about:blank";
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  /* ========================================================================
     Creative Media Lightbox Modal (Posters & Videos)
     ======================================================================== */
  function toEmbedUrl(url) {
    if (!url) return "";
    const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}?autoplay=1`;
    const vimeo = url.match(/vimeo\.com\/(\d+)/);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
    const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
    return "";
  }

  function openMediaModal(item) {
    lastFocusedTrigger = document.activeElement;
    const backdrop = $("#media-modal");
    const stage = $("#media-stage");
    stage.textContent = "";

    $("#media-modal-badge").textContent = item.badge || item.category;
    const durationEl = $("#media-modal-duration");
    if (item.duration) {
      durationEl.textContent = item.duration;
      durationEl.hidden = false;
    } else {
      durationEl.hidden = true;
    }

    const extLink = $("#media-external-link");
    const linkTarget = item.externalUrl || (item.type === "video" ? item.mediaUrl : "");
    if (linkTarget) {
      extLink.href = linkTarget;
      extLink.hidden = false;
    } else {
      extLink.hidden = true;
    }

    if (item.type === "poster") {
      const img = el("img");
      img.src = item.mediaUrl || item.thumbnail;
      img.alt = item.title;
      stage.append(img);
    } else {
      const source = item.mediaUrl || "";
      const embedUrl = toEmbedUrl(source);
      const isDirectVideo = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(source);

      if (isDirectVideo) {
        const video = el("video");
        video.src = source;
        video.poster = item.thumbnail;
        video.controls = true;
        video.playsInline = true;
        video.autoplay = true;
        stage.append(video);
      } else if (embedUrl) {
        const iframe = el("iframe");
        iframe.src = embedUrl;
        iframe.title = item.title;
        iframe.allow = "autoplay; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        stage.append(iframe);
      } else {
        const box = el("div", "media-placeholder-box");
        const bgImg = el("img");
        bgImg.src = item.thumbnail;
        bgImg.alt = item.title;

        const caption = el("div", "media-placeholder-caption");
        caption.append(el("strong", "", "Video Sample Ready for Your File or Link"));
        const p = el("p");
        p.innerHTML =
          'Drop your <code>.mp4</code> into <code>assets/samples/</code> or paste a YouTube / Google Drive link into <code>mediaUrl</code> in <code>data/portfolio.js</code>.';
        caption.append(p);

        box.append(bgImg, caption);
        stage.append(box);
      }
    }

    $("#media-modal-title").textContent = item.title;
    $("#media-modal-desc").textContent = item.description;

    const toolsWrap = $("#media-modal-tools");
    toolsWrap.textContent = "";
    item.tools.forEach((t) => toolsWrap.append(el("span", "tag-chip", t)));

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $("#media-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeMediaModal() {
    const backdrop = $("#media-modal");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    $("#media-stage").textContent = "";
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  /* ========================================================================
     Theme Toggle, Clock, Spotlight, Scroll & Interactions
     ======================================================================== */
  function getStoredTheme() {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  }

  function saveStoredTheme(theme) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors under restricted file:// contexts
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sun = $("#theme-icon-sun");
    const moon = $("#theme-icon-moon");
    const label = $("#theme-label");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    if (theme === "light") {
      if (sun) sun.hidden = true;
      if (moon) moon.hidden = false;
      if (label) label.textContent = "Dark";
      if (metaTheme) metaTheme.setAttribute("content", "#f7f5f0");
    } else {
      if (sun) sun.hidden = false;
      if (moon) moon.hidden = true;
      if (label) label.textContent = "Light";
      if (metaTheme) metaTheme.setAttribute("content", "#09090b");
    }
  }

  function initTheme() {
    applyTheme(getStoredTheme());
    const toggleBtn = $("#theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveStoredTheme(next);
      showToast(`Switched to ${next === "light" ? "Light" : "Dark"} mode`);
    });
  }

  function bindSpotlightCards() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "true";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -12px 0px" }
    );

    elements.forEach((node) => observer.observe(node));

    // Safety fallback so visible elements never remain hidden
    setTimeout(() => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      });
    }, 600);
  }

  function initScrollEffects() {
    const navShell = $("#nav-shell");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      navShell.classList.toggle("scrolled", window.scrollY > 24);

      let currentId = "";
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= 180) currentId = sec.id;
      });

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom && sections.length) {
        currentId = sections[sections.length - 1].id;
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initInteractions() {
    const drawer = $("#mobile-drawer");
    const openBtn = $("#mobile-menu-open");
    const closeBtn = $("#mobile-menu-close");

    const setDrawer = (isOpen) => {
      drawer.classList.toggle("open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      openBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    };

    openBtn.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    document.querySelectorAll(".mobile-nav-item").forEach((item) => {
      item.addEventListener("click", () => setDrawer(false));
    });

    $("#tab-live").addEventListener("click", () => switchModalTab("live"));
    $("#tab-overview").addEventListener("click", () => switchModalTab("overview"));

    document.querySelectorAll(".viewport-btn[data-viewport]").forEach((btn) => {
      btn.addEventListener("click", () => setPreviewViewport(btn.dataset.viewport));
    });

    $("#preview-reload").addEventListener("click", () => {
      if (currentProject && currentProject.liveUrl) {
        const loader = $("#preview-loader");
        if (loader) loader.hidden = false;
        $("#preview-iframe").src = currentProject.liveUrl;
        showToast("Reloading live preview...");
      }
    });

    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });
    $("#media-modal-close").addEventListener("click", closeMediaModal);
    $("#media-modal").addEventListener("click", (e) => {
      if (e.target.id === "media-modal") closeMediaModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeMediaModal();
        setDrawer(false);
      }
    });

    $("#copy-email-btn").addEventListener("click", async () => {
      const email = portfolioData.contact.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    const form = $("#contact-form");
    const feedback = $("#form-feedback");
    const submitBtn = $("#contact-submit-btn");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#sender-name").value.trim();
      const email = $("#sender-email").value.trim();
      const message = $("#sender-message").value.trim();
      const honey = form.querySelector('input[name="_honey"]');

      if (honey && honey.value) return;

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        feedback.style.color = "var(--accent)";
        feedback.textContent = "Please fill in your name, a valid email, and a short message.";
        return;
      }

      const subject = `Portfolio Inquiry from ${name}`;
      const mailtoUrl = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

      if (window.location.protocol === "file:") {
        feedback.style.color = "var(--emerald)";
        feedback.textContent = `Opening your email draft to ${portfolioData.contact.email} (direct AJAX sending activates automatically when hosted on Vercel/HTTP).`;
        showToast("Opening email draft...");
        window.location.href = mailtoUrl;
        form.reset();
        return;
      }

      const endpoint =
        portfolioData.contact.formEndpoint ||
        `https://formsubmit.co/ajax/${encodeURIComponent(portfolioData.contact.email)}`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      feedback.style.color = "var(--text-muted)";
      feedback.textContent = "Delivering your message...";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: subject,
            _replyto: email,
            _template: "table",
          }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.success !== true && result.success !== "true")) {
          throw new Error(result.message || "Delivery failed");
        }

        feedback.style.color = "var(--emerald)";
        feedback.textContent = `Message sent! Thank you, ${name} — Khizar will get back to you soon.`;
        showToast("Email sent successfully!");
        form.reset();
      } catch {
        feedback.style.color = "var(--accent)";
        feedback.textContent = "Could not send directly right now. ";
        const fallbackLink = el("a", "", `Email ${portfolioData.contact.email} directly →`);
        fallbackLink.href = mailtoUrl;
        feedback.append(fallbackLink);
        showToast("Use direct email link below");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
    });
  }

  function init() {
    renderIdentityAndHero();
    renderAbout();
    renderWorkSection();
    renderCreativeSamples();
    renderCredentials();
    renderContactAndFooter();

    initTheme();
    bindSpotlightCards();
    observeReveals();
    initScrollEffects();
    initInteractions();
  }

  init();
})();
