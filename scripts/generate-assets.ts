import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { profile } from "../src/data/profile";
import { projects } from "../src/data/projects";
import githubMetaRaw from "../src/data/github-meta.json";
import type { GithubMetaMap } from "../src/types";

const SITE_URL = "https://francisco.nrio.eu";
const PUBLIC_DIR = resolve(import.meta.dir, "../public");
const githubMeta = githubMetaRaw as GithubMetaMap;

const FONT_CANDIDATES = [
  "/usr/share/fonts/Adwaita/AdwaitaMono-Regular.ttf",
  "/usr/share/fonts/Adwaita/AdwaitaMono-Bold.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
  "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
  "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf"
];

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${profile.name} (@${profile.handle})`);
  lines.push("");
  lines.push(
    `> ${profile.headline} based in ${profile.location}. Working across database engineering, analytics, agentic AI software, and Windows-native Rust CLI tooling.`
  );
  lines.push("");
  lines.push(`- Website: ${SITE_URL}/`);
  lines.push(`- Email: ${profile.email}`);
  lines.push(`- GitHub: https://github.com/${profile.handle}`);
  lines.push(`- LinkedIn: https://www.linkedin.com/in/franciscorcastro/`);
  lines.push(`- Open to: ${profile.openTo.join(", ")}`);
  lines.push("");

  lines.push("## Bio");
  lines.push("");
  for (const p of profile.bio) {
    lines.push(p);
    lines.push("");
  }

  lines.push("## Projects");
  lines.push("");
  for (const project of projects) {
    const meta = project.repo ? githubMeta[project.repo] : undefined;
    const version = meta?.latestTag ?? project.version;
    lines.push(`### ${project.name} (${version})`);
    lines.push("");
    lines.push(`${project.tagline}`);
    lines.push("");
    lines.push(project.summary);
    lines.push("");
    lines.push(`- Deep dive: ${SITE_URL}/?project=${encodeURIComponent(project.slug)}`);
    lines.push(`- Language / License: ${project.language} / ${project.license}`);
    if (meta) {
      lines.push(`- GitHub: ${meta.htmlUrl} (${meta.stars} stars, pushed ${meta.pushedAt.slice(0, 10)})`);
    }
    if (project.installCmd) {
      lines.push(`- Quick install: \`${project.installCmd}\``);
    }
    for (const h of project.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push("");
  }

  lines.push("## Experience");
  lines.push("");
  for (const exp of profile.experience) {
    lines.push(`- **${exp.role}**, ${exp.org} (${exp.period} · ${exp.location}): ${exp.description}`);
  }
  lines.push("");

  lines.push("## Skills & Languages");
  lines.push("");
  for (const group of profile.skillGroups) {
    lines.push(`- **${group.title}**: ${group.items.join(", ")}`);
  }
  lines.push(
    `- **Languages**: ${profile.languages.map((l) => `${l.name} (${l.level})`).join(", ")}`
  );
  lines.push("");

  lines.push("## Education");
  lines.push("");
  for (const edu of profile.education) {
    lines.push(`- **${edu.school}** — ${edu.degree} (${edu.period})${edu.note ? `. ${edu.note}` : ""}`);
  }
  lines.push("");

  lines.push("## Featured Certifications");
  lines.push("");
  for (const cert of profile.certifications.filter((c) => c.featured)) {
    lines.push(
      `- ${cert.name} — ${cert.authority} (${cert.date})${cert.url ? ` · ${cert.url}` : ""}`
    );
  }
  lines.push("");

  return lines.join("\n");
}

function buildRobotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `# llms.txt: ${SITE_URL}/llms.txt`,
    ""
  ].join("\n");
}

function buildSitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    `${SITE_URL}/`,
    ...projects.map((p) => `${SITE_URL}/?project=${encodeURIComponent(p.slug)}`)
  ];

  const entries = urls
    .map(
      (loc) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildOgSvg(fontFamily: string): string {
  const lead = projects[0];
  const leadMeta = lead?.repo ? githubMeta[lead.repo] : undefined;
  const leadTag = leadMeta?.latestTag ?? lead?.version ?? "v0.2.6";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff" />
  <line x1="0" y1="88" x2="1200" y2="88" stroke="#e5e5e5" stroke-width="1" />
  <line x1="0" y1="542" x2="1200" y2="542" stroke="#e5e5e5" stroke-width="1" />
  <line x1="72" y1="0" x2="72" y2="630" stroke="#e5e5e5" stroke-width="1" />
  <line x1="1128" y1="0" x2="1128" y2="630" stroke="#e5e5e5" stroke-width="1" />

  <text x="108" y="54" font-family="${fontFamily}" font-size="18" font-weight="700" fill="#171717">fc / colherdesopa</text>
  <text x="1092" y="54" text-anchor="end" font-family="${fontFamily}" font-size="18" fill="#525252">francisco.nrio.eu</text>

  <circle cx="114" cy="176" r="5" fill="#171717" />
  <text x="132" y="182" font-family="${fontFamily}" font-size="18" fill="#525252">${escapeXml(profile.headline)} · ${escapeXml(profile.location)}</text>

  <text x="108" y="264" font-family="${fontFamily}" font-size="56" font-weight="700" fill="#171717">${escapeXml(profile.name)}</text>

  <text x="108" y="324" font-family="${fontFamily}" font-size="22" fill="#525252">PostgreSQL &amp; data engineering, agentic AI workflows,</text>
  <text x="108" y="358" font-family="${fontFamily}" font-size="22" fill="#525252">and Windows-native Rust CLI tooling.</text>

  <rect x="108" y="416" width="984" height="76" rx="2" fill="#fafafa" stroke="#e5e5e5" stroke-width="1" />
  <text x="132" y="461" font-family="${fontFamily}" font-size="20" fill="#737373">$</text>
  <text x="156" y="461" font-family="${fontFamily}" font-size="20" font-weight="700" fill="#171717">${escapeXml(lead?.name ?? "fush")} (${escapeXml(leadTag)})</text>
  <text x="410" y="461" font-family="${fontFamily}" font-size="19" fill="#525252">Windows-native fish-like shell in Rust</text>

  <text x="108" y="594" font-family="${fontFamily}" font-size="17" fill="#525252">${escapeXml(profile.email)}</text>
  <text x="1092" y="594" text-anchor="end" font-family="${fontFamily}" font-size="17" fill="#525252">github.com/${escapeXml(profile.handle)}</text>
</svg>`;
}

function buildFaviconSvg(fontFamily: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="4" fill="#171717" />
  <text x="32" y="41" text-anchor="middle" font-family="${fontFamily}" font-size="26" font-weight="700" fill="#ffffff">fc</text>
</svg>`;
}

function resolveFontConfig(): { fontFiles: string[]; fontFamily: string } {
  const existing = FONT_CANDIDATES.filter((p) => existsSync(p));
  if (existing.some((p) => p.includes("AdwaitaMono"))) {
    return { fontFiles: existing, fontFamily: "Adwaita Mono" };
  }
  if (existing.some((p) => p.includes("DejaVuSansMono"))) {
    return { fontFiles: existing, fontFamily: "DejaVu Sans Mono" };
  }
  if (existing.some((p) => p.includes("LiberationMono"))) {
    return { fontFiles: existing, fontFamily: "Liberation Mono" };
  }
  return { fontFiles: [], fontFamily: "monospace" };
}

async function main(): Promise<void> {
  await mkdir(PUBLIC_DIR, { recursive: true });

  await writeFile(resolve(PUBLIC_DIR, "llms.txt"), buildLlmsTxt(), "utf8");
  await writeFile(resolve(PUBLIC_DIR, "robots.txt"), buildRobotsTxt(), "utf8");
  await writeFile(resolve(PUBLIC_DIR, "sitemap.xml"), buildSitemapXml(), "utf8");

  const { fontFiles, fontFamily } = resolveFontConfig();
  if (fontFiles.length > 0) {
    const ogResvg = new Resvg(buildOgSvg(fontFamily), {
      font: {
        fontFiles,
        loadSystemFonts: false,
        defaultFontFamily: fontFamily
      }
    });
    await writeFile(resolve(PUBLIC_DIR, "og.png"), ogResvg.render().asPng());

    const favResvg = new Resvg(buildFaviconSvg(fontFamily), {
      font: {
        fontFiles,
        loadSystemFonts: false,
        defaultFontFamily: fontFamily
      }
    });
    await writeFile(resolve(PUBLIC_DIR, "favicon.png"), favResvg.render().asPng());
    console.log(`[generate-assets] wrote llms.txt, robots.txt, sitemap.xml, og.png, favicon.png (font: ${fontFamily})`);
  } else {
    console.log("[generate-assets] wrote llms.txt, robots.txt, sitemap.xml (no mono TTF found; kept committed PNGs)");
  }
}

await main();
