import "./styles.css";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import githubMetaRaw from "./data/github-meta.json";
import type { GithubMetaMap, GithubRepoMeta, Project } from "./types";

const DEFAULT_TITLE = "Francisco Castro — Systems & Data Analyst";
const githubMeta = githubMetaRaw as GithubMetaMap;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function externalLink(href: string, label: string, className?: string): HTMLAnchorElement {
  const a = el("a", className, label);
  a.href = href;
  a.target = "_blank";
  a.rel = "noreferrer";
  return a;
}

function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/* Theme toggle */
const themeToggle = document.getElementById("theme-toggle") as HTMLButtonElement | null;

function isDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark");
}

function syncThemeLabel(): void {
  if (!themeToggle) return;
  themeToggle.textContent = isDarkTheme() ? "theme: dark" : "theme: light";
}

function toggleTheme(): "light" | "dark" {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  } catch {
    // ignore storage failures in restricted contexts
  }
  syncThemeLabel();
  return isDark ? "dark" : "light";
}

syncThemeLabel();
themeToggle?.addEventListener("click", () => {
  toggleTheme();
});

/* Copy helpers */
async function copyText(text: string): Promise<boolean> {
  if (!navigator.clipboard) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function attachCopyHandler(button: HTMLElement, getText: () => string): void {
  button.addEventListener("click", () => {
    const text = getText();
    void copyText(text).then((ok) => {
      button.textContent = ok ? "copied" : "unsupported";
      if (ok) button.setAttribute("data-copied", "true");
      window.setTimeout(() => {
        button.textContent = "copy";
        button.removeAttribute("data-copied");
      }, 1600);
    });
  });
}

document.querySelectorAll<HTMLElement>("[data-copy-target]").forEach((btn) => {
  const targetId = btn.getAttribute("data-copy-target");
  if (!targetId) return;
  attachCopyHandler(btn, () => {
    const target = document.getElementById(targetId);
    return target?.textContent?.trim() ?? "";
  });
});

/* Live GitHub metadata resolution */
interface ResolvedProjectMeta {
  version: string;
  license: string;
  stars: number | null;
  forks: number | null;
  pushedDate: string | null;
  latestUrl: string | null;
  htmlUrl: string | null;
  raw: GithubRepoMeta | undefined;
}

function resolveProjectMeta(project: Project): ResolvedProjectMeta {
  const meta = project.repo ? githubMeta[project.repo] : undefined;
  return {
    version: meta?.latestTag ?? project.version,
    license: meta?.license ?? project.license,
    stars: meta ? meta.stars : null,
    forks: meta ? meta.forks : null,
    pushedDate: meta?.pushedAt ? meta.pushedAt.slice(0, 10) : null,
    latestUrl: meta?.latestUrl ?? null,
    htmlUrl: meta?.htmlUrl ?? null,
    raw: meta
  };
}

function formatProjectMetaLine(project: Project, resolved: ResolvedProjectMeta): string {
  return [
    resolved.version,
    project.language,
    resolved.license,
    resolved.stars !== null ? `${resolved.stars}★` : null,
    resolved.pushedDate ? `updated ${resolved.pushedDate}` : null,
    project.status
  ]
    .filter(Boolean)
    .join(" · ");
}

function resolveProjectLinks(project: Project, resolved: ResolvedProjectMeta) {
  return project.links.map((link) => {
    if (link.label.startsWith("release") && resolved.latestUrl) {
      return {
        label: `release ${resolved.version}`,
        href: resolved.latestUrl
      };
    }
    return link;
  });
}

/* Hero */
const headlineEl = document.getElementById("hero-headline");
const locEl = document.getElementById("hero-location");
const handleEl = document.getElementById("hero-handle");
const cmdEl = document.getElementById("hero-cmd-text");
const bioEl = document.getElementById("hero-bio");
const heroOpenToEl = document.getElementById("hero-open-to");
const heroEmailEl = document.getElementById("hero-email-link") as HTMLAnchorElement | null;

if (headlineEl) headlineEl.textContent = profile.headline;
if (locEl) locEl.textContent = profile.location;
if (handleEl) handleEl.textContent = `@${profile.handle}`;
if (cmdEl) cmdEl.textContent = profile.quickCmd;
if (heroEmailEl) {
  heroEmailEl.textContent = profile.email;
  heroEmailEl.href = `mailto:${profile.email}`;
}

if (bioEl) {
  profile.bio.forEach((paragraph) => {
    bioEl.appendChild(el("p", undefined, paragraph));
  });
}

if (heroOpenToEl && profile.openTo.length > 0) {
  heroOpenToEl.appendChild(el("span", "hero-open-label", "open to:"));
  heroOpenToEl.appendChild(el("span", undefined, profile.openTo.join(" · ")));
}

/* Routing: Home vs ?project=<slug> deep-dive */
const homeView = document.getElementById("home-view");
const detailView = document.getElementById("project-detail-view");

function getActiveProjectSlug(): string | null {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project")?.trim();
  return slug ? slug : null;
}

function buildInstallBox(project: Project): HTMLElement {
  const box = el("div", "project-box");
  box.appendChild(el("span", "project-box-label", project.installLabel ?? "install"));

  if (project.installCmd) {
    const cmd = project.installCmd;
    const cmdBar = el("div", "cmd-bar");
    const code = el("code");
    code.appendChild(el("span", "cmd-prompt", "$"));
    code.appendChild(el("span", undefined, cmd));
    cmdBar.appendChild(code);

    const copyBtn = el("button", "copy-btn", "copy");
    copyBtn.type = "button";
    attachCopyHandler(copyBtn, () => cmd);
    cmdBar.appendChild(copyBtn);
    box.appendChild(cmdBar);
  }

  if (project.installNote) {
    box.appendChild(el("p", "project-meta", project.installNote));
  }

  return box;
}

function buildPreviewBox(previewLines: string[]): HTMLElement {
  const previewBox = el("div", "project-box");
  previewBox.appendChild(el("span", "project-box-label", "session preview"));
  previewBox.appendChild(el("pre", "code-block", previewLines.join("\n")));
  return previewBox;
}

function renderProjectDetail(slug: string): void {
  if (!detailView) return;
  detailView.textContent = "";

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    document.title = `Project not found — ${profile.name}`;
    const band = el("section", "band");
    const inner = el("div", "band-inner");

    const crumb = el("div", "detail-crumb");
    const backLink = el("a", "detail-back", "← back to portfolio");
    backLink.href = window.location.pathname;
    backLink.addEventListener("click", (e) => {
      if (!isPlainLeftClick(e)) return;
      e.preventDefault();
      navigateHome();
    });
    crumb.appendChild(backLink);
    crumb.appendChild(el("span", "section-meta", `projects / ${slug}`));
    inner.appendChild(crumb);

    inner.appendChild(el("h1", "hero-title", `Project "${slug}" not found`));
    inner.appendChild(
      el("p", "project-summary", "No matching project entry exists in src/data/projects.ts.")
    );
    band.appendChild(inner);
    detailView.appendChild(band);
    return;
  }

  const resolved = resolveProjectMeta(project);
  document.title = `${project.name} — ${profile.name}`;

  /* Band 1: Header & overview */
  const headBand = el("section", "band");
  const headInner = el("div", "band-inner");

  const crumb = el("div", "detail-crumb");
  const backLink = el("a", "detail-back", "← back to portfolio");
  backLink.href = window.location.pathname;
  backLink.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigateHome("projects");
  });
  crumb.appendChild(backLink);
  crumb.appendChild(el("span", "section-meta", `projects / ${project.slug}`));
  headInner.appendChild(crumb);

  const kicker = el("div", "hero-kicker");
  kicker.appendChild(el("span", "status-dot"));
  kicker.appendChild(el("strong", undefined, resolved.version));
  kicker.appendChild(el("span", undefined, "·"));
  kicker.appendChild(el("span", undefined, project.language));
  kicker.appendChild(el("span", undefined, "·"));
  kicker.appendChild(el("span", undefined, resolved.license));
  if (resolved.stars !== null) {
    kicker.appendChild(el("span", undefined, "·"));
    kicker.appendChild(el("span", undefined, `${resolved.stars}★`));
  }
  if (resolved.pushedDate) {
    kicker.appendChild(el("span", undefined, "·"));
    kicker.appendChild(el("span", undefined, `pushed ${resolved.pushedDate}`));
  }
  kicker.appendChild(el("span", undefined, "·"));
  kicker.appendChild(el("span", undefined, project.status));
  headInner.appendChild(kicker);

  headInner.appendChild(el("h1", "hero-title", project.name));
  headInner.appendChild(el("p", "detail-tagline", project.tagline));
  headInner.appendChild(
    el("p", "detail-overview", project.deepDive?.overview ?? project.summary)
  );

  const resolvedLinks = resolveProjectLinks(project, resolved);
  if (resolvedLinks.length > 0) {
    const linksRow = el("div", "hero-actions");
    resolvedLinks.forEach((link, idx) => {
      const a = externalLink(
        link.href,
        link.label,
        idx === 0 ? "btn-primary" : "btn-secondary"
      );
      linksRow.appendChild(a);
    });
    headInner.appendChild(linksRow);
  }

  headBand.appendChild(headInner);
  detailView.appendChild(headBand);

  /* Band 2: Stack / Specs & Install / Preview */
  if (
    (project.deepDive && project.deepDive.stack.length > 0) ||
    project.installCmd ||
    project.previewLines
  ) {
    const specBand = el("section", "band");
    const specInner = el("div", "band-inner");

    const specHead = el("div", "section-head");
    const specTitle = el("h2", "section-title");
    specTitle.appendChild(el("span", "section-index", "01"));
    specTitle.appendChild(el("span", undefined, "Specifications & Quickstart"));
    specHead.appendChild(specTitle);
    if (project.repo) {
      specHead.appendChild(el("span", "section-meta", project.repo));
    }
    specInner.appendChild(specHead);

    if (project.deepDive && project.deepDive.stack.length > 0) {
      const stackGrid = el("div", "stack-grid");
      project.deepDive.stack.forEach((row) => {
        const cell = el("div", "stack-cell");
        cell.appendChild(el("span", "stack-label", row.label));
        cell.appendChild(el("span", "stack-value", row.value));
        stackGrid.appendChild(cell);
      });
      specInner.appendChild(stackGrid);
    }

    if (project.installCmd || project.installNote || project.previewLines) {
      const boxes = el("div", "detail-boxes");
      if (project.installCmd || project.installNote) {
        boxes.appendChild(buildInstallBox(project));
      }
      if (project.previewLines && project.previewLines.length > 0) {
        boxes.appendChild(buildPreviewBox(project.previewLines));
      }
      specInner.appendChild(boxes);
    }

    specBand.appendChild(specInner);
    detailView.appendChild(specBand);
  }

  /* Band 3: Architecture notes */
  if (project.deepDive && project.deepDive.sections.length > 0) {
    const archBand = el("section", "band");
    const archInner = el("div", "band-inner");

    const archHead = el("div", "section-head");
    const archTitle = el("h2", "section-title");
    archTitle.appendChild(el("span", "section-index", "02"));
    archTitle.appendChild(el("span", undefined, "Architecture & Design"));
    archHead.appendChild(archTitle);
    archHead.appendChild(
      el("span", "section-meta", `${project.deepDive.sections.length} notes`)
    );
    archInner.appendChild(archHead);

    const sectionsWrap = el("div", "detail-sections");
    project.deepDive.sections.forEach((sec) => {
      const article = el("article", "detail-section");
      article.appendChild(el("h3", "detail-section-title", sec.title));

      sec.body.forEach((para) => {
        article.appendChild(el("p", "detail-section-body", para));
      });

      if (sec.bullets && sec.bullets.length > 0) {
        const ul = el("ul", "detail-bullets");
        sec.bullets.forEach((item) => {
          ul.appendChild(el("li", undefined, item));
        });
        article.appendChild(ul);
      }

      if (sec.code) {
        article.appendChild(el("pre", "code-block", sec.code));
      }

      sectionsWrap.appendChild(article);
    });

    archInner.appendChild(sectionsWrap);
    archBand.appendChild(archInner);
    detailView.appendChild(archBand);
  }

  /* Band 4: Highlights & bottom return */
  const capBand = el("section", "band");
  const capInner = el("div", "band-inner");

  const capHead = el("div", "section-head");
  const capTitle = el("h2", "section-title");
  capTitle.appendChild(el("span", "section-index", "03"));
  capTitle.appendChild(el("span", undefined, "Capabilities"));
  capHead.appendChild(capTitle);
  capInner.appendChild(capHead);

  if (project.highlights.length > 0) {
    const ul = el("ul", "project-highlights");
    project.highlights.forEach((item) => {
      ul.appendChild(el("li", undefined, item));
    });
    capInner.appendChild(ul);
  }

  const returnRow = el("div", "detail-return");
  const bottomBack = el("a", "btn-secondary", "← back to all projects");
  bottomBack.href = `${window.location.pathname}#projects`;
  bottomBack.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigateHome("projects");
  });
  returnRow.appendChild(bottomBack);
  capInner.appendChild(returnRow);

  capBand.appendChild(capInner);
  detailView.appendChild(capBand);
}

