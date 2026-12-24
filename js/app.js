import {
  PROFILE,
  DOMAIN_SECTIONS,
  CAREER_DOMAINS,
  PROJECTS,
  SKILL_GROUPS,
  EXPERIENCE,
  PUBLICATION,
  CERTIFICATIONS,
} from "./data.js";

const DOMAIN_LABELS = {
  "ai-ml": "AI & ML",
  cybersecurity: "Cybersecurity",
  "software-dev": "Software Eng",
  "data-analytics": "Data Analytics",
};

const state = {
  domain: "all",
  tech: "all",
  query: "",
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
   Light / Dark Theme Toggle (per modern-web-guidance dark-mode-toggle)
   ========================================================================== */
function getMetaScheme() {
  return document.querySelector('meta[name="color-scheme"]');
}

function getEffectiveScheme() {
  const content = getMetaScheme()?.content || "light dark";
  if (content === "light" || content === "dark") return content;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function updateThemeAriaLabel() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const target = getEffectiveScheme() === "dark" ? "light" : "dark";
  btn.setAttribute("aria-label", `Switch to ${target} theme`);
  btn.setAttribute("title", `Switch to ${target} theme`);
}

function initThemeToggle(onSchemeChange) {
  const btn = document.getElementById("themeToggle");
  const osDark = window.matchMedia("(prefers-color-scheme: dark)");

  btn?.addEventListener("click", () => {
    const meta = getMetaScheme();
    if (!meta) return;
    const currentRendered = getEffectiveScheme();
    const target = currentRendered === "dark" ? "light" : "dark";
    const osScheme = osDark.matches ? "dark" : "light";

    // Only store when diverging from OS preference; otherwise revert to system
    try {
      if (target !== osScheme) {
        localStorage.setItem("color-scheme", target);
        meta.content = target;
      } else {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      }
    } catch {
      meta.content = target;
    }

    updateThemeAriaLabel();
    onSchemeChange?.();
  });

  osDark.addEventListener("change", () => {
    updateThemeAriaLabel();
    onSchemeChange?.();
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== "color-scheme") return;
    const meta = getMetaScheme();
    if (!meta) return;
    meta.content = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "light dark";
    updateThemeAriaLabel();
    onSchemeChange?.();
  });

  updateThemeAriaLabel();
}

/* ==========================================================================
   Top-layer <dialog> helpers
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
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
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
   Ambient Hero Network Canvas (theme-aware + reduced motion + pause toggle)
   ========================================================================== */
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  const toggleBtn = document.getElementById("motionToggle");
  if (!canvas || !canvas.getContext) return () => {};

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

    const count = Math.min(42, Math.max(18, Math.floor(width / 34)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: i % 5 === 0 ? 2.2 : 1.4,
      cyan: i % 3 === 0,
    }));
    drawFrame();
  }

  function drawFrame() {
    const isDark = getEffectiveScheme() === "dark";
    ctx.clearRect(0, 0, width, height);
    const maxDist = 148;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.28);
          ctx.strokeStyle = a.cyan
            ? isDark
              ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
              : `rgba(8, 145, 178, ${alpha.toFixed(3)})`
            : isDark
              ? `rgba(59, 130, 246, ${alpha.toFixed(3)})`
              : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.fillStyle = n.cyan
        ? isDark ? "rgba(34, 211, 238, 0.72)" : "rgba(8, 145, 178, 0.72)"
        : isDark ? "rgba(96, 165, 250, 0.68)" : "rgba(37, 99, 235, 0.7)";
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
  return drawFrame;
}

/* ==========================================================================
   Dedicated Four Domain-Specific Sections (canonical project references)
   ========================================================================== */
