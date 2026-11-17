import "./styles.css";
import { profile } from "./data/profile";
import { projects } from "./data/projects";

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

/* Theme toggle */
const themeToggle = document.getElementById("theme-toggle") as HTMLButtonElement | null;

function syncThemeLabel(): void {
  if (!themeToggle) return;
  const isLight = document.documentElement.classList.contains("light");
  themeToggle.textContent = isLight ? "theme: light" : "theme: dark";
}

function toggleTheme(): "light" | "dark" {
  const isLight = document.documentElement.classList.toggle("light");
  try {
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  } catch {
    // ignore storage failures in restricted contexts
  }
  syncThemeLabel();
  return isLight ? "light" : "dark";
}

syncThemeLabel();
themeToggle?.addEventListener("click", () => {
  toggleTheme();
});

/* Copy buttons */
function attachCopyHandler(button: HTMLElement, getText: () => string): void {
  button.addEventListener("click", () => {
    const text = getText();
    if (!navigator.clipboard) {
      button.textContent = "unsupported";
      return;
    }
    void navigator.clipboard.writeText(text).then(() => {
      button.textContent = "copied";
      button.setAttribute("data-copied", "true");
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

/* Hero */
const headlineEl = document.getElementById("hero-headline");
const locEl = document.getElementById("hero-location");
const handleEl = document.getElementById("hero-handle");
const cmdEl = document.getElementById("hero-cmd-text");
const bioEl = document.getElementById("hero-bio");

if (headlineEl) headlineEl.textContent = profile.headline;
if (locEl) locEl.textContent = profile.location;
if (handleEl) handleEl.textContent = `@${profile.handle}`;
if (cmdEl) cmdEl.textContent = profile.quickCmd;

if (bioEl) {
  profile.bio.forEach((paragraph) => {
    bioEl.appendChild(el("p", undefined, paragraph));
  });
}

/* Projects */
const projectsGrid = document.getElementById("projects-grid");
const projectsMeta = document.getElementById("projects-meta");

if (projectsMeta) {
  const noun = projects.length === 1 ? "project" : "projects";
  projectsMeta.textContent = `${projects.length} ${noun} · add entries in src/data/projects.ts`;
}

if (projectsGrid) {
  projects.forEach((project) => {
    const card = el("article", `project-card${project.featured ? " featured" : ""}`);

    const main = el("div", "project-main");
    const top = el("div", "project-top");
    top.appendChild(el("h3", "project-name", project.name));

    const metaParts = [project.version, project.language, project.license, project.status]
      .filter(Boolean)
      .join(" · ");
    top.appendChild(el("span", "project-meta", metaParts));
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
    if (project.links.length > 0) {
      const linksRow = el("div", "project-links");
      project.links.forEach((link) => {
        linksRow.appendChild(externalLink(link.href, link.label));
      });
      main.appendChild(linksRow);
    }

    card.appendChild(main);

    if (project.installCmd || project.installNote || project.previewLines) {
      const side = el("div", "project-side");

      if (project.installCmd || project.installNote) {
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

        side.appendChild(box);
      }

      if (project.previewLines && project.previewLines.length > 0) {
        const previewBox = el("div", "project-box");
        previewBox.appendChild(el("span", "project-box-label", "session preview"));
        previewBox.appendChild(el("pre", "code-block", project.previewLines.join("\n")));
        side.appendChild(previewBox);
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

/* Interactive Terminal */
const termOut = document.getElementById("terminal-output");
const termForm = document.getElementById("terminal-form") as HTMLFormElement | null;
const termInput = document.getElementById("terminal-input") as HTMLInputElement | null;
const termStatus = document.getElementById("terminal-status");

function appendTermLine(text: string, cls?: string): void {
  if (!termOut) return;
  termOut.appendChild(el("div", `term-line${cls ? ` ${cls}` : ""}`, text));
}

function appendSpacer(): void {
  if (!termOut) return;
  termOut.appendChild(el("div", "term-spacer"));
}

function runCommand(raw: string): void {
  const cmd = raw.trim().toLowerCase();
  if (!cmd || !termOut) return;

  if (cmd === "clear") {
    termOut.textContent = "";
    if (termStatus) termStatus.textContent = "cleared";
    return;
  }

  appendTermLine(`$ ${cmd}`, "term-bright");

  if (cmd === "help") {
    appendTermLine("available commands:", "term-auto");
    appendTermLine("  whoami    profile summary & location");
    appendTermLine("  projects  seeded projects (currently: fush)");
    appendTermLine("  exp       work & diplomatic experience");
    appendTermLine("  skills    technical stack & languages");
    appendTermLine("  certs     featured credentials");
    appendTermLine("  theme     switch dark/light mode");
    appendTermLine("  clear     clear terminal output");
  } else if (cmd === "whoami") {
    appendTermLine(`${profile.name} (@${profile.handle})`, "term-auto");
    appendTermLine(`${profile.headline} · ${profile.location}`);
    appendTermLine("focus: PostgreSQL, data analytics, agentic AI, Rust CLI tooling");
    appendTermLine("github: https://github.com/colherdesopa");
  } else if (cmd === "projects" || cmd === "fush") {
    projects.forEach((p) => {
      appendTermLine(`${p.name} (${p.version}) · ${p.language} · ${p.license}`, "term-auto");
      appendTermLine(`  ${p.tagline}`);
      if (p.installCmd) {
        appendTermLine(`  install: ${p.installCmd}`, "term-dim");
      }
    });
  } else if (cmd === "exp" || cmd === "experience") {
    profile.experience.slice(0, 4).forEach((e) => {
      appendTermLine(`${e.period}  ${e.role} @ ${e.org}`, "term-auto");
    });
  } else if (cmd === "skills") {
    profile.skillGroups.forEach((g) => {
      appendTermLine(`${g.title}: ${g.items.join(", ")}`);
    });
    const langs = profile.languages.map((l) => `${l.name} (${l.level})`).join(", ");
    appendTermLine(`Languages: ${langs}`, "term-dim");
  } else if (cmd === "certs") {
    profile.certifications
      .filter((c) => c.featured)
      .forEach((c) => {
        appendTermLine(`${c.date}  ${c.name} (${c.authority})`, "term-auto");
      });
  } else if (cmd === "theme") {
    const mode = toggleTheme();
    appendTermLine(`theme switched to ${mode}`, "term-auto");
  } else {
    appendTermLine(`command not found: ${cmd} (try \`help\`)`, "term-dim");
  }

  appendSpacer();
  termOut.scrollTop = termOut.scrollHeight;
  if (termStatus) termStatus.textContent = `last: ${cmd}`;
}

if (termOut) {
  appendTermLine("fc-shell v1.0 · francisco.nrio.eu", "term-bright");
  appendSpacer();
  runCommand("whoami");
  runCommand("projects");
}

termForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!termInput) return;
  const val = termInput.value;
  termInput.value = "";
  runCommand(val);
});

document.querySelectorAll<HTMLElement>("[data-cmd]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cmd = btn.getAttribute("data-cmd");
    if (cmd) runCommand(cmd);
  });
});