function syncRouteView(scrollTarget?: string): void {
  const slug = getActiveProjectSlug();

  if (slug) {
    if (homeView) homeView.hidden = true;
    if (detailView) {
      detailView.hidden = false;
      renderProjectDetail(slug);
    }
    window.scrollTo(0, 0);
    return;
  }

  if (detailView) {
    detailView.hidden = true;
    detailView.textContent = "";
  }
  if (homeView) homeView.hidden = false;
  document.title = DEFAULT_TITLE;

  if (scrollTarget) {
    const target = document.getElementById(scrollTarget);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }
}

function navigateToProject(slug: string): void {
  const url = `${window.location.pathname}?project=${encodeURIComponent(slug)}`;
  window.history.pushState({ project: slug }, "", url);
  syncRouteView();
}

function navigateHome(sectionId?: string): void {
  const url = sectionId
    ? `${window.location.pathname}#${sectionId}`
    : window.location.pathname;
  window.history.pushState({ sectionId: sectionId ?? null }, "", url);
  if (sectionId) {
    syncRouteView(sectionId);
  } else {
    syncRouteView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

window.addEventListener("popstate", () => {
  const hash = window.location.hash.replace(/^#/, "");
  syncRouteView(hash || undefined);
});

document.querySelectorAll<HTMLAnchorElement>("[data-nav-home]").forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    if (!getActiveProjectSlug()) return;
    e.preventDefault();
    navigateHome();
  });
});