function renderDomainSections() {
  const stack = document.getElementById("domainsStack");
  const projectMap = new Map(PROJECTS.map((p) => [p.id, p]));

  stack.innerHTML = DOMAIN_SECTIONS.map((domain) => {
    const linkedProjects = domain.projectIds
      .map((id) => projectMap.get(id))
      .filter(Boolean);

    return `
      <article class="domain-module reveal" id="${esc(domain.sectionId)}" data-accent="${esc(domain.accent)}" aria-labelledby="title-${esc(domain.id)}">
        <div class="domain-module-head">
          <div>
            <div class="domain-module-title-row">
              <span class="track-num">${esc(domain.number)}</span>
              <h3 id="title-${esc(domain.id)}">${esc(domain.label)}</h3>
              <span class="tag ${domain.accent === "cyan" ? "tag-cyan" : "tag-accent"}">${linkedProjects.length} Canonical Project${linkedProjects.length !== 1 ? "s" : ""}</span>
            </div>
            <p class="domain-module-summary">${esc(domain.summary)}</p>
            <div class="domain-roles-row">
              ${domain.roles.map((r) => `<span class="tag">${esc(r)}</span>`).join("")}
            </div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-filter-domain="${esc(domain.id)}">
            Filter in Showcase →
          </button>
        </div>

        <div class="domain-skills-bar">
          <span class="mini-label">Verified Skills &amp; Technologies</span>
          <div class="chip-row">
            ${domain.skills.map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}
          </div>
        </div>

        <div>
          <span class="mini-label">Relevant Canonical Projects (Click for Full Technical Breakdown)</span>
          <div class="domain-projects-list">
            ${linkedProjects
              .map((p) => {
                const others = p.categories
                  .filter((c) => c !== domain.id)
                  .map((c) => DOMAIN_LABELS[c]);
                return `
                  <div class="domain-proj-card">
                    <div class="domain-proj-top">
                      <h4>${esc(p.name)}</h4>
                      <span class="tag">${esc(p.language)}</span>
                    </div>
                    <p>${esc(p.summary)}</p>
                    <div class="domain-proj-meta">
                      <span class="cross-domain-note">${
                        others.length > 0 ? `Also in: ${esc(others.join(", "))}` : esc(p.scope)
                      }</span>
                      <button type="button" class="text-link-btn" data-open-project="${esc(p.id)}">View details</button>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");

  stack.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });

  stack.querySelectorAll("[data-filter-domain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.domain = btn.dataset.filterDomain;
      state.tech = "all";
      state.query = "";
      document.getElementById("techSelect").value = "all";
      document.getElementById("projectSearch").value = "";
      updateFilterTabs();
      renderProjects();
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ==========================================================================
   Canonical Project Showcase & Filters
   ========================================================================== */
function getAllTechs() {
  const counts = new Map();
  PROJECTS.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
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
    const haystack = `${p.name} ${p.subtitle} ${p.summary} ${p.problem} ${p.objective} ${p.tech.join(" ")} ${p.scope}`.toLowerCase();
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
        <span class="media-kind">Architecture overview · no demo hosted</span>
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
  countEl.textContent = `Showing ${items.length} of ${PROJECTS.length} canonical repositories`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 1rem; color: var(--text); margin-block-end: 0.4rem;">No repositories match the current filter.</p>
        <p style="font-size: 0.86rem;">Clear your search keyword or switch back to All Domains.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const visibleTags = p.tech.slice(0, 5);
      const extraCount = p.tech.length - visibleTags.length;
      return `
        <article class="project-card" id="proj-${esc(p.id)}" data-domain="${esc(p.primaryCategory)}">
          ${renderMediaBlock(p)}

          <div class="project-header">
            <div class="project-cat-row">
              <span class="project-domain-tag">${esc(p.categories.map((c) => DOMAIN_LABELS[c]).join(" · "))}</span>
              <span class="project-date">${esc(p.updated)}</span>
            </div>
            <h3 class="project-title">${esc(p.name)}</h3>
            <p class="project-subtitle">${esc(p.subtitle)}</p>
          </div>

          <div class="project-body">
            <p class="project-desc">${esc(p.summary)}</p>
            <p class="project-spec-line"><strong>Objective:</strong> ${esc(p.objective)}</p>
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
            <button type="button" class="btn btn-secondary btn-sm" data-open-project="${esc(p.id)}">Technical Details</button>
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

/* ==========================================================================
   Canonical Project Details Modal (all 8 technical presentation fields)
   ========================================================================== */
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
  let mediaHtml = "";

  if (project.screenshots && project.screenshots.length > 0) {
    const first = project.screenshots[0];
    mediaHtml = `
      <div class="detail-block">
        <h2>Screenshots</h2>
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
      </div>
    `;
  } else {
    mediaHtml = `
      <div class="detail-block">
        <h2>Implementation Flow (No Screenshots / Hosted Demo)</h2>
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
    ${mediaHtml}
    <div class="detail-two-col">
      <div class="detail-callout">
        <div class="detail-block">
          <h2>Problem Statement</h2>
          <p>${esc(project.problem)}</p>
        </div>
      </div>
      <div class="detail-callout">
        <div class="detail-block">
          <h2>Objective</h2>
          <p>${esc(project.objective)}</p>
        </div>
      </div>
    </div>

    <div class="detail-block">
      <h2>Implementation Overview</h2>
      <p>${esc(project.implementation)}</p>
    </div>

    <div class="detail-block">
      <h2>Key Features</h2>
      <ul class="bullet-list">
        ${project.features.map((f) => `<li>${esc(f)}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-two-col">
      <div class="detail-callout is-results">
        <div class="detail-block">
          <h2>Verified Results</h2>
          <p>${esc(project.results)}</p>
        </div>
      </div>
      <div class="detail-callout is-limits">
        <div class="detail-block">
          <h2>Limitations</h2>
          <p>${esc(project.limitations)}</p>
        </div>
      </div>
    </div>

    <div class="detail-block">
      <h2>Technologies Actually Used</h2>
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
   Skills, Experience, Research, Certs & Resume Sheet
   ========================================================================== */
function renderSkills() {
  document.getElementById("skillsGrid").innerHTML = SKILL_GROUPS.map(
    (g) => `
      <div class="skill-group" data-accent="${esc(g.accent)}">
        <div class="skill-group-head">
          <h3>${esc(g.title)}</h3>
          <span class="skill-dot" aria-hidden="true"></span>
        </div>
        <div class="chip-row">
          ${g.items.map((item) => `<span class="skill-chip">${esc(item)}</span>`).join("")}
        </div>
      </div>
    `
  ).join("");
}

function renderExperience() {
  document.getElementById("experienceTimeline").innerHTML = EXPERIENCE.map(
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
  document.getElementById("publicationCard").innerHTML = `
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
  document.getElementById("certsGrid").innerHTML = CERTIFICATIONS.map(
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
  const flagship = PROJECTS.slice(0, 8);
  document.getElementById("resumeSheet").innerHTML = `
    <div>
      <strong style="font-family: var(--font-display); font-size: 1.24rem; display: block;">${esc(PROFILE.name)}</strong>
      <span style="font-size: 0.82rem; color: var(--accent-2); display: block; margin-block: 0.15rem;">${esc(PROFILE.identityLine)}</span>
      <span style="font-size: 0.81rem; color: var(--text-muted);">${esc(PROFILE.location)} · ${esc(PROFILE.email)} · github.com/${esc(PROFILE.githubHandle)} · linkedin.com/${esc(PROFILE.linkedinHandle)}</span>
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
      <h2>Core Projects (13 Active Repositories on GitHub)</h2>
      ${flagship
        .map(
          (p) => `<div class="resume-entry"><strong>${esc(p.name)} (${esc(p.categories.map((c) => DOMAIN_LABELS[c]).join(" / "))})</strong><span>${esc(p.summary)}</span></div>`
        )
        .join("")}
    </div>
    <div>
      <h2>Skills by Domain</h2>
      ${SKILL_GROUPS.map(
        (g) => `<div class="resume-entry"><strong>${esc(g.title)}</strong><span>${esc(g.items.join(", "))}</span></div>`
      ).join("")}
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
      <span style="font-size: 0.82rem; color: var(--text-secondary);">
        ${CERTIFICATIONS.map((c) => `${esc(c.title)} (${esc(c.issuer)})`).join(" · ")}
      </span>
    </div>
  `;
}

/* ==========================================================================
   Navigation, Scrollspy, Reveals & Contact
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const mobileDialog = document.getElementById("mobileNavDialog");

  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-scrolled", window.scrollY > 24),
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
  document.getElementById("sectionResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("mobileResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("printResumeBtn")?.addEventListener("click", () => window.print());

  const sections = [...document.querySelectorAll("main section[id]")].filter((s) => s.id !== "top");
  const navAnchors = [...document.querySelectorAll("#navLinks a")];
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
    { rootMargin: "-26% 0px -62% 0px", threshold: 0 }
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
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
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

function init() {
  document.getElementById("statProjects").textContent = String(PROJECTS.length);
  document.getElementById("statDomains").textContent = String(DOMAIN_SECTIONS.length);
  document.getElementById("statCerts").textContent = String(CERTIFICATIONS.length);

  setupDialogs();
  const redrawCanvas = initHeroCanvas();
  initThemeToggle(redrawCanvas);
  renderDomainSections();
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
}

init();
