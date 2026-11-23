# Francisco Castro — Portfolio (`francisco.nrio.eu`)

TypeScript + Vite portfolio site for Francisco Castro (`@franciscorcastro`), built with an `fx.sh`-inspired monochrome terminal aesthetic in a full-width responsive layout (light theme default, dark mode toggle, `Ctrl/Cmd+K` or `/` command palette).

## Structure

- `index.html` — Page shell, OG/Twitter metadata, `Contact` section, command palette modal, and `?project=<slug>` detail container
- `src/main.ts` — DOM rendering, live GitHub metadata display, `?project=<slug>` deep-dive routing, command palette, certification filter, clipboard copy, theme toggle
- `src/styles.css` — Monochrome light/dark tokens, Geist Mono typography, hairline grid
- `src/types.ts` — TypeScript interfaces for profile, projects, deep dives, and GitHub metadata
- `src/data/profile.ts` — Bio, `email`, `openTo`, experience, skills, languages, education, volunteering, certifications
- `src/data/projects.ts` — Project list (seeded with `fush` including `deepDive` architecture notes)
- `src/data/github-meta.json` — Cached GitHub repo/release metadata refreshed by `bun run sync`
- `scripts/sync-github.ts` — Build-time GitHub API sync for projects with `repo: "owner/name"`
- `scripts/generate-assets.ts` — Generates `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`, `public/og.png`, and `public/favicon.png`
- `public/CNAME` — Custom domain (`francisco.nrio.eu`)
- `public/.nojekyll` — Disables Jekyll processing on GitHub Pages
- `.github/workflows/deploy.yml` — Weekly + push-triggered GitHub sync, asset generation, TypeScript check, Vite build, and GitHub Pages deploy

## Adding projects

Append a typed `Project` object to `projects` in `src/data/projects.ts`:

```ts
{
  slug: "my-project",
  name: "my-project",
  repo: "franciscorcastro/my-project", // optional: enables `bun run sync`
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
    { label: "source", href: "https://github.com/franciscorcastro/my-project" }
  ],
  deepDive: { // optional: enables ?project=my-project view
    overview: "Architectural background and problem statement.",
    stack: [{ label: "language", value: "Rust" }],
    sections: [
      {
        title: "Design notes",
        body: ["Paragraphs explaining key decisions."]
      }
    ]
  }
}
```

## Local preview & scripts

```bash
bun install
bun run dev
```

Refresh GitHub metadata and generated static assets, then typecheck and build:

```bash
bun run build:full
bun run preview
```

Individual commands:
- `bun run sync` — fetch latest stars, push timestamp, and release tag from GitHub into `src/data/github-meta.json`
- `bun run assets` — regenerate `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`, `public/og.png`, and `public/favicon.png`
- `bun run build` — run `tsc --noEmit && vite build`

## Publishing on GitHub Pages (`https://francisco.nrio.eu`)

This repository is currently private. On GitHub Free, GitHub Pages requires a public repository:

1. Add a DNS `CNAME` record for `francisco` on `nrio.eu` pointing to `franciscorcastro.github.io`.
2. Open **Settings → General → Danger Zone → Change visibility → Public** on `franciscorcastro/website`.
3. Open **Settings → Pages → Source**, select **GitHub Actions**, and set the custom domain to `francisco.nrio.eu` (with **Enforce HTTPS** enabled once DNS propagates).
4. Push to `main` (or trigger **Deploy portfolio to GitHub Pages** manually) to publish at `https://francisco.nrio.eu/`.