document.querySelectorAll<HTMLAnchorElement>("[data-nav-section]").forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    const section = anchor.getAttribute("data-nav-section");
    if (!section) return;
    if (getActiveProjectSlug()) {
      e.preventDefault();
      navigateHome(section);
    }
  });
});

document.querySelectorAll<HTMLAnchorElement>("[data-project-slug]").forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    const slug = anchor.getAttribute("data-project-slug");
    if (!slug) return;
    e.preventDefault();
    navigateToProject(slug);
  });
});

/* Projects Grid */
const projectsGrid = document.getElementById("projects-grid");
const projectsMeta = document.getElementById("projects-meta");

if (projectsMeta) {
  const noun = projects.length === 1 ? "project" : "projects";
  projectsMeta.textContent = `${projects.length} ${noun} · live GitHub metadata`;
}

if (projectsGrid) {
  projects.forEach((project) => {
    const resolved = resolveProjectMeta(project);
    const card = el("article", `project-card${project.featured ? " featured" : ""}`);

    const main = el("div", "project-main");
    const top = el("div", "project-top");

    if (project.deepDive) {
      const heading = el("h3", "project-name");
      const titleLink = el("a", "project-title-link", project.name);
      titleLink.href = `?project=${encodeURIComponent(project.slug)}`;
      titleLink.addEventListener("click", (e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        navigateToProject(project.slug);
      });
      heading.appendChild(titleLink);
      top.appendChild(heading);
    } else {
      top.appendChild(el("h3", "project-name", project.name));
    }

    top.appendChild(el("span", "project-meta", formatProjectMetaLine(project, resolved)));
    main.appendChild(top);

    if (project.tagline) {
      main.appendChild(el("p", "project-tagline", project.tagline));
    }
    if (project.summary) {
      main.appendChild(el("p", "project-summary", project.summary));
    }
    if (project.highlights.length > 0) {
      const ul = el("ul", "project-highlights");
      project.highlights.forEach((item) => {
        ul.appendChild(el("li", undefined, item));
      });
      main.appendChild(ul);
    }

    const linksRow = el("div", "project-links");
    if (project.deepDive) {
      const diveLink = el("a", "project-deep-link", "deep dive →");
      diveLink.href = `?project=${encodeURIComponent(project.slug)}`;
      diveLink.addEventListener("click", (e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        navigateToProject(project.slug);
      });
      linksRow.appendChild(diveLink);
    }

    resolveProjectLinks(project, resolved).forEach((link) => {
      linksRow.appendChild(externalLink(link.href, link.label));
    });

    if (linksRow.childElementCount > 0) {
      main.appendChild(linksRow);
    }

    card.appendChild(main);

    if (project.installCmd || project.installNote || project.previewLines) {
      const side = el("div", "project-side");

      if (project.installCmd || project.installNote) {
        side.appendChild(buildInstallBox(project));
      }

      if (project.previewLines && project.previewLines.length > 0) {
        side.appendChild(buildPreviewBox(project.previewLines));
      }

      card.appendChild(side);
    }

    projectsGrid.appendChild(card);
  });
}

