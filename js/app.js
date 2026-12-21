import {
  PROFILE,
  CAREER_DOMAINS,
  PROJECTS,
  SKILL_GROUPS,
  EXPERIENCE,
  PUBLICATION,
  CERTIFICATIONS,
} from "./data.js";

const DOMAIN_LABELS = {
  cybersecurity: "Cybersecurity",
  "ai-ml": "AI & ML",
  "data-analytics": "Data Analytics",
  "software-dev": "Software Dev",
};

const state = {
  domain: "all",
  tech: "all",
  query: "",
  lens: "cybersecurity",
};

const esc = (str = "") =>
  String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);

/* ==========================================================================
   Toast
   ========================================================================== */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

/* ==========================================================================
   Top-layer <dialog> helpers (per modern-web-guidance)
   ========================================================================== */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function setupDialogs() {
  const dialogs = document.querySelectorAll("dialog");
  dialogs.forEach((dialog) => {
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });

    // Fallback for browsers without closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
      });
    }
  });

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      if (target) closeTopLayer(target);
    });
  });
}

/* ==========================================================================
   Hero Domain Lens Console
   ========================================================================== */
function renderLens() {
  const info = CAREER_DOMAINS.find((d) => d.id === state.lens) || CAREER_DOMAINS[1];
  const labelEl = document.getElementById("lensLabel");
  const summaryEl = document.getElementById("lensSummary");
  const rolesEl = document.getElementById("lensRoles");
  const jumpText = document.getElementById("lensJumpText");

  document.querySelectorAll(".lens-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lens === state.lens));
  });

  labelEl.textContent = info.label;
  summaryEl.textContent = info.summary;
  rolesEl.innerHTML = info.roles.map((r) => `<span>${esc(r)}</span>`).join("");
  jumpText.textContent = `Filter projects by ${info.shortLabel}`;
}

function initLens() {
  document.querySelectorAll(".lens-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lens = btn.dataset.lens;
      renderLens();
    });
  });

  document.getElementById("lensJumpBtn")?.addEventListener("click", () => {
    state.domain = state.lens;
    state.tech = "all";
    document.getElementById("techSelect").value = "all";
    updateFilterTabs();
    renderProjects();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  });

  renderLens();
}

