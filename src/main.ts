import "./styles.css";
import { uiCopy } from "./data/i18n";
import { profilesByLocale } from "./data/profile";
import { projectsByLocale } from "./data/projects";
import githubMetaRaw from "./data/github-meta.json";
import { mountNbusWidget, type NbusWidgetHandle } from "./nbus/widget";
import type { GithubMetaMap, GithubRepoMeta, Locale, Project } from "./types";

const githubMeta = githubMetaRaw as GithubMetaMap;

let currentLocale: Locale = (() => {
  try {
    return localStorage.getItem("portfolio-lang") === "pt" ? "pt" : "en";
  } catch {
    return "en";
  }
})();

let showAllCerts = false;
let activeNbusWidget: NbusWidgetHandle | null = null;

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

const SVG_NS = "http://www.w3.org/2000/svg";

function createExternalIcon(href: string): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ext-icon");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(SVG_NS, "path");
  let host = "";
  try {
    host = new URL(href).hostname.toLowerCase();
  } catch {
    host = "";
  }

  if (host === "github.com" || host.endsWith(".github.com")) {
    svg.setAttribute("fill", "currentColor");
    path.setAttribute(
      "d",
      "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
    );
  } else if (host === "linkedin.com" || host.endsWith(".linkedin.com")) {
    svg.setAttribute("fill", "currentColor");
    path.setAttribute(
      "d",
      "M13.6 0H2.4C1.08 0 0 1.08 0 2.4v11.2C0 14.92 1.08 16 2.4 16h11.2c1.32 0 2.4-1.08 2.4-2.4V2.4C16 1.08 14.92 0 13.6 0ZM5.02 13.4H2.66V5.98h2.36v7.42ZM3.84 4.95a1.37 1.37 0 1 1 0-2.74 1.37 1.37 0 0 1 0 2.74Zm9.56 8.45h-2.36V9.79c0-.86-.02-1.97-1.2-1.97-1.2 0-1.39.94-1.39 1.91v3.67H6.1V5.98h2.26v1.01h.03c.32-.6 1.09-1.23 2.24-1.23 2.39 0 2.83 1.57 2.83 3.62v4.02h-.06Z"
    );
  } else {
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    path.setAttribute("d", "M6 3.5H3.5v9h9V10M9.5 3.5h3v3M7.5 8.5l5-5");
  }

  svg.appendChild(path);
  return svg;
}

function externalLink(href: string, label: string, className?: string): HTMLAnchorElement {
  const classes = className ? `${className} ext-link` : "ext-link";
  const a = el("a", classes);
  a.href = href;
  a.target = "_blank";
  a.rel = "noreferrer";
  a.appendChild(createExternalIcon(href));
  a.appendChild(el("span", undefined, label));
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

function getProfile() {
  return profilesByLocale[currentLocale];
}

function getProjects() {
  return projectsByLocale[currentLocale];
}

function getUi() {
  return uiCopy[currentLocale];
}

/* Theme toggle */
const themeToggle = document.getElementById("theme-toggle") as HTMLButtonElement | null;

function isDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark");
}