/* Experience */
const expLedger = document.getElementById("experience-ledger");
if (expLedger) {
  profile.experience.forEach((item) => {
    const row = el("article", "ledger-row");

    const periodCol = el("div", "ledger-period", item.period);
    if (item.location) {
      periodCol.appendChild(el("span", "ledger-location", item.location));
    }

    const roleCol = el("div");
    roleCol.appendChild(el("h3", "ledger-role", item.role));
    roleCol.appendChild(el("span", "ledger-org", item.org));

    const descCol = el("p", "ledger-desc", item.description);

    row.appendChild(periodCol);
    row.appendChild(roleCol);
    row.appendChild(descCol);
    expLedger.appendChild(row);
  });
}

/* Skills & Languages */
const skillsMatrix = document.getElementById("skills-matrix");
if (skillsMatrix) {
  profile.skillGroups.forEach((group) => {
    const cell = el("div", "matrix-cell");
    cell.appendChild(el("h3", "matrix-title", group.title));
    const ul = el("ul", "matrix-list");
    group.items.forEach((skill) => {
      ul.appendChild(el("li", undefined, skill));
    });
    cell.appendChild(ul);
    skillsMatrix.appendChild(cell);
  });
}

const languagesRow = document.getElementById("languages-row");
if (languagesRow) {
  profile.languages.forEach((lang) => {
    const cell = el("div", "matrix-cell");
    const row = el("div", "pane-item-head");
    row.appendChild(el("span", "matrix-title", lang.name));
    row.appendChild(el("span", "matrix-muted", lang.level));
    cell.appendChild(row);
    languagesRow.appendChild(cell);
  });
}