/* ==========================================================================
   Ambient Hero Network Canvas (respects reduced motion + pause toggle)
   ========================================================================== */
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  const toggleBtn = document.getElementById("motionToggle");
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d");
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isPaused = reducedQuery.matches;
  let rafId = null;
  let width = 0;
  let height = 0;
  let nodes = [];

  const updateToggleUI = () => {
    if (!toggleBtn) return;
    toggleBtn.textContent = isPaused ? "Paused" : "Live Grid";
    toggleBtn.setAttribute(
      "aria-label",
      isPaused ? "Resume ambient background motion" : "Pause ambient background motion"
    );
  };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(44, Math.max(18, Math.floor(width / 34)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: i % 5 === 0 ? 2.2 : 1.4,
      cyan: i % 3 === 0,
    }));
    drawFrame();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const maxDist = 148;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.22;
          ctx.strokeStyle = a.cyan
            ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            : `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.fillStyle = n.cyan ? "rgba(34, 211, 238, 0.72)" : "rgba(96, 165, 250, 0.68)";
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function step() {
    if (isPaused || document.hidden) {
      rafId = null;
      return;
    }
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }
    drawFrame();
    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!isPaused && !document.hidden && !rafId) {
      rafId = requestAnimationFrame(step);
    }
  }

  toggleBtn?.addEventListener("click", () => {
    isPaused = !isPaused;
    updateToggleUI();
    if (isPaused && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      start();
    }
  });

  reducedQuery.addEventListener("change", (e) => {
    isPaused = e.matches;
    updateToggleUI();
    if (isPaused && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      start();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      start();
    }
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 160);
  });

  updateToggleUI();
  resize();
  start();
}

/* ==========================================================================
   Projects Showcase & Filters
   ========================================================================== */
function getAllTechs() {
  const counts = new Map();
  PROJECTS.forEach((p) => {
    p.tech.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

function countByDomain(domainId) {
  if (domainId === "all") return PROJECTS.length;
  return PROJECTS.filter((p) => p.categories.includes(domainId)).length;
}

function buildFilterControls() {
  const tabsEl = document.getElementById("domainTabs");
  tabsEl.innerHTML = CAREER_DOMAINS.map(
    (d) => `
      <button type="button" class="filter-tab" role="tab" data-domain="${esc(d.id)}" aria-selected="${d.id === state.domain}">
        <span>${esc(d.shortLabel)}</span>
        <span class="tab-count">${countByDomain(d.id)}</span>
      </button>
    `
  ).join("");

  tabsEl.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.domain = tab.dataset.domain;
      updateFilterTabs();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      renderProjects();
    });
  });

  const techSelect = document.getElementById("techSelect");
  getAllTechs().forEach((tech) => {
    const opt = document.createElement("option");
    opt.value = tech;
    opt.textContent = tech;
    techSelect.appendChild(opt);
  });

  techSelect.addEventListener("change", () => {
    state.tech = techSelect.value;
    renderProjects();
  });

  const searchInput = document.getElementById("projectSearch");
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value.trim().toLowerCase();
    renderProjects();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.domain = "all";
    state.tech = "all";
    state.query = "";
    techSelect.value = "all";
    searchInput.value = "";
    updateFilterTabs();
    renderProjects();
  });
}

function updateFilterTabs() {
  document.querySelectorAll("#domainTabs .filter-tab").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.domain === state.domain));
  });
}

function getFilteredProjects() {
  return PROJECTS.filter((p) => {
    const matchDomain = state.domain === "all" || p.categories.includes(state.domain);
    const matchTech = state.tech === "all" || p.tech.includes(state.tech);
    const haystack = `${p.name} ${p.subtitle} ${p.summary} ${p.tech.join(" ")} ${p.scope}`.toLowerCase();
    const matchQuery = !state.query || haystack.includes(state.query);
    return matchDomain && matchTech && matchQuery;
  });
}

function renderMediaBlock(project) {
  if (project.screenshots && project.screenshots.length > 0) {
    const shot = project.screenshots[0];
    return `
      <div class="project-media">
        <img src="${esc(shot.src)}" alt="${esc(shot.alt)}" loading="lazy" decoding="async">
        <div class="media-scrim" aria-hidden="true"></div>
        <span class="media-badge">${esc(project.scope)}</span>
        <span class="media-kind">${project.screenshots.length} screenshot${project.screenshots.length > 1 ? "s" : ""}</span>
      </div>
    `;
  }

  const flow = (project.architecture || []).slice(0, 5);
  return `
    <div class="project-media">
      <div class="arch-preview" aria-label="Architecture workflow overview">
        <span class="media-badge">${esc(project.scope)}</span>
        <div class="arch-preview-nodes">
          ${flow
            .map(
              (node, idx) =>
                `<span class="arch-node">${esc(node)}</span>${
                  idx < flow.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : ""
                }`
            )
            .join("")}
        </div>
        <span class="media-kind">Architecture overview</span>
      </div>
    </div>
  `;
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const countEl = document.getElementById("resultsCount");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const items = getFilteredProjects();

  const isFiltered = state.domain !== "all" || state.tech !== "all" || state.query !== "";
  resetBtn.hidden = !isFiltered;
  countEl.textContent = `Showing ${items.length} of ${PROJECTS.length} repositories`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 1rem; color: var(--text); margin-block-end: 0.4rem;">No repositories match the current filter.</p>
        <p style="font-size: 0.86rem;">Try clearing your search keyword or switching to All Domains.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const visibleTags = p.tech.slice(0, 5);
      const extraCount = p.tech.length - visibleTags.length;
      return `
        <article class="project-card" data-domain="${esc(p.primaryCategory)}">
          ${renderMediaBlock(p)}

          <div class="project-header">
            <div class="project-cat-row">
              <span class="project-domain-tag">${esc(DOMAIN_LABELS[p.primaryCategory] || p.primaryCategory)}</span>
              <span class="project-date">${esc(p.updated)}</span>
            </div>
            <h3 class="project-title">${esc(p.name)}</h3>
            <p class="project-subtitle">${esc(p.subtitle)}</p>
          </div>

          <div class="project-body">
            <p class="project-desc">${esc(p.summary)}</p>
            ${
              p.metricsHighlight
                ? `<span class="project-highlight">${esc(p.metricsHighlight)}</span>`
                : ""
            }
          </div>

          <div class="project-tags">
            ${visibleTags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            ${extraCount > 0 ? `<span class="tag">+${extraCount}</span>` : ""}
          </div>

          <div class="project-footer">
            <button type="button" class="btn btn-secondary btn-sm" data-open-project="${esc(p.id)}">Details</button>
            <a class="btn btn-ghost btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View ${esc(p.name)} on GitHub">
              <span>GitHub</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const dialog = document.getElementById("projectDialog");
  document.getElementById("projectDialogMeta").textContent = project.categories
    .map((c) => DOMAIN_LABELS[c] || c)
    .join(" · ");
  document.getElementById("projectDialogTitle").textContent = project.name;
  document.getElementById("projectDialogSubtitle").textContent = project.subtitle;
  document.getElementById("projectDialogScope").textContent = `${project.scope} · Updated ${project.updated} · ${project.language}`;
  document.getElementById("projectDialogRepoLink").href = project.repoUrl;

  const body = document.getElementById("projectDialogBody");
  let galleryHtml = "";

  if (project.screenshots && project.screenshots.length > 0) {
    const first = project.screenshots[0];
    galleryHtml = `
      <div class="dialog-gallery">
        <div class="gallery-main">
          <img id="galleryActiveImg" src="${esc(first.src)}" alt="${esc(first.alt)}">
        </div>
        <div class="gallery-caption" id="galleryActiveCaption">${esc(first.caption)}</div>
        ${
          project.screenshots.length > 1
            ? `<div class="gallery-thumbs">
                ${project.screenshots
                  .map(
                    (s, idx) =>
                      `<button type="button" class="gallery-thumb" data-shot-idx="${idx}" aria-pressed="${idx === 0}">${esc(s.caption)}</button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
    `;
  } else {
    galleryHtml = `
      <div class="detail-block">
        <h2>System Pipeline / Architecture</h2>
        <div class="detail-arch-row">
          ${project.architecture
            .map(
              (node, idx) =>
                `<span class="arch-node">${esc(node)}</span>${
                  idx < project.architecture.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : ""
                }`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  body.innerHTML = `
    ${galleryHtml}
    <div class="detail-block">
      <h2>Overview &amp; Problem Statement</h2>
      <p style="margin-block-end: 0.55rem;">${esc(project.summary)}</p>
      <p style="color: var(--text-muted);">${esc(project.problem)}</p>
    </div>
    ${
      project.metricsHighlight
        ? `<div class="detail-block"><h2>Verified Highlight</h2><p style="color: #a5f3fc; font-family: var(--font-mono); font-size: 0.84rem;">${esc(project.metricsHighlight)}</p></div>`
        : ""
    }
    <div class="detail-block">
      <h2>Key Features</h2>
      <ul class="bullet-list">
        ${project.features.map((f) => `<li>${esc(f)}</li>`).join("")}
      </ul>
    </div>
    <div class="detail-block">
      <h2>Implementation Details</h2>
      <p>${esc(project.implementation)}</p>
    </div>
    <div class="detail-block">
      <h2>Technologies Used</h2>
      <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
        ${project.tech.map((t) => `<span class="tag tag-accent">${esc(t)}</span>`).join("")}
      </div>
    </div>
  `;

  body.querySelectorAll("[data-shot-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.shotIdx);
      const shot = project.screenshots[idx];
      if (!shot) return;
      document.getElementById("galleryActiveImg").src = shot.src;
      document.getElementById("galleryActiveImg").alt = shot.alt;
      document.getElementById("galleryActiveCaption").textContent = shot.caption;
      body.querySelectorAll("[data-shot-idx]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
    });
  });

  dialog.showModal();
}

/* ==========================================================================
   Static Content Sections (Skills, Experience, Research, Certs, Resume)
   ========================================================================== */
function renderSkills() {
  const el = document.getElementById("skillsGrid");
  el.innerHTML = SKILL_GROUPS.map(
    (g) => `
      <div class="skill-group" data-accent="${esc(g.accent)}">
        <div class="skill-group-head">
          <h3>${esc(g.title)}</h3>
          <span class="skill-dot" aria-hidden="true"></span>
        </div>
        <div class="skill-list">
          ${g.items.map((item) => `<span class="skill-chip">${esc(item)}</span>`).join("")}
        </div>
      </div>
    `
  ).join("");
}

function renderExperience() {
  const el = document.getElementById("experienceTimeline");
  el.innerHTML = EXPERIENCE.map(
    (exp) => `
      <article class="timeline-item">
        <div class="timeline-top">
          <h3 class="timeline-role">${esc(exp.role)}</h3>
          <span class="timeline-period">${esc(exp.period)}</span>
        </div>
        <div class="timeline-org">
          <strong>${esc(exp.org)}</strong>
          <span class="tag tag-accent">${esc(exp.domain)}</span>
        </div>
        <p class="timeline-desc">${esc(exp.summary)}</p>
        <ul class="bullet-list">
          ${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </article>
    `
  ).join("");
}

function renderPublication() {
  const el = document.getElementById("publicationCard");
  el.innerHTML = `
    <div class="pub-meta-top">
      <span class="tag tag-accent">Journal Publication · ${esc(PUBLICATION.year)}</span>
      <span class="tag">${esc(PUBLICATION.volume)}</span>
      ${PUBLICATION.domains.map((d) => `<span class="tag">${esc(d)}</span>`).join("")}
    </div>
    <h3 class="pub-title">“${esc(PUBLICATION.title)}”</h3>
    <div class="pub-journal">${esc(PUBLICATION.journal)}</div>
    <p class="pub-summary">${esc(PUBLICATION.summary)}</p>
    <p class="pub-footer-note">${esc(PUBLICATION.note)}</p>
  `;
}

function renderCertifications() {
  const el = document.getElementById("certsGrid");
  el.innerHTML = CERTIFICATIONS.map(
    (c) => `
      <article class="cert-card">
        <div class="cert-top">
          <span class="cert-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
          </span>
          <span class="tag">${esc(c.category)}</span>
        </div>
        <h3 class="cert-title">${esc(c.title)}</h3>
        <p class="cert-issuer">${esc(c.issuer)}</p>
      </article>
    `
  ).join("");
}

function renderResumeSheet() {
  const sheet = document.getElementById("resumeSheet");
  const flagship = PROJECTS.slice(0, 6);
  sheet.innerHTML = `
    <div>
      <strong style="font-family: var(--font-display); font-size: 1.25rem; display: block;">${esc(PROFILE.name)}</strong>
      <span style="font-size: 0.84rem; color: var(--text-muted);">${esc(PROFILE.location)} · ${esc(PROFILE.email)} · github.com/${esc(PROFILE.githubHandle)} · linkedin.com/${esc(PROFILE.linkedinHandle)}</span>
    </div>
    <div>
      <h2>Education</h2>
      <div class="resume-entry">
        <strong>${esc(PROFILE.degree)} (${esc(PROFILE.specialization)})</strong>
        <span>${esc(PROFILE.institution)} · CGPA: ${esc(PROFILE.cgpa)}</span>
      </div>
    </div>
    <div>
      <h2>Experience</h2>
      ${EXPERIENCE.map(
        (e) => `<div class="resume-entry"><strong>${esc(e.role)} — ${esc(e.org)}</strong><span>${esc(e.period)} · ${esc(e.summary)}</span></div>`
      ).join("")}
    </div>
    <div>
      <h2>Selected Projects (13 Total on GitHub)</h2>
      ${flagship
        .map(
          (p) => `<div class="resume-entry"><strong>${esc(p.name)} (${esc(DOMAIN_LABELS[p.primaryCategory])})</strong><span>${esc(p.summary)}</span></div>`
        )
        .join("")}
    </div>
    <div>
      <h2>Research Publication</h2>
      <div class="resume-entry">
        <strong>${esc(PUBLICATION.title)}</strong>
        <span>${esc(PUBLICATION.journal)}, ${esc(PUBLICATION.volume)}, ${esc(PUBLICATION.year)}</span>
      </div>
    </div>
    <div>
      <h2>Certifications</h2>
      <span style="font-size: 0.84rem; color: var(--text-secondary);">
        ${CERTIFICATIONS.map((c) => `${esc(c.title)} (${esc(c.issuer)})`).join(" · ")}
      </span>
    </div>
  `;
}

/* ==========================================================================
   Navigation, Scrollspy, Reveals, Copy & Contact Composer
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const mobileDialog = document.getElementById("mobileNavDialog");

  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  document.getElementById("menuToggle")?.addEventListener("click", () => {
    mobileDialog?.showModal();
  });

  document.querySelectorAll("#mobileNavLinks a").forEach((link) => {
    link.addEventListener("click", () => closeTopLayer(mobileDialog));
  });

  const resumeDialog = document.getElementById("resumeDialog");
  const openResume = () => {
    if (mobileDialog?.open) mobileDialog.close();
    resumeDialog?.showModal();
  };
  document.getElementById("navResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("heroResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("mobileResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("printResumeBtn")?.addEventListener("click", () => window.print());

  // Scrollspy active link highlight
  const sections = [...document.querySelectorAll("main section[id]")].filter((s) => s.id !== "top");
  const navAnchors = [...document.querySelectorAll("#navLinks a, #mobileNavLinks a")];

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navAnchors.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-28% 0px -60% 0px", threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));
}

function initReveals() {
  const reveals = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
}

function initContact() {
  document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(PROFILE.email);
    }
  });

  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const topic = document.getElementById("roleTrack").value;
    const msg = document.getElementById("messageBody").value.trim();
    const subject = encodeURIComponent(`${topic} — from ${name}`);
    const body = encodeURIComponent(`Hi Sai Sreeja,\n\n${msg}\n\nBest regards,\n${name}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
function init() {
  document.getElementById("statProjects").textContent = String(PROJECTS.length);
  document.getElementById("statDomains").textContent = String(PROFILE.stats.careerDomains);
  document.getElementById("statCerts").textContent = String(CERTIFICATIONS.length);

  setupDialogs();
  initLens();
  buildFilterControls();
  renderProjects();
  renderSkills();
  renderExperience();
  renderPublication();
  renderCertifications();
  renderResumeSheet();
  initNavigation();
  initReveals();
  initContact();
  initHeroCanvas();
}

init();
