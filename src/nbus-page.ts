import "./styles.css";
import { NBUS_COPY } from "./nbus/i18n";
import type { NbusLocale } from "./nbus/types";
import { mountNbusWidget } from "./nbus/widget";

const THEME_KEY = "portfolio-theme";
const LANG_KEY = "portfolio-lang";

let locale: NbusLocale = (() => {
  try {
    return localStorage.getItem(LANG_KEY) === "pt" ? "pt" : "en";
  } catch {
    return "en";
  }
})();

const backLink = document.getElementById("nbus-back-link") as HTMLAnchorElement | null;
const brandLink = document.getElementById("nbus-brand-link") as HTMLAnchorElement | null;
const subtitleEl = document.getElementById("nbus-nav-subtitle");
const langToggle = document.getElementById("lang-toggle") as HTMLButtonElement | null;
const themeToggle = document.getElementById("theme-toggle") as HTMLButtonElement | null;
const headingEl = document.getElementById("nbus-page-heading-text");
const hintEl = document.getElementById("nbus-page-hint");
const rootEl = document.getElementById("nbus-app-root");
const footerSourceEl = document.getElementById("nbus-footer-source");
const footerKeysEl = document.getElementById("nbus-footer-keys");

function isDark(): boolean {
  return document.documentElement.classList.contains("dark");
}

function syncChrome(): void {
  const c = NBUS_COPY[locale];
  document.documentElement.lang = locale;
  if (backLink) backLink.textContent = c.backToPortfolio;
  if (subtitleEl) subtitleEl.textContent = c.navSubtitle;
  if (headingEl) headingEl.textContent = c.lookupHeading;
  if (hintEl) hintEl.textContent = c.lookupHintStandalone;
  if (footerSourceEl) footerSourceEl.textContent = c.footerSource;
  if (footerKeysEl) footerKeysEl.textContent = c.footerKeys;

  if (themeToggle) {
    themeToggle.textContent =
      locale === "pt"
        ? isDark()
          ? "tema: escuro"
          : "tema: claro"
        : isDark()
          ? "theme: dark"
          : "theme: light";
  }

  if (langToggle) {
    langToggle.textContent = "";
    const enSpan = document.createElement("span");
    enSpan.className = locale === "en" ? "lang-opt is-active" : "lang-opt";
    enSpan.textContent = "EN";
    const sep = document.createElement("span");
    sep.className = "lang-sep";
    sep.textContent = "/";
    const ptSpan = document.createElement("span");
    ptSpan.className = locale === "pt" ? "lang-opt is-active" : "lang-opt";
    ptSpan.textContent = "PT";
    langToggle.append(enSpan, sep, ptSpan);
  }
}

const widget = rootEl
  ? mountNbusWidget(rootEl, {
      locale,
      mode: "standalone"
    })
  : null;

themeToggle?.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // ignore
  }
  syncChrome();
});

langToggle?.addEventListener("click", () => {
  locale = locale === "en" ? "pt" : "en";
  try {
    localStorage.setItem(LANG_KEY, locale);
  } catch {
    // ignore
  }
  syncChrome();
  widget?.setLocale(locale);
});

brandLink?.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  widget?.reset();
});

syncChrome();