/* Education & Volunteering */
const eduList = document.getElementById("education-list");
if (eduList) {
  profile.education.forEach((edu) => {
    const item = el("div");
    const head = el("div", "pane-item-head");
    head.appendChild(el("span", "pane-item-title", edu.school));
    head.appendChild(el("span", "pane-item-date", edu.period));
    item.appendChild(head);
    item.appendChild(el("p", "pane-item-sub", edu.degree));
    if (edu.note) {
      item.appendChild(el("p", "matrix-muted", edu.note));
    }
    eduList.appendChild(item);
  });
}

const volList = document.getElementById("volunteering-list");
if (volList) {
  profile.volunteering.forEach((vol) => {
    const item = el("div");
    const head = el("div", "pane-item-head");
    head.appendChild(el("span", "pane-item-title", vol.org));
    head.appendChild(el("span", "pane-item-date", vol.period));
    item.appendChild(head);
    item.appendChild(el("p", "pane-item-sub", vol.role));
    if (vol.note) {
      item.appendChild(el("p", "matrix-muted", vol.note));
    }
    volList.appendChild(item);
  });
}

/* Certifications */
const certsGrid = document.getElementById("certifications-grid");
const btnFeatured = document.getElementById("cert-filter-featured");
const btnAll = document.getElementById("cert-filter-all");

