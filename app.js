(function () {
  "use strict";

  var profile = window.PORTFOLIO_PROFILE;
  var projects = window.PORTFOLIO_PROJECTS || [];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function externalLink(href, label, className) {
    var a = el("a", className || "", label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noreferrer";
    return a;
  }

  /* Theme toggle */
  var themeToggle = document.getElementById("theme-toggle");
  function syncThemeLabel() {
    var isLight = document.documentElement.classList.contains("light");
    themeToggle.textContent = isLight ? "theme: light" : "theme: dark";
  }

  function toggleTheme() {
    var isLight = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    } catch (_) {}
    syncThemeLabel();
    return isLight ? "light" : "dark";
  }

  syncThemeLabel();
  themeToggle.addEventListener("click", toggleTheme);

  /* Copy buttons */
  function attachCopyHandler(button, getText) {
    button.addEventListener("click", function () {
      var text = getText();
      if (!navigator.clipboard) {
        button.textContent = "unsupported";
        return;
      }
      navigator.clipboard.writeText(text).then(function () {
        button.textContent = "copied";
        button.setAttribute("data-copied", "true");
        setTimeout(function () {
          button.textContent = "copy";
          button.removeAttribute("data-copied");
        }, 1600);
      });
    });
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    var targetId = btn.getAttribute("data-copy-target");
    attachCopyHandler(btn, function () {
      var target = document.getElementById(targetId);
      return target ? target.textContent.trim() : "";
    });
  });

  /* Hero */
  if (profile) {
    var headlineEl = document.getElementById("hero-headline");
    var locEl = document.getElementById("hero-location");
    var handleEl = document.getElementById("hero-handle");
    var cmdEl = document.getElementById("hero-cmd-text");
    var bioEl = document.getElementById("hero-bio");

    if (headlineEl) headlineEl.textContent = profile.headline;
    if (locEl) locEl.textContent = profile.location;
    if (handleEl) handleEl.textContent = "@" + profile.handle;
    if (cmdEl) cmdEl.textContent = profile.quickCmd;

    if (bioEl && Array.isArray(profile.bio)) {
      profile.bio.forEach(function (paragraph) {
        bioEl.appendChild(el("p", "", paragraph));
      });
    }
  }

  /* Projects */
  var projectsGrid = document.getElementById("projects-grid");
  var projectsMeta = document.getElementById("projects-meta");
  if (projectsMeta) {
    projectsMeta.textContent =
      projects.length +
      (projects.length === 1 ? " project" : " projects") +
      " \u00b7 add entries in data/projects.js";
  }

  if (projectsGrid) {
    projects.forEach(function (project) {
      var card = el("article", "project-card" + (project.featured ? " featured" : ""));

      var main = el("div", "project-main");
      var top = el("div", "project-top");
      top.appendChild(el("h3", "project-name", project.name));

      var metaParts = [project.version, project.language, project.license, project.status]
        .filter(Boolean)
        .join(" \u00b7 ");
      top.appendChild(el("span", "project-meta", metaParts));
      main.appendChild(top);

      if (project.tagline) {
        main.appendChild(el("p", "project-tagline", project.tagline));
      }
      if (project.summary) {
        main.appendChild(el("p", "project-summary", project.summary));
      }
      if (Array.isArray(project.highlights) && project.highlights.length > 0) {
        var ul = el("ul", "project-highlights");
        project.highlights.forEach(function (item) {
          ul.appendChild(el("li", "", item));
        });
        main.appendChild(ul);
      }
      if (Array.isArray(project.links) && project.links.length > 0) {
        var linksRow = el("div", "project-links");
        project.links.forEach(function (link) {
          linksRow.appendChild(externalLink(link.href, link.label));
        });
        main.appendChild(linksRow);
      }

      card.appendChild(main);

      if (project.installCmd || project.installNote) {
        var side = el("div", "project-side");
        var box = el("div", "project-box");
        box.appendChild(el("span", "project-box-label", project.installLabel || "install"));

        if (project.installCmd) {
          var cmdBar = el("div", "cmd-bar");
          var code = el("code");
          code.appendChild(el("span", "cmd-prompt", "$"));
          var cmdSpan = el("span", "", project.installCmd);
          code.appendChild(cmdSpan);
          cmdBar.appendChild(code);

          var copyBtn = el("button", "copy-btn", "copy");
          copyBtn.type = "button";
          attachCopyHandler(copyBtn, function () {
            return project.installCmd;
          });
          cmdBar.appendChild(copyBtn);
          box.appendChild(cmdBar);
        }

        if (project.installNote) {
          box.appendChild(el("p", "project-meta", project.installNote));
        }

        side.appendChild(box);

        if (project.slug === "fush") {
          var previewBox = el("div", "project-box");
          previewBox.appendChild(el("span", "project-box-label", "session preview"));
          var pre = el(
            "pre",
            "code-block",
            "~> fush --profile readonly\n" +
              "profile: readonly (allow-list: status, prompt_pwd)\n" +
              "~> set -U EDITOR nvim\n" +
              "~> update --check\n" +
              "fush v0.2.6 is up to date"
          );
          previewBox.appendChild(pre);
          side.appendChild(previewBox);
        }

        card.appendChild(side);
      }

      projectsGrid.appendChild(card);
    });
  }

  /* Experience */
  var expLedger = document.getElementById("experience-ledger");
  if (expLedger && profile && Array.isArray(profile.experience)) {
    profile.experience.forEach(function (item) {
      var row = el("article", "ledger-row");

      var periodCol = el("div", "ledger-period", item.period);
      if (item.location) {
        periodCol.appendChild(el("span", "ledger-location", item.location));
      }

      var roleCol = el("div");
      roleCol.appendChild(el("h3", "ledger-role", item.role));
      roleCol.appendChild(el("span", "ledger-org", item.org));

      var descCol = el("p", "ledger-desc", item.description || "");

      row.appendChild(periodCol);
      row.appendChild(roleCol);
      row.appendChild(descCol);
      expLedger.appendChild(row);
    });
  }

  /* Skills & Languages */
  var skillsMatrix = document.getElementById("skills-matrix");
  if (skillsMatrix && profile && Array.isArray(profile.skillGroups)) {
    profile.skillGroups.forEach(function (group) {
      var cell = el("div", "matrix-cell");
      cell.appendChild(el("h3", "matrix-title", group.title));
      var ul = el("ul", "matrix-list");
      group.items.forEach(function (skill) {
        ul.appendChild(el("li", "", skill));
      });
      cell.appendChild(ul);
      skillsMatrix.appendChild(cell);
    });
  }

  var languagesRow = document.getElementById("languages-row");
  if (languagesRow && profile && Array.isArray(profile.languages)) {
    profile.languages.forEach(function (lang) {
      var cell = el("div", "matrix-cell");
      var li = el("div", "pane-item-head");
      li.appendChild(el("span", "matrix-title", lang.name));
      li.appendChild(el("span", "matrix-muted", lang.level));
      cell.appendChild(li);
      languagesRow.appendChild(cell);
    });
  }

  /* Education & Volunteering */
  var eduList = document.getElementById("education-list");
  if (eduList && profile && Array.isArray(profile.education)) {
    profile.education.forEach(function (edu) {
      var item = el("div");
      var head = el("div", "pane-item-head");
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

  var volList = document.getElementById("volunteering-list");
  if (volList && profile && Array.isArray(profile.volunteering)) {
    profile.volunteering.forEach(function (vol) {
      var item = el("div");
      var head = el("div", "pane-item-head");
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
  var certsGrid = document.getElementById("certifications-grid");
  var btnFeatured = document.getElementById("cert-filter-featured");
  var btnAll = document.getElementById("cert-filter-all");

  if (profile && Array.isArray(profile.certifications)) {
    var featuredCount = profile.certifications.filter(function (c) {
      return c.featured;
    }).length;
    if (btnFeatured) btnFeatured.textContent = "featured (" + featuredCount + ")";
    if (btnAll) btnAll.textContent = "all (" + profile.certifications.length + ")";
  }

  function renderCertifications(showAll) {
    if (!certsGrid || !profile || !Array.isArray(profile.certifications)) return;
    certsGrid.textContent = "";

    var list = showAll
      ? profile.certifications
      : profile.certifications.filter(function (c) {
          return c.featured;
        });

    list.forEach(function (cert) {
      var card = el("article", "cert-card");

      if (cert.url) {
        card.appendChild(externalLink(cert.url, cert.name, "cert-name"));
      } else {
        card.appendChild(el("span", "cert-name", cert.name));
      }

      var meta = el("div", "cert-meta");
      meta.appendChild(el("span", "", cert.authority));
      var rightText = cert.license ? cert.date + " \u00b7 " + cert.license : cert.date;
      meta.appendChild(el("span", "", rightText));

      card.appendChild(meta);
      certsGrid.appendChild(card);
    });

    if (btnFeatured && btnAll) {
      btnFeatured.setAttribute("aria-pressed", showAll ? "false" : "true");
      btnAll.setAttribute("aria-pressed", showAll ? "true" : "false");
    }
  }

  renderCertifications(false);
  if (btnFeatured) {
    btnFeatured.addEventListener("click", function () {
      renderCertifications(false);
    });
  }
  if (btnAll) {
    btnAll.addEventListener("click", function () {
      renderCertifications(true);
    });
  }

  /* Interactive Terminal */
  var termOut = document.getElementById("terminal-output");
  var termForm = document.getElementById("terminal-form");
  var termInput = document.getElementById("terminal-input");
  var termStatus = document.getElementById("terminal-status");

  function appendTermLine(text, cls) {
    if (!termOut) return;
    termOut.appendChild(el("div", "term-line" + (cls ? " " + cls : ""), text));
  }

  function appendSpacer() {
    if (!termOut) return;
    termOut.appendChild(el("div", "term-spacer"));
  }

  function runCommand(raw) {
    var cmd = (raw || "").trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      termOut.textContent = "";
      if (termStatus) termStatus.textContent = "cleared";
      return;
    }

    appendTermLine("$ " + cmd, "term-bright");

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
      appendTermLine(profile.name + " (@" + profile.handle + ")", "term-auto");
      appendTermLine(profile.headline + " \u00b7 " + profile.location);
      appendTermLine("focus: PostgreSQL, Python/R analytics, agentic AI, Rust CLI tooling");
      appendTermLine("github: https://github.com/colherdesopa");
    } else if (cmd === "projects" || cmd === "fush") {
      projects.forEach(function (p) {
        appendTermLine(p.name + " (" + p.version + ") \u00b7 " + p.language + " \u00b7 " + p.license, "term-auto");
        appendTermLine("  " + p.tagline);
        if (p.installCmd) {
          appendTermLine("  install: " + p.installCmd, "term-dim");
        }
      });
    } else if (cmd === "exp" || cmd === "experience") {
      profile.experience.slice(0, 4).forEach(function (e) {
        appendTermLine(e.period + "  " + e.role + " @ " + e.org, "term-auto");
      });
    } else if (cmd === "skills") {
      profile.skillGroups.forEach(function (g) {
        appendTermLine(g.title + ": " + g.items.join(", "));
      });
      appendTermLine(
        "Languages: " +
          profile.languages
            .map(function (l) {
              return l.name + " (" + l.level + ")";
            })
            .join(", "),
        "term-dim"
      );
    } else if (cmd === "certs") {
      profile.certifications
        .filter(function (c) {
          return c.featured;
        })
        .forEach(function (c) {
          appendTermLine(c.date + "  " + c.name + " (" + c.authority + ")", "term-auto");
        });
    } else if (cmd === "theme") {
      var mode = toggleTheme();
      appendTermLine("theme switched to " + mode, "term-auto");
    } else {
      appendTermLine("command not found: " + cmd + " (try `help`)", "term-dim");
    }

    appendSpacer();
    termOut.scrollTop = termOut.scrollHeight;
    if (termStatus) termStatus.textContent = "last: " + cmd;
  }

  /* Initial terminal readout */
  if (termOut && profile) {
    appendTermLine("fc-shell v1.0 \u00b7 colherdesopa.github.io", "term-bright");
    appendSpacer();
    runCommand("whoami");
    runCommand("projects");
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = termInput.value;
      termInput.value = "";
      runCommand(val);
    });
  }

  document.querySelectorAll("[data-cmd]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      runCommand(btn.getAttribute("data-cmd"));
    });
  });
})();
