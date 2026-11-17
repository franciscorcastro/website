# Francisco Castro — Portfolio (`colherdesopa.github.io`)

Static portfolio site for Francisco Castro (`@colherdesopa`), built with an `fx.sh`-inspired monochrome terminal aesthetic in a full-width responsive layout.

## Structure

- `index.html` — Page shell and section layout
- `styles.css` — Monochrome dark/light tokens, Geist Mono typography, hairline grid
- `data/profile.js` — Bio, experience, skills, languages, education, volunteering, certifications
- `data/projects.js` — Project list (currently seeded with `fush`)
- `app.js` — DOM rendering, certification filter, clipboard copy, theme toggle, interactive terminal
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow

## Adding projects

Append an object to `window.PORTFOLIO_PROJECTS` in `data/projects.js`:

```js
{
  slug: "my-project",
  name: "my-project",
  featured: false, // true spans full width on desktop
  version: "v0.1.0",
  language: "Python",
  license: "MIT",
  status: "active",
  tagline: "Short one-line summary.",
  summary: "Longer description of what it does and why.",
  highlights: [
    "Key capability one",
    "Key capability two"
  ],
  installLabel: "install", // optional
  installCmd: "pip install my-project", // optional
  links: [
    { label: "source", href: "https://github.com/colherdesopa/my-project" }
  ]
}
```

## Local preview

```bash
python3 -m http.server 8000
```

## Publishing on GitHub Pages (`colherdesopa.github.io`)

This repository is currently private. On GitHub Free, GitHub Pages requires a public repository:

1. Open **Settings → General → Danger Zone → Change visibility → Public** on `colherdesopa/colherdesopa.github.io`.
2. Open **Settings → Pages → Source** and select **GitHub Actions**.
3. Push to `main` (or trigger the **Deploy portfolio to GitHub Pages** workflow manually) to publish at `https://colherdesopa.github.io/`.