const featuredCount = profile.certifications.filter((c) => c.featured).length;
if (btnFeatured) btnFeatured.textContent = `featured (${featuredCount})`;
if (btnAll) btnAll.textContent = `all (${profile.certifications.length})`;

function renderCertifications(showAll: boolean): void {
  if (!certsGrid) return;
  certsGrid.textContent = "";

  const list = showAll
    ? profile.certifications
    : profile.certifications.filter((c) => c.featured);

  list.forEach((cert) => {
    const card = el("article", "cert-card");

    if (cert.url) {
      card.appendChild(externalLink(cert.url, cert.name, "cert-name"));
    } else {
      card.appendChild(el("span", "cert-name", cert.name));
    }

    const meta = el("div", "cert-meta");
    meta.appendChild(el("span", undefined, cert.authority));
    const rightText = cert.license ? `${cert.date} · ${cert.license}` : cert.date;
    meta.appendChild(el("span", undefined, rightText));

    card.appendChild(meta);
    certsGrid.appendChild(card);
  });

  if (btnFeatured && btnAll) {
    btnFeatured.setAttribute("aria-pressed", showAll ? "false" : "true");
    btnAll.setAttribute("aria-pressed", showAll ? "true" : "false");
  }
}

renderCertifications(false);
btnFeatured?.addEventListener("click", () => renderCertifications(false));
btnAll?.addEventListener("click", () => renderCertifications(true));

/* Contact section */
const contactStatusEl = document.getElementById("contact-status");
const contactEmailTextEl = document.getElementById("contact-email-text");
const contactMailtoEl = document.getElementById("contact-mailto") as HTMLAnchorElement | null;
const contactOpenToEl = document.getElementById("contact-open-to");
const footerEmailEl = document.getElementById("footer-email-link") as HTMLAnchorElement | null;

if (contactStatusEl) contactStatusEl.textContent = profile.status;
if (contactEmailTextEl) contactEmailTextEl.textContent = profile.email;
if (contactMailtoEl) contactMailtoEl.href = `mailto:${profile.email}`;
if (footerEmailEl) {
  footerEmailEl.textContent = profile.email;
  footerEmailEl.href = `mailto:${profile.email}`;
}

if (contactOpenToEl) {
  profile.openTo.forEach((topic) => {
    contactOpenToEl.appendChild(el("li", undefined, topic));
  });
}

/* Command Palette (Cmd+K / Ctrl+K / /) */
interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

const paletteBackdrop = document.getElementById("cmd-palette");
const paletteInput = document.getElementById("cmd-palette-input") as HTMLInputElement | null;
const paletteList = document.getElementById("cmd-palette-list");
const paletteTrigger = document.getElementById("cmd-palette-trigger");
const paletteCloseBtn = document.getElementById("cmd-palette-close");

let paletteActiveIndex = 0;
let paletteFiltered: PaletteCommand[] = [];
let previousFocus: HTMLElement | null = null;