function syncThemeLabel(): void {
  if (!themeToggle) return;
  const ui = getUi();
  themeToggle.textContent = isDarkTheme() ? ui.nav.themeDark : ui.nav.themeLight;
  themeToggle.setAttribute("aria-label", ui.nav.themeToggleAria);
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

themeToggle?.addEventListener("click", () => {
  toggleTheme();
});

/* Language toggle (default EN) */
const langToggle = document.getElementById("lang-toggle") as HTMLButtonElement | null;

function syncLangToggle(): void {
  if (!langToggle) return;
  const ui = getUi();
  langToggle.textContent = "";
  const enSpan = el("span", currentLocale === "en" ? "lang-opt is-active" : "lang-opt", "EN");
  const sepSpan = el("span", "lang-sep", "/");
  const ptSpan = el("span", currentLocale === "pt" ? "lang-opt is-active" : "lang-opt", "PT");
  langToggle.appendChild(enSpan);
  langToggle.appendChild(sepSpan);
  langToggle.appendChild(ptSpan);
  langToggle.setAttribute("aria-label", ui.nav.langToggleAria);
}

function setLocale(next: Locale): void {
  if (next === currentLocale) return;
  currentLocale = next;
  document.documentElement.lang = next;
  try {
    localStorage.setItem("portfolio-lang", next);
  } catch {
    // ignore storage failures in restricted contexts
  }
  renderAll();
}

function toggleLocale(): Locale {
  const next: Locale = currentLocale === "en" ? "pt" : "en";
  setLocale(next);
  return next;
}

langToggle?.addEventListener("click", () => {
  toggleLocale();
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
      const ui = getUi();
      button.textContent = ok ? ui.copy.copied : ui.copy.unsupported;
      if (ok) button.setAttribute("data-copied", "true");
      window.setTimeout(() => {
        button.textContent = getUi().copy.copy;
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

/* Live GitHub metadata resolution (version & license only) */
interface ResolvedProjectMeta {
  version: string;
  license: string;
  latestUrl: string | null;
  raw: GithubRepoMeta | undefined;
}

function resolveProjectMeta(project: Project): ResolvedProjectMeta {
  const meta = project.repo ? githubMeta[project.repo] : undefined;
  return {
    version: meta?.latestTag ?? project.version,
    license: meta?.license ?? project.license,
    latestUrl: meta?.latestUrl ?? null,
    raw: meta
  };
}

function formatProjectMetaLine(project: Project, resolved: ResolvedProjectMeta): string {
  return [resolved.version, project.language, resolved.license]
    .filter(Boolean)
    .join(" · ");
}

function resolveProjectLinks(project: Project, resolved: ResolvedProjectMeta) {
  return project.links.map((link) => {
    if (link.href.includes("/releases/tag/") && resolved.latestUrl) {
      const releasePrefix = currentLocale === "pt" ? "versão" : "release";
      return {
        label: `${releasePrefix} ${resolved.version}`,
        href: resolved.latestUrl
      };
    }
    return link;
  });
}

/* Routing: Home vs ?project=<slug> deep-dive */
const homeView = document.getElementById("home-view");
const detailView = document.getElementById("project-detail-view");

function getActiveProjectSlug(): string | null {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project")?.trim();
  return slug ? slug : null;
}

function bindAnchorLink(anchor: HTMLAnchorElement, targetId: string): void {
  anchor.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    const url = new URL(window.location.href);
    url.hash = targetId;
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior: "smooth" });
    void copyText(url.toString()).then((ok) => {
      if (!ok) return;
      anchor.textContent = getUi().copy.copied;
      anchor.setAttribute("data-copied", "true");
      window.setTimeout(() => {
        anchor.textContent = "#";
        anchor.removeAttribute("data-copied");
      }, 1200);
    });
  });
}

function createAnchorLink(targetId: string, label: string): HTMLAnchorElement {
  const anchor = el("a", "anchor-link", "#");
  anchor.href = `#${targetId}`;
  anchor.setAttribute("data-anchor-id", targetId);
  anchor.setAttribute("aria-label", getUi().projects.copyAnchorAria(label));
  bindAnchorLink(anchor, targetId);
  return anchor;
}

document.querySelectorAll<HTMLAnchorElement>(".anchor-link[data-anchor-id]").forEach((anchor) => {
  const id = anchor.getAttribute("data-anchor-id");
  if (id) bindAnchorLink(anchor, id);
});

function destroyActiveNbusWidget(): void {
  if (activeNbusWidget) {
    activeNbusWidget.destroy();
    activeNbusWidget = null;
  }
}

function renderProjectDetail(slug: string): void {
  if (!detailView) return;
  destroyActiveNbusWidget();
  detailView.textContent = "";

  const ui = getUi();
  const profile = getProfile();
  const projectList = getProjects();
  const project = projectList.find((p) => p.slug === slug);

  if (!project) {
    document.title = `${ui.projects.notFoundTitle(slug)} — ${profile.name}`;
    const band = el("section", "band");
    const inner = el("div", "band-inner");

    const crumb = el("div", "detail-crumb");
    const backLink = el("a", "detail-back", ui.projects.backToPortfolio);
    backLink.href = window.location.pathname;
    backLink.addEventListener("click", (e) => {
      if (!isPlainLeftClick(e)) return;
      e.preventDefault();
      navigateHome();
    });
    crumb.appendChild(backLink);
    crumb.appendChild(el("span", "section-meta", `${ui.projects.crumbPrefix} / ${slug}`));
    inner.appendChild(crumb);

    inner.appendChild(el("h1", "hero-title", ui.projects.notFoundTitle(slug)));
    inner.appendChild(el("p", "project-summary", ui.projects.notFoundBody));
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
  const backLink = el("a", "detail-back", ui.projects.backToPortfolio);
  backLink.href = window.location.pathname;
  backLink.addEventListener("click", (e) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigateHome("projects");
  });
  crumb.appendChild(backLink);
  crumb.appendChild(el("span", "section-meta", `${ui.projects.crumbPrefix} / ${project.slug}`));
  headInner.appendChild(crumb);

  const kicker = el("div", "hero-kicker");
  kicker.appendChild(el("span", "status-dot"));
  kicker.appendChild(el("strong", undefined, resolved.version));
  kicker.appendChild(el("span", undefined, "·"));
  kicker.appendChild(el("span", undefined, project.language));
  kicker.appendChild(el("span", undefined, "·"));
  kicker.appendChild(el("span", undefined, resolved.license));
  headInner.appendChild(kicker);

  headInner.appendChild(el("h1", "hero-title", project.name));
  headInner.appendChild(el("p", "detail-tagline", project.tagline));
  headInner.appendChild(
    el("p", "detail-overview", project.deepDive?.overview ?? project.summary)
  );

  const resolvedLinks = resolveProjectLinks(project, resolved);
  if (project.liveAppHref || resolvedLinks.length > 0) {
    const linksRow = el("div", "hero-actions");
    if (project.liveAppHref) {
      const appBtn = el("a", "btn-primary", project.liveAppLabel ?? ui.projects.tryLiveLink);
      appBtn.href = project.liveAppHref;
      linksRow.appendChild(appBtn);
    }
    resolvedLinks.forEach((link, idx) => {
      const a = externalLink(
        link.href,
        link.label,
        !project.liveAppHref && idx === 0 ? "btn-primary" : "btn-secondary"
      );
      linksRow.appendChild(a);
    });
    headInner.appendChild(linksRow);
  }

  if (project.quickCmd) {
    const cmdBar = el("div", "cmd-bar detail-cmd");
    const code = el("code");
    const prompt = el("span", "cmd-prompt", "$");
    prompt.setAttribute("aria-hidden", "true");
    code.appendChild(prompt);
    code.appendChild(el("span", undefined, project.quickCmd));
    const copyBtn = el("button", "copy-btn", ui.copy.copy);
    copyBtn.type = "button";
    attachCopyHandler(copyBtn, () => project.quickCmd ?? "");
    cmdBar.appendChild(code);
    cmdBar.appendChild(copyBtn);
    headInner.appendChild(cmdBar);
  }

  headBand.appendChild(headInner);
  detailView.appendChild(headBand);

  let bandIndex = 1;
  const nextIndex = () => String(bandIndex++).padStart(2, "0");

  /* Optional interactive live sandbox (e.g. nbus) */
  if (project.sandbox === "nbus") {
    const sandboxBand = el("section", "band");
    sandboxBand.id = "sandbox";
    const sandboxInner = el("div", "band-inner");

    const sandboxHead = el("div", "section-head");
    const sandboxTitle = el("h2", "section-title");
    sandboxTitle.appendChild(el("span", "section-index", nextIndex()));
    sandboxTitle.appendChild(el("span", undefined, ui.projects.sandboxTitle));
    sandboxTitle.appendChild(createAnchorLink("sandbox", ui.projects.sandboxTitle));
    sandboxHead.appendChild(sandboxTitle);

    const sandboxActions = el("div", "sandbox-head-actions");
    sandboxActions.appendChild(el("span", "section-meta", ui.projects.sandboxMeta));
    if (project.liveAppHref) {
      const openBtn = el("a", "theme-toggle sandbox-standalone-link", ui.projects.openStandalone);
      openBtn.href = project.liveAppHref;
      sandboxActions.appendChild(openBtn);
    }
    sandboxHead.appendChild(sandboxActions);
    sandboxInner.appendChild(sandboxHead);

    const mountTarget = el("div");
    sandboxInner.appendChild(mountTarget);
    sandboxBand.appendChild(sandboxInner);
    detailView.appendChild(sandboxBand);

    activeNbusWidget = mountNbusWidget(mountTarget, {
      locale: currentLocale,
      mode: "embedded"
    });
  }

  /* Band: Stack / Specifications */
  if (project.deepDive && project.deepDive.stack.length > 0) {
    const specBand = el("section", "band");
    specBand.id = "specs";
    const specInner = el("div", "band-inner");

    const specHead = el("div", "section-head");
    const specTitle = el("h2", "section-title");
    specTitle.appendChild(el("span", "section-index", nextIndex()));
    specTitle.appendChild(el("span", undefined, ui.projects.specsTitle));
    specTitle.appendChild(createAnchorLink("specs", ui.projects.specsTitle));
    specHead.appendChild(specTitle);
    if (project.repo) {
      specHead.appendChild(el("span", "section-meta", project.repo));
    }
    specInner.appendChild(specHead);

    const stackGrid = el("div", "stack-grid");
    project.deepDive.stack.forEach((row) => {
      const cell = el("div", "stack-cell");
      cell.appendChild(el("span", "stack-label", row.label));
      cell.appendChild(el("span", "stack-value", row.value));
      stackGrid.appendChild(cell);
    });
    specInner.appendChild(stackGrid);

    specBand.appendChild(specInner);
    detailView.appendChild(specBand);
  }

  /* Band: Architecture notes */
  if (project.deepDive && project.deepDive.sections.length > 0) {
    const archBand = el("section", "band");
    archBand.id = "architecture";
    const archInner = el("div", "band-inner");

    const archHead = el("div", "section-head");
    const archTitle = el("h2", "section-title");
    archTitle.appendChild(el("span", "section-index", nextIndex()));
    archTitle.appendChild(el("span", undefined, ui.projects.archTitle));
    archTitle.appendChild(createAnchorLink("architecture", ui.projects.archTitle));
    archHead.appendChild(archTitle);
    archHead.appendChild(
      el("span", "section-meta", ui.projects.notesCount(project.deepDive.sections.length))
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

  /* Band: Highlights & bottom return */
  const capBand = el("section", "band");
  capBand.id = "capabilities";
  const capInner = el("div", "band-inner");

  const capHead = el("div", "section-head");
  const capTitle = el("h2", "section-title");
  capTitle.appendChild(el("span", "section-index", nextIndex()));
  capTitle.appendChild(el("span", undefined, ui.projects.capabilitiesTitle));
  capTitle.appendChild(createAnchorLink("capabilities", ui.projects.capabilitiesTitle));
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
  const bottomBack = el("a", "btn-secondary", ui.projects.backToAllProjects);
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
  const ui = getUi();

  if (slug) {
    if (homeView) homeView.hidden = true;
    if (detailView) {
      detailView.hidden = false;
      renderProjectDetail(slug);
    }
    const targetHash = scrollTarget || window.location.hash.replace(/^#/, "");
    if (targetHash) {
      const target = document.getElementById(targetHash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
    return;
  }

  destroyActiveNbusWidget();
  if (detailView) {
    detailView.hidden = true;
    detailView.textContent = "";
  }
  if (homeView) homeView.hidden = false;
  document.title = ui.pageTitle;

  const targetId = scrollTarget || window.location.hash.replace(/^#/, "");
  if (targetId) {
    const target = document.getElementById(targetId);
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

/* Render functions */
function renderChrome(): void {
  const ui = getUi();
  document.documentElement.lang = currentLocale;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", ui.pageDescription);

  const navMap: Record<string, string> = {
    projects: ui.nav.projects,
    cv: ui.nav.cv,
    contact: ui.nav.contact
  };
  document.querySelectorAll<HTMLAnchorElement>(".nav a[data-nav-section]").forEach((a) => {
    const key = a.getAttribute("data-nav-section");
    if (key && navMap[key]) a.textContent = navMap[key];
  });

  const cmdTrigger = document.getElementById("cmd-palette-trigger");
  if (cmdTrigger) cmdTrigger.setAttribute("aria-label", ui.nav.cmdPaletteAria);

  syncLangToggle();
  syncThemeLabel();

  document.querySelectorAll<HTMLElement>("[data-copy-target]").forEach((btn) => {
    if (btn.getAttribute("data-copied") !== "true") {
      btn.textContent = ui.copy.copy;
    }
  });

  const footerLoc = document.getElementById("footer-location-line");
  const footerTop = document.getElementById("footer-top-link");
  const footerProjects = document.getElementById("footer-projects-link");
  const footerCv = document.getElementById("footer-cv-link");
  const footerContact = document.getElementById("footer-contact-link");
  const footerCvPdf = document.getElementById("footer-cv-pdf-link") as HTMLAnchorElement | null;
  const footerEmail = document.getElementById("footer-email-link") as HTMLAnchorElement | null;
  const profile = getProfile();

  if (footerLoc) footerLoc.textContent = ui.footer.locationLine;
  if (footerTop) footerTop.textContent = ui.footer.top;
  if (footerProjects) footerProjects.textContent = ui.footer.projects;
  if (footerCv) footerCv.textContent = ui.footer.cv;
  if (footerContact) footerContact.textContent = ui.footer.contact;
  if (footerCvPdf) {
    footerCvPdf.textContent = ui.footer.cvPdf;
    footerCvPdf.href = ui.sections.cvPdfHref;
    footerCvPdf.download = ui.sections.cvPdfFilename;
  }
  if (footerEmail) {
    footerEmail.textContent = profile.email;
    footerEmail.href = `mailto:${profile.email}`;
  }
}

function renderHero(): void {
  const ui = getUi();
  const profile = getProfile();

  const headlineEl = document.getElementById("hero-headline");
  const locEl = document.getElementById("hero-location");
  const subtitleEl = document.getElementById("hero-subtitle");
  const bioEl = document.getElementById("hero-bio");
  const heroViewProjectsEl = document.getElementById("hero-view-projects");
  const heroCvBtnEl = document.getElementById("hero-cv-btn") as HTMLAnchorElement | null;
  const heroCvLabelEl = document.getElementById("hero-cv-label");
  const heroEmailEl = document.getElementById("hero-email-link") as HTMLAnchorElement | null;
  const heroPortraitEl = document.getElementById("hero-portrait") as HTMLImageElement | null;

  if (headlineEl) headlineEl.textContent = profile.roleTitle;
  if (locEl) locEl.textContent = profile.location;
  if (subtitleEl) subtitleEl.textContent = profile.subtitle;
  if (heroViewProjectsEl) heroViewProjectsEl.textContent = ui.hero.viewProjects;
  if (heroCvBtnEl) {
    heroCvBtnEl.href = ui.sections.cvPdfHref;
    heroCvBtnEl.download = ui.sections.cvPdfFilename;
  }
  if (heroCvLabelEl) heroCvLabelEl.textContent = ui.hero.downloadCv;
  if (heroEmailEl) {
    heroEmailEl.textContent = profile.email;
    heroEmailEl.href = `mailto:${profile.email}`;
  }
  if (heroPortraitEl) {
    heroPortraitEl.alt = ui.hero.portraitAlt;
  }

  if (bioEl) {
    bioEl.textContent = "";
    profile.bio.forEach((paragraph) => {
      bioEl.appendChild(el("p", undefined, paragraph));
    });
  }
}

function renderProjects(): void {
  const ui = getUi();
  const projectList = getProjects();
  const projectsGrid = document.getElementById("projects-grid");
  const projectsHeading = document.getElementById("projects-heading-text");
  const projectsMeta = document.getElementById("projects-meta");

  if (projectsHeading) projectsHeading.textContent = ui.sections.projectsTitle;
  if (projectsMeta) {
    const softwareCount = projectList.filter((p) => p.kind !== "case-study").length;
    const caseStudyCount = projectList.filter((p) => p.kind === "case-study").length;
    const parts: string[] = [];
    if (softwareCount > 0) {
      parts.push(
        `${softwareCount} ${softwareCount === 1 ? ui.sections.projectSingular : ui.sections.projectPlural}`
      );
    }
    if (caseStudyCount > 0) {
      parts.push(
        `${caseStudyCount} ${caseStudyCount === 1 ? ui.sections.caseStudySingular : ui.sections.caseStudyPlural}`
      );
    }
    projectsMeta.textContent = parts.join(" · ");
  }

  if (!projectsGrid) return;
  projectsGrid.textContent = "";

  projectList.forEach((project) => {
    const resolved = resolveProjectMeta(project);
    const isCaseStudy = project.kind === "case-study";
    const card = el("article", `project-card${project.featured ? " featured" : ""}`);
    card.id = `project-${project.slug}`;

    const main = el("div", "project-main");
    const top = el("div", "project-top");

    const heading = el("h3", "project-name");
    if (project.deepDive) {
      const titleLink = el("a", "project-title-link", project.name);
      titleLink.href = `?project=${encodeURIComponent(project.slug)}`;
      titleLink.addEventListener("click", (e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        navigateToProject(project.slug);
      });
      heading.appendChild(titleLink);
    } else {
      heading.appendChild(el("span", undefined, project.name));
    }
    heading.appendChild(createAnchorLink(`project-${project.slug}`, project.name));
    top.appendChild(heading);

    top.appendChild(el("span", "project-meta-badge", formatProjectMetaLine(project, resolved)));
    main.appendChild(top);

    if (project.tagline) {
      main.appendChild(el("p", "project-tagline", project.tagline));
    }
    if (project.summary) {
      main.appendChild(el("p", "project-summary", project.summary));
    }

    const linksRow = el("div", "project-links");
    if (project.liveAppHref) {
      const liveLink = el("a", "btn-primary", project.liveAppLabel ?? ui.projects.tryLiveLink);
      liveLink.href = project.liveAppHref;
      linksRow.appendChild(liveLink);
    }
    if (project.deepDive) {
      const diveLink = el(
        "a",
        project.liveAppHref || isCaseStudy ? "btn-secondary" : "btn-primary",
        isCaseStudy ? ui.projects.readNoteLink : ui.projects.deepDiveLink
      );
      diveLink.href = `?project=${encodeURIComponent(project.slug)}`;
      diveLink.addEventListener("click", (e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        navigateToProject(project.slug);
      });
      linksRow.appendChild(diveLink);
    }

    resolveProjectLinks(project, resolved).forEach((link) => {
      linksRow.appendChild(externalLink(link.href, link.label, "btn-secondary"));
    });

    if (linksRow.childElementCount > 0) {
      main.appendChild(linksRow);
    }

    card.appendChild(main);

    if (project.highlights.length > 0) {
      const side = el("div", "project-side");
      const box = el("div", "project-box");
      box.appendChild(
        el(
          "span",
          "project-box-label",
          isCaseStudy ? ui.projects.caseStudyHighlightsTitle : ui.projects.highlightsTitle
        )
      );
      const ul = el("ul", "project-highlights-list");
      project.highlights.forEach((item) => {
        ul.appendChild(el("li", undefined, item));
      });
      box.appendChild(ul);
      side.appendChild(box);
      card.appendChild(side);
    }

    projectsGrid.appendChild(card);
  });
}

function renderCv(): void {
  const ui = getUi();
  const profile = getProfile();

  const cvHeading = document.getElementById("cv-heading-text");
  const cvMeta = document.getElementById("cv-meta");
  const cvDownloadBtn = document.getElementById("cv-download-btn") as HTMLAnchorElement | null;
  const cvDownloadLabel = document.getElementById("cv-download-label");

  if (cvHeading) cvHeading.textContent = ui.sections.cvTitle;
  if (cvMeta) cvMeta.textContent = ui.sections.cvMeta;
  if (cvDownloadBtn) {
    cvDownloadBtn.href = ui.sections.cvPdfHref;
    cvDownloadBtn.download = ui.sections.cvPdfFilename;
  }
  if (cvDownloadLabel) cvDownloadLabel.textContent = ui.sections.cvDownloadLabel;

  /* Experience */
  const expTitle = document.getElementById("cv-experience-title");
  const expLedger = document.getElementById("cv-experience-ledger");
  if (expTitle) expTitle.textContent = ui.sections.cvExperienceTitle;
  if (expLedger) {
    expLedger.textContent = "";
    profile.experience.forEach((item) => {
      const row = el("article", "cv-ledger-row");

      const periodCol = el("div", "cv-ledger-period", item.period);
      if (item.location) {
        periodCol.appendChild(el("span", "cv-ledger-location", item.location));
      }

      const roleCol = el("div", "cv-ledger-head");
      roleCol.appendChild(el("span", "cv-ledger-role", item.role));
      roleCol.appendChild(el("span", "cv-ledger-sep", "·"));
      roleCol.appendChild(el("span", "cv-ledger-org", item.org));

      const descCol = el("p", "cv-ledger-desc", item.description);

      const mainCol = el("div", "cv-ledger-main");
      mainCol.appendChild(roleCol);
      mainCol.appendChild(descCol);
      if (item.highlights && item.highlights.length > 0) {
        const ul = el("ul", "cv-ledger-highlights");
        item.highlights.forEach((bullet) => {
          ul.appendChild(el("li", undefined, bullet));
        });
        mainCol.appendChild(ul);
      }

      row.appendChild(periodCol);
      row.appendChild(mainCol);
      expLedger.appendChild(row);
    });
  }

  /* Skills */
  const skillsTitle = document.getElementById("cv-skills-title");
  const skillsList = document.getElementById("cv-skills-list");
  if (skillsTitle) skillsTitle.textContent = ui.sections.cvSkillsTitle;
  if (skillsList) {
    skillsList.textContent = "";
    profile.skillGroups.forEach((group) => {
      const row = el("div", "cv-kv-row");
      row.appendChild(el("span", "cv-kv-label", group.title));
      row.appendChild(el("span", "cv-kv-value", group.items.join(" · ")));
      skillsList.appendChild(row);
    });
  }

  /* Languages */
  const langTitle = document.getElementById("cv-languages-title");
  const langList = document.getElementById("cv-languages-list");
  if (langTitle) langTitle.textContent = ui.sections.cvLanguagesTitle;
  if (langList) {
    langList.textContent = "";
    profile.languages.forEach((lang) => {
      const item = el("span", "cv-inline-tag");
      item.appendChild(el("strong", undefined, lang.name));
      item.appendChild(el("span", "cv-inline-tag-level", `(${lang.level})`));
      langList.appendChild(item);
    });
  }

  /* Education */
  const eduTitle = document.getElementById("cv-education-title");
  const eduList = document.getElementById("cv-education-list");
  if (eduTitle) eduTitle.textContent = ui.sections.cvEducationTitle;
  if (eduList) {
    eduList.textContent = "";
    profile.education.forEach((edu) => {
      const item = el("div", "cv-compact-item");
      const head = el("div", "cv-compact-head");
      head.appendChild(el("span", "cv-compact-title", edu.school));
      head.appendChild(el("span", "cv-compact-date", edu.period));
      item.appendChild(head);
      const subText = edu.note ? `${edu.degree} — ${edu.note}` : edu.degree;
      item.appendChild(el("p", "cv-compact-sub", subText));
      eduList.appendChild(item);
    });
  }

  /* Volunteering */
  const volTitle = document.getElementById("cv-volunteering-title");
  const volList = document.getElementById("cv-volunteering-list");
  if (volTitle) volTitle.textContent = ui.sections.cvVolunteeringTitle;
  if (volList) {
    volList.textContent = "";
    profile.volunteering.forEach((vol) => {
      const item = el("div", "cv-compact-item");
      const head = el("div", "cv-compact-head");
      head.appendChild(el("span", "cv-compact-title", vol.org));
      head.appendChild(el("span", "cv-compact-date", vol.period));
      item.appendChild(head);
      const subText = vol.note ? `${vol.role} — ${vol.note}` : vol.role;
      item.appendChild(el("p", "cv-compact-sub", subText));
      volList.appendChild(item);
    });
  }
}

const certsGrid = document.getElementById("certifications-grid");
const btnFeatured = document.getElementById("cert-filter-featured");
const btnAll = document.getElementById("cert-filter-all");

function renderCertifications(showAll: boolean): void {
  showAllCerts = showAll;
  const ui = getUi();
  const profile = getProfile();
  const certsHeading = document.getElementById("cv-certifications-title");
  if (certsHeading) certsHeading.textContent = ui.sections.cvCertificationsTitle;

  const featuredCount = profile.certifications.filter((c) => c.featured).length;
  if (btnFeatured) btnFeatured.textContent = ui.sections.certFeatured(featuredCount);
  if (btnAll) btnAll.textContent = ui.sections.certAll(profile.certifications.length);

  if (!certsGrid) return;
  certsGrid.textContent = "";

  const list = showAll
    ? profile.certifications
    : profile.certifications.filter((c) => c.featured);

  list.forEach((cert) => {
    const card = el("article", "cv-cert-card");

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

btnFeatured?.addEventListener("click", () => renderCertifications(false));
btnAll?.addEventListener("click", () => renderCertifications(true));

function renderContact(): void {
  const ui = getUi();
  const profile = getProfile();
  const contactHeading = document.getElementById("contact-heading-text");
  const contactStatusEl = document.getElementById("contact-status");
  const contactDirectTitleEl = document.getElementById("contact-direct-title");
  const contactDirectNoteEl = document.getElementById("contact-direct-note");
  const contactEmailTextEl = document.getElementById("contact-email-text");
  const contactMailtoEl = document.getElementById("contact-mailto") as HTMLAnchorElement | null;
  const contactOpenToTitleEl = document.getElementById("contact-open-to-title");
  const contactOpenToEl = document.getElementById("contact-open-to");

  if (contactHeading) contactHeading.textContent = ui.sections.contactTitle;
  if (contactStatusEl) contactStatusEl.textContent = profile.status;
  if (contactDirectTitleEl) contactDirectTitleEl.textContent = ui.sections.contactDirectTitle;
  if (contactDirectNoteEl) contactDirectNoteEl.textContent = ui.sections.contactDirectNote;
  if (contactEmailTextEl) contactEmailTextEl.textContent = profile.email;
  if (contactMailtoEl) {
    contactMailtoEl.textContent = ui.sections.contactSendEmail;
    contactMailtoEl.href = `mailto:${profile.email}`;
  }
  if (contactOpenToTitleEl) contactOpenToTitleEl.textContent = ui.sections.contactOpenToTitle;

  if (contactOpenToEl) {
    contactOpenToEl.textContent = "";
    profile.openTo.forEach((topic) => {
      contactOpenToEl.appendChild(el("li", undefined, topic));
    });
  }
}

function syncPaletteChrome(): void {
  const ui = getUi();
  const titleEl = document.getElementById("cmd-palette-title");
  const inputEl = document.getElementById("cmd-palette-input") as HTMLInputElement | null;
  const listEl = document.getElementById("cmd-palette-list");
  const footHints = document.getElementById("cmd-palette-foot-hints");
  const footShortcut = document.getElementById("cmd-palette-foot-shortcut");

  if (titleEl) titleEl.textContent = ui.palette.title;
  if (inputEl) {
    inputEl.placeholder = ui.palette.placeholder;
    inputEl.setAttribute("aria-label", ui.palette.searchAria);
  }
  if (listEl) listEl.setAttribute("aria-label", ui.palette.listAria);
  if (footHints) footHints.textContent = ui.palette.footHints;
  if (footShortcut) footShortcut.textContent = ui.palette.footShortcut;
}

function renderAll(): void {
  renderChrome();
  renderHero();
  renderProjects();
  renderCv();
  renderCertifications(showAllCerts);
  renderContact();
  syncPaletteChrome();
  syncRouteView();
  if (isPaletteOpen()) {
    renderPaletteList();
  }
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
  const ui = getUi();
  const profile = getProfile();
  const projectList = getProjects();
  const featuredCount = profile.certifications.filter((c) => c.featured).length;
  const nextTheme: "light" | "dark" = isDarkTheme() ? "light" : "dark";
  const currentTheme: "light" | "dark" = isDarkTheme() ? "dark" : "light";
  const nextLang: Locale = currentLocale === "en" ? "pt" : "en";

  return [
    ...projectList
      .filter((p) => Boolean(p.liveAppHref))
      .map((p) => ({
        id: `app-${p.slug}`,
        group: ui.palette.groups.open,
        label: ui.palette.cmd.openApp(p.name),
        hint: p.liveAppHref ?? "",
        keywords: `${p.name} ${p.slug} app live stcp bus porto sandbox experimentar`,
        run: () => {
          if (p.liveAppHref) window.location.href = p.liveAppHref;
        }
      })),
    ...projectList
      .filter((p) => Boolean(p.deepDive))
      .map((p) => {
        const resolved = resolveProjectMeta(p);
        return {
          id: `project-${p.slug}`,
          group: ui.palette.groups.project,
          label: ui.palette.cmd.deepDive(p.name),
          hint: resolved.version,
          keywords: `${p.name} ${p.slug} ${p.language} ${p.tagline} explorar deep dive sandbox`,
          run: () => navigateToProject(p.slug)
        };
      }),
    {
      id: "nav-top",
      group: ui.palette.groups.go,
      label: ui.palette.cmd.home,
      hint: "#top",
      keywords: "top home overview hero início resumo",
      run: () => navigateHome()
    },
    {
      id: "nav-projects",
      group: ui.palette.groups.go,
      label: ui.palette.cmd.projects,
      hint: "#projects",
      keywords: "projects projetos fush rust",
      run: () => navigateHome("projects")
    },
    {
      id: "nav-cv",
      group: ui.palette.groups.go,
      label: ui.palette.cmd.cv,
      hint: "#cv",
      keywords:
        "cv resume curriculum experience experiência skills competências education formação volunteering voluntariado certifications certificações languages idiomas product owner solutions architect blue yonder supply chain",
      run: () => navigateHome("cv")
    },
    {
      id: "nav-contact",
      group: ui.palette.groups.go,
      label: ui.palette.cmd.contact,
      hint: "#contact",
      keywords: "contact contacto email hire open to disponível supply chain tms lbs",
      run: () => navigateHome("contact")
    },
    {
      id: "action-download-cv",
      group: ui.palette.groups.open,
      label: ui.palette.cmd.downloadCv,
      hint: ui.palette.cmd.downloadCvHint,
      keywords: "cv pdf download resume curriculum descarregar",
      run: () => {
        const a = document.createElement("a");
        a.href = ui.sections.cvPdfHref;
        a.download = ui.sections.cvPdfFilename;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    },
    {
      id: "action-copy-email",
      group: ui.palette.groups.copy,
      label: ui.palette.cmd.copyEmail(profile.email),
      hint: ui.palette.cmd.clipboardHint,
      keywords: `email mail contact contacto copiar ${profile.email}`,
      run: () => {
        void copyText(profile.email);
      }
    },
    {
      id: "action-lang",
      group: ui.palette.groups.lang,
      label: ui.palette.cmd.switchLang(nextLang),
      hint: ui.palette.cmd.currentLang(currentLocale),
      keywords: "language idioma pt en português english translate",
      run: () => {
        toggleLocale();
      }
    },
    {
      id: "action-theme",
      group: ui.palette.groups.theme,
      label: ui.palette.cmd.switchTheme(nextTheme),
      hint: ui.palette.cmd.currentTheme(currentTheme),
      keywords: "theme tema dark light claro escuro monochrome appearance",
      run: () => {
        toggleTheme();
      }
    },
    {
      id: "action-certs-all",
      group: ui.palette.groups.view,
      label: ui.palette.cmd.showAllCerts(profile.certifications.length),
      hint: ui.palette.cmd.filterHint,
      keywords: "certifications certificações all todas list",
      run: () => {
        renderCertifications(true);
        navigateHome("cv");
      }
    },
    {
      id: "action-certs-featured",
      group: ui.palette.groups.view,
      label: ui.palette.cmd.showFeaturedCerts(featuredCount),
      hint: ui.palette.cmd.filterHint,
      keywords: "certifications certificações featured destaque",
      run: () => {
        renderCertifications(false);
        navigateHome("cv");
      }
    },
    {
      id: "ext-github",
      group: ui.palette.groups.open,
      label: `github (@${profile.handle})`,
      hint: ui.palette.cmd.externalHint,
      keywords: "github source repositories",
      run: () => window.open(`https://github.com/${profile.handle}`, "_blank", "noreferrer")
    },
    {
      id: "ext-linkedin",
      group: ui.palette.groups.open,
      label: "linkedin (franciscorcastro)",
      hint: ui.palette.cmd.externalHint,
      keywords: "linkedin profile cv",
      run: () => window.open("https://www.linkedin.com/in/franciscorcastro/", "_blank", "noreferrer")
    },
    {
      id: "ext-llms",
      group: ui.palette.groups.open,
      label: ui.palette.cmd.llmsTxt,
      hint: "/llms.txt",
      keywords: "llms.txt markdown llm agent",
      run: () => {
        window.location.href = "/llms.txt";
      }
    }
  ];
}

function renderPaletteList(): void {
  if (!paletteList || !paletteInput) return;
  const ui = getUi();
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
    paletteList.appendChild(el("div", "palette-empty", ui.palette.empty));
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

  if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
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

/* Initial render */
renderAll();
