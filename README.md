# Francisco Castro — Portfolio (`francisco.nrio.eu`)

TypeScript + Vite portfolio site for Francisco Castro (`@colherdesopa`), built with an `fx.sh`-inspired monochrome terminal aesthetic in a full-width responsive layout.

## Structure

- `index.html` — Page shell and section layout
- `src/main.ts` — DOM rendering, certification filter, clipboard copy, theme toggle, interactive terminal
- `src/styles.css` — Monochrome dark/light tokens, Geist Mono typography, hairline grid
- `src/types.ts` — TypeScript interfaces for profile and project entries
- `src/data/profile.ts` — Bio, experience, skills, languages, education, volunteering, certifications
- `src/data/projects.ts` — Project list (currently seeded with `fush`)
- `public/CNAME` — Custom domain (`francisco.nrio.eu`)
- `public/.nojekyll` — Disables Jekyll processing on GitHub Pages
- `.github/workflows/deploy.yml` — TypeScript check, Vite build, and GitHub Pages deploy

## Adding projects

Append a typed `Project` object to `projects` in `src/data/projects.ts`:

```ts
{
  slug: "my-project",
  name: "my-project",
  featured: false, // true spans full width on desktop
  version: "v0.1.0",
  language: "Rust",
  license: "MIT",
  status: "active",
  tagline: "Short one-line summary.",
  summary: "Longer description of what it does and why.",
  highlights: [
    "Key capability one",
    "Key capability two"
  ],
  installLabel: "install", // optional
  installCmd: "cargo install my-project", // optional
  links: [
    { label: "source", href: "https://github.com/colherdesopa/my-project" }
  ]
}
```

## Local preview

```bash
bun install
bun run dev
```

Or typecheck and build for production:

```bash
bun run build
bun run preview
```

## Publishing on GitHub Pages (`https://francisco.nrio.eu`)

This repository is currently private. On GitHub Free, GitHub Pages requires a public repository:

1. Add a DNS `CNAME` record for `francisco` on `nrio.eu` pointing to `colherdesopa.github.io`.
2. Open **Settings → General → Danger Zone → Change visibility → Public** on `colherdesopa/website`.
3. Open **Settings → Pages → Source**, select **GitHub Actions**, and set the custom domain to `francisco.nrio.eu` (with **Enforce HTTPS** enabled once DNS propagates).
4. Push to `main` (or trigger **Deploy portfolio to GitHub Pages** manually) to publish at `https://francisco.nrio.eu/`.