function getPaletteCommands(): PaletteCommand[] {
  const nextTheme = isDarkTheme() ? "light" : "dark";
  const cmds: PaletteCommand[] = [
    ...projects
      .filter((p) => Boolean(p.deepDive))
      .map((p) => {
        const resolved = resolveProjectMeta(p);
        return {
          id: `project-${p.slug}`,
          group: "project",
          label: `${p.name} — deep dive`,
          hint: resolved.version,
          keywords: `${p.name} ${p.slug} ${p.language} rust windows shell`,
          run: () => navigateToProject(p.slug)
        };
      }),
    {
      id: "nav-top",
      group: "go",
      label: "home / hero",
      hint: "#top",
      keywords: "top home overview hero",
      run: () => navigateHome()
    },
    {
      id: "nav-projects",
      group: "go",
      label: "01 projects",
      hint: "#projects",
      keywords: "projects fush rust",
      run: () => navigateHome("projects")
    },
    {
      id: "nav-experience",
      group: "go",
      label: "02 experience",
      hint: "#experience",
      keywords: "experience work properinn afacis fujitsu embassy",
      run: () => navigateHome("experience")
    },
    {
      id: "nav-skills",
      group: "go",
      label: "03 skills & languages",
      hint: "#skills",
      keywords: "skills postgresql sql ai agents languages",
      run: () => navigateHome("skills")
    },
    {
      id: "nav-education",
      group: "go",
      label: "04 education & volunteering",
      hint: "#education",
      keywords: "education volunteering nova fcsh porto collegium",
      run: () => navigateHome("education")
    },
    {
      id: "nav-certifications",
      group: "go",
      label: "05 certifications",
      hint: "#certifications",
      keywords: "certifications github google microsoft codecademy",
      run: () => navigateHome("certifications")
    },
    {
      id: "nav-contact",
      group: "go",
      label: "06 contact",
      hint: "#contact",
      keywords: "contact email hire open to",
      run: () => navigateHome("contact")
    },
    {
      id: "action-copy-email",
      group: "copy",
      label: `copy email (${profile.email})`,
      hint: "clipboard",
      keywords: `email mail contact ${profile.email}`,
      run: () => {
        void copyText(profile.email);
      }
    },
    ...projects
      .filter((p) => Boolean(p.installCmd))
      .map((p) => ({
        id: `copy-install-${p.slug}`,
        group: "copy",
        label: `copy ${p.name} install command`,
        hint: "clipboard",
        keywords: `install powershell ${p.name} ${p.installCmd}`,
        run: () => {
          if (p.installCmd) void copyText(p.installCmd);
        }
      })),
    {
      id: "action-theme",
      group: "theme",
      label: `switch theme to ${nextTheme}`,
      hint: isDarkTheme() ? "currently dark" : "currently light",
      keywords: "theme dark light monochrome appearance",
      run: () => {
        toggleTheme();
      }
    },
    {
      id: "action-certs-all",
      group: "view",
      label: `show all certifications (${profile.certifications.length})`,
      hint: "filter",
      keywords: "certifications all list",
      run: () => {
        renderCertifications(true);
        navigateHome("certifications");
      }
    },
    {
      id: "action-certs-featured",
      group: "view",
      label: `show featured certifications (${featuredCount})`,
      hint: "filter",
      keywords: "certifications featured",
      run: () => {
        renderCertifications(false);
        navigateHome("certifications");
      }
    },
    {
      id: "ext-github",
      group: "open",
      label: `github (@${profile.handle})`,
      hint: "external",
      keywords: "github source repositories",
      run: () => window.open(`https://github.com/${profile.handle}`, "_blank", "noreferrer")
    },
    {
      id: "ext-linkedin",
      group: "open",
      label: "linkedin (franciscorcastro)",
      hint: "external",
      keywords: "linkedin profile cv",
      run: () => window.open("https://www.linkedin.com/in/franciscorcastro/", "_blank", "noreferrer")
    },
    {
      id: "ext-llms",
      group: "open",
      label: "llms.txt (structured profile)",
      hint: "/llms.txt",
      keywords: "llms.txt markdown llm agent",
      run: () => {
        window.location.href = "/llms.txt";
      }
    }
  ];

  return cmds;
}

function renderPaletteList(): void {
  if (!paletteList || !paletteInput) return;
  const query = paletteInput.value.trim().toLowerCase();
  const all = getPaletteCommands();

  paletteFiltered = query
    ? all.filter((cmd) => {
        const hay = `${cmd.group} ${cmd.label} ${cmd.hint} ${cmd.keywords}`.toLowerCase();
        return query.split(/\s+/).every((part) => hay.includes(part));
      })
    : all;

  if (paletteActiveIndex >= paletteFiltered.length) {
    paletteActiveIndex = 0;
  }

  paletteList.textContent = "";

  if (paletteFiltered.length === 0) {
    paletteInput.removeAttribute("aria-activedescendant");
    paletteList.appendChild(el("div", "palette-empty", "no matching commands"));
    return;
  }

  paletteFiltered.forEach((cmd, index) => {
    const isActive = index === paletteActiveIndex;
    const item = el("button", `palette-item${isActive ? " is-active" : ""}`);
    item.type = "button";
    item.id = `palette-opt-${cmd.id}`;
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", isActive ? "true" : "false");

    const left = el("span", "palette-item-left");
    left.appendChild(el("span", "palette-group", cmd.group));
    left.appendChild(el("span", "palette-label", cmd.label));

    item.appendChild(left);
    item.appendChild(el("span", "palette-hint", cmd.hint));

    item.addEventListener("mouseenter", () => {
      if (paletteActiveIndex !== index) {
        paletteActiveIndex = index;
        updateActivePaletteOption();
      }
    });

    item.addEventListener("click", () => {
      executePaletteCommand(index);
    });

    paletteList.appendChild(item);
  });

  syncPaletteActiveDescendant();
}

function syncPaletteActiveDescendant(): void {
  if (!paletteInput || !paletteList) return;
  const activeCmd = paletteFiltered[paletteActiveIndex];
  if (activeCmd) {
    paletteInput.setAttribute("aria-activedescendant", `palette-opt-${activeCmd.id}`);
  } else {
    paletteInput.removeAttribute("aria-activedescendant");
  }
}

function updateActivePaletteOption(): void {
  if (!paletteList) return;
  const options = paletteList.querySelectorAll<HTMLElement>(".palette-item");
  options.forEach((opt, idx) => {
    const active = idx === paletteActiveIndex;
    opt.classList.toggle("is-active", active);
    opt.setAttribute("aria-selected", active ? "true" : "false");
    if (active) {
      opt.scrollIntoView({ block: "nearest" });
    }
  });
  syncPaletteActiveDescendant();
}

function isPaletteOpen(): boolean {
  return Boolean(paletteBackdrop && !paletteBackdrop.hidden);
}

function openPalette(): void {
  if (!paletteBackdrop || !paletteInput) return;
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  paletteBackdrop.hidden = false;
  paletteInput.value = "";
  paletteActiveIndex = 0;
  renderPaletteList();
  window.requestAnimationFrame(() => {
    paletteInput.focus();
  });
}

function closePalette(): void {
  if (!paletteBackdrop) return;
  paletteBackdrop.hidden = true;
  if (previousFocus) {
    previousFocus.focus();
    previousFocus = null;
  }
}

function executePaletteCommand(index: number): void {
  const cmd = paletteFiltered[index];
  if (!cmd) return;
  closePalette();
  cmd.run();
}

paletteTrigger?.addEventListener("click", () => {
  openPalette();
});

paletteCloseBtn?.addEventListener("click", () => {
  closePalette();
});

paletteBackdrop?.addEventListener("click", (e) => {
  if (e.target === paletteBackdrop) {
    closePalette();
  }
});

paletteInput?.addEventListener("input", () => {
  paletteActiveIndex = 0;
  renderPaletteList();
});

paletteInput?.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (paletteFiltered.length === 0) return;
    paletteActiveIndex = (paletteActiveIndex + 1) % paletteFiltered.length;
    updateActivePaletteOption();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (paletteFiltered.length === 0) return;
    paletteActiveIndex =
      (paletteActiveIndex - 1 + paletteFiltered.length) % paletteFiltered.length;
    updateActivePaletteOption();
  } else if (e.key === "Enter") {
    e.preventDefault();
    executePaletteCommand(paletteActiveIndex);
  } else if (e.key === "Escape") {
    e.preventDefault();
    closePalette();
  }
});

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (isPaletteOpen()) {
      closePalette();
    } else {
      openPalette();
    }
    return;
  }

  if (isPaletteOpen()) {
    if (e.key === "Escape") {
      e.preventDefault();
      closePalette();
    }
    return;
  }

  if (
    e.key === "/" &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey
  ) {
    const target = e.target;
    const isTyping =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement ||
      (target instanceof HTMLElement && target.isContentEditable);
    if (!isTyping) {
      e.preventDefault();
      openPalette();
    }
  }
});

/* Initial route render */
syncRouteView();
