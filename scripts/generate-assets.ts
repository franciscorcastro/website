import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import PDFDocument from "pdfkit";
import { profilesByLocale } from "../src/data/profile";
import { projectsByLocale } from "../src/data/projects";
import { contributionsByLocale } from "../src/data/contributions";
import githubMetaRaw from "../src/data/github-meta.json";
import type { GithubMetaMap, Locale } from "../src/types";

const SITE_URL = "https://francisco.nrio.eu";
const PUBLIC_DIR = resolve(import.meta.dir, "../public");
const githubMeta = githubMetaRaw as GithubMetaMap;
const profile = profilesByLocale.en;
const projects = projectsByLocale.en;
const contributions = contributionsByLocale.en;

const FONT_PAIRS: { regular: string; bold: string; family: string }[] = [
  {
    regular: "/usr/share/fonts/Adwaita/AdwaitaMono-Regular.ttf",
    bold: "/usr/share/fonts/Adwaita/AdwaitaMono-Bold.ttf",
    family: "Adwaita Mono"
  },
  {
    regular: "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    bold: "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
    family: "DejaVu Sans Mono"
  },
  {
    regular: "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
    bold: "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
    family: "Liberation Mono"
  }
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
    `> ${profile.headline} · ${profile.location}. Working across supply chain & transportation tech, Blue Yonder LBS/TMS integrations, transportation optimization, agentic AI workflows, and developer tooling.`
  );
  lines.push("");
  lines.push(`- Website: ${SITE_URL}/`);
  lines.push(`- CV (PDF, EN): ${SITE_URL}/cv.pdf`);
  lines.push(`- CV (PDF, PT): ${SITE_URL}/cv-pt.pdf`);
  lines.push(`- Email: ${profile.email}`);
  lines.push(`- GitHub: https://github.com/${profile.handle}`);
  lines.push(`- LinkedIn: https://www.linkedin.com/in/franciscorcastro/`);
  lines.push("");

  lines.push("## Bio");
  lines.push("");
  for (const p of profile.bio) {
    lines.push(p);
    lines.push("");
  }

  const appendProjectsBlock = (heading: string, list: typeof projects) => {
    lines.push(`## ${heading}`);
    lines.push("");
    for (const project of list) {
      const meta = project.repo ? githubMeta[project.repo] : undefined;
      const version = meta?.latestTag ?? project.version;
      lines.push(version ? `### ${project.name} (${version})` : `### ${project.name}`);
      lines.push("");
      lines.push(`${project.tagline}`);
      lines.push("");
      lines.push(project.summary);
      lines.push("");
      if (project.liveAppHref) {
        lines.push(`- Live app: ${SITE_URL}${project.liveAppHref}`);
      }
      const langLicense = [project.language, project.license].filter(Boolean).join(" / ");
      if (langLicense) {
        lines.push(`- Domain / License: ${langLicense}`);
      }
      if (meta) {
        const repoStats =
          meta.stars > 0
            ? `${meta.stars} stars, pushed ${meta.pushedAt.slice(0, 10)}`
            : `pushed ${meta.pushedAt.slice(0, 10)}`;
        lines.push(`- GitHub: ${meta.htmlUrl} (${repoStats})`);
      }
      if (project.quickCmd) {
        lines.push(`- Quick command: \`${project.quickCmd}\``);
      }
      for (const h of project.highlights) {
        lines.push(`- ${h}`);
      }
      lines.push("");
    }
  };

  appendProjectsBlock(
    "Personal Projects",
    projects.filter((p) => p.kind !== "case-study")
  );
  appendProjectsBlock(
    "Selected Work",
    projects.filter((p) => p.kind === "case-study")
  );

  lines.push("## Open Source Contributions");
  lines.push("");
  for (const item of contributions) {
    const stars = githubMeta[item.repo]?.stars ?? item.stars;
    lines.push(`- **${item.repo}** (${stars.toLocaleString("en-US")}★ · ${item.language}): ${item.summary} (${item.url})`);
  }
  lines.push("");

  lines.push("## Experience");
  lines.push("");
  for (const exp of profile.experience) {
    lines.push(`- **${exp.role}**, ${exp.org} (${exp.period} · ${exp.location}): ${exp.description}`);
    if (exp.highlights) {
      for (const bullet of exp.highlights) {
        lines.push(`  - ${bullet}`);
      }
    }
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
    ...projects.filter((p) => Boolean(p.liveAppHref)).map((p) => `${SITE_URL}${p.liveAppHref}`)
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
  const shortHeadline = profile.headline.split(" · ")[0] ?? profile.headline;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff" />
  <line x1="0" y1="88" x2="1200" y2="88" stroke="#e5e5e5" stroke-width="1" />
  <line x1="0" y1="542" x2="1200" y2="542" stroke="#e5e5e5" stroke-width="1" />
  <line x1="72" y1="0" x2="72" y2="630" stroke="#e5e5e5" stroke-width="1" />
  <line x1="1128" y1="0" x2="1128" y2="630" stroke="#e5e5e5" stroke-width="1" />

  <text x="108" y="54" font-family="${fontFamily}" font-size="18" font-weight="700" fill="#171717">cv · selected work · projects · open source</text>
  <text x="1092" y="54" text-anchor="end" font-family="${fontFamily}" font-size="18" fill="#525252">francisco.nrio.eu</text>

  <circle cx="114" cy="176" r="5" fill="#171717" />
  <text x="132" y="182" font-family="${fontFamily}" font-size="18" fill="#525252">${escapeXml(shortHeadline)} · ${escapeXml(profile.location)}</text>

  <text x="108" y="264" font-family="${fontFamily}" font-size="56" font-weight="700" fill="#171717">${escapeXml(profile.name)}</text>

  <text x="108" y="324" font-family="${fontFamily}" font-size="21" fill="#525252">Supply Chain &amp; Transportation Tech · Blue Yonder LBS/TMS,</text>
  <text x="108" y="358" font-family="${fontFamily}" font-size="21" fill="#525252">transportation optimizers, agentic AI &amp; Rust CLI tooling.</text>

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

function resolveFontConfig(): {
  fontFiles: string[];
  fontFamily: string;
} {
  for (const pair of FONT_PAIRS) {
    if (existsSync(pair.regular) && existsSync(pair.bold)) {
      return {
        fontFiles: [pair.regular, pair.bold],
        fontFamily: pair.family
      };
    }
  }
  return { fontFiles: [], fontFamily: "monospace" };
}

async function generateCvPdf(locale: Locale): Promise<Buffer> {
  const p = profilesByLocale[locale];
  const projList = projectsByLocale[locale];
  const isPt = locale === "pt";

  const labels = isPt
    ? {
        experience: "EXPERIÊNCIA",
        projects: "PROJETOS",
        skills: "COMPETÊNCIAS",
        languages: "IDIOMAS",
        education: "FORMAÇÃO",
        volunteering: "VOLUNTARIADO",
        certifications: "CERTIFICAÇÕES EM DESTAQUE",
        footer: "francisco.nrio.eu · portefólio completo e detalhes técnicos online"
      }
    : {
        experience: "EXPERIENCE",
        projects: "PROJECTS",
        skills: "SKILLS",
        languages: "LANGUAGES",
        education: "EDUCATION",
        volunteering: "VOLUNTEERING",
        certifications: "FEATURED CERTIFICATIONS",
        footer: "francisco.nrio.eu · full portfolio & project deep dives online"
      };

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 26, bottom: 16, left: 40, right: 40 },
    info: {
      Title: `${p.name} — CV`,
      Author: p.name,
      Subject: p.headline
    }
  });

  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));

  const done = new Promise<Buffer>((resolvePdf, rejectPdf) => {
    doc.on("end", () => resolvePdf(Buffer.concat(chunks)));
    doc.on("error", rejectPdf);
  });

  const FONT_REGULAR = "Helvetica";
  const FONT_BOLD = "Helvetica-Bold";

  const LEFT = 40;
  const RIGHT = doc.page.width - 40;
  const WIDTH = RIGHT - LEFT;

  const INK = "#171717";
  const INK_SEC = "#404040";
  const INK_MUTED = "#666666";
  const RULE = "#d4d4d4";

  let y = 26;

  const drawSectionHeader = (title: string, x: number, width: number, atY: number): number => {
    doc
      .font(FONT_BOLD)
      .fontSize(8.2)
      .fillColor(INK)
      .text(title, x, atY, { width, characterSpacing: 0.7 });
    const lineY = atY + 11.5;
    doc
      .moveTo(x, lineY)
      .lineTo(x + width, lineY)
      .lineWidth(0.6)
      .strokeColor(RULE)
      .stroke();
    return lineY + 5.5;
  };

  /* Header */
  const leftHeaderWidth = WIDTH - 190;
  const subHeaderText = `${p.headline} · ${p.location}`;
  doc.font(FONT_BOLD).fontSize(17).fillColor(INK).text(p.name.toUpperCase(), LEFT, y, {
    width: leftHeaderWidth
  });
  doc.font(FONT_REGULAR).fontSize(8.4);
  const subHeaderH = doc.heightOfString(subHeaderText, { width: leftHeaderWidth, lineGap: 1.2 });
  doc
    .font(FONT_REGULAR)
    .fontSize(8.4)
    .fillColor(INK_SEC)
    .text(subHeaderText, LEFT, y + 20, { width: leftHeaderWidth, lineGap: 1.2 });

  const contactItems = [
    { label: p.email, href: `mailto:${p.email}` },
    { label: "francisco.nrio.eu", href: `${SITE_URL}/` },
    { label: `github.com/${p.handle}`, href: `https://github.com/${p.handle}` },
    { label: "linkedin.com/in/franciscorcastro", href: "https://www.linkedin.com/in/franciscorcastro/" }
  ];

  let contactY = y + 1;
  for (const item of contactItems) {
    doc
      .font(FONT_REGULAR)
      .fontSize(7.8)
      .fillColor(INK_SEC)
      .text(item.label, LEFT + WIDTH - 180, contactY, {
        width: 180,
        align: "right",
        link: item.href
      });
    contactY += 10;
  }

  y = Math.max(y + 20 + subHeaderH, contactY) + 5;
  doc.moveTo(LEFT, y).lineTo(RIGHT, y).lineWidth(1).strokeColor(INK).stroke();
  y += 8;

  /* Bio */
  const bioText = p.bio.join(" ");
  doc.font(FONT_REGULAR).fontSize(8.1).fillColor(INK_SEC);
  const bioH = doc.heightOfString(bioText, { width: WIDTH, lineGap: 1.5 });
  doc.text(bioText, LEFT, y, { width: WIDTH, lineGap: 1.5 });
  y += bioH + 8;

  /* Experience */
  y = drawSectionHeader(labels.experience, LEFT, WIDTH, y);
  for (const exp of p.experience) {
    const titleText = `${exp.role} — ${exp.org}`;
    const rightMeta = `${exp.period} · ${exp.location}`;
    doc.font(FONT_BOLD).fontSize(8.4);
    const titleH = doc.heightOfString(titleText, { width: WIDTH - 195, lineGap: 1.6 });
    doc.font(FONT_REGULAR).fontSize(7.6);
    const metaH = doc.heightOfString(rightMeta, { width: 195, lineGap: 1.6 });

    doc.font(FONT_BOLD).fontSize(8.4).fillColor(INK).text(titleText, LEFT, y, {
      width: WIDTH - 195,
      lineGap: 1.6
    });
    doc
      .font(FONT_REGULAR)
      .fontSize(7.6)
      .fillColor(INK_MUTED)
      .text(rightMeta, LEFT + WIDTH - 195, y + 0.5, { width: 195, align: "right", lineGap: 1.6 });
    y += Math.max(titleH, metaH) + 1.5;

    if (exp.highlights && exp.highlights.length > 0) {
      for (const bullet of exp.highlights) {
        const bulletText = `• ${bullet}`;
        doc.font(FONT_REGULAR).fontSize(7.6).fillColor(INK_SEC);
        const bh = doc.heightOfString(bulletText, { width: WIDTH - 6, lineGap: 1.2 });
        doc.text(bulletText, LEFT + 4, y, { width: WIDTH - 6, lineGap: 1.2 });
        y += bh + 1.5;
      }
      y += 3.5;
    } else {
      doc.font(FONT_REGULAR).fontSize(7.7).fillColor(INK_SEC);
      const descH = doc.heightOfString(exp.description, { width: WIDTH, lineGap: 1.2 });
      doc.text(exp.description, LEFT, y, { width: WIDTH, lineGap: 1.2 });
      y += descH + 3.8;
    }
  }

  y += 1.5;

  /* Projects (software projects only — enterprise architecture work is captured in Experience) */
  y = drawSectionHeader(labels.projects, LEFT, WIDTH, y);
  const cvProjects = projList.filter((proj) => proj.kind !== "case-study");
  for (const proj of cvProjects) {
    const meta = proj.repo ? githubMeta[proj.repo] : undefined;
    const version = meta?.latestTag ?? proj.version;
    const headerLeft = `${proj.name} (${version} · ${proj.language} · ${proj.license})`;
    const repoLink = meta?.htmlUrl ?? proj.links[0]?.href ?? (proj.liveAppHref ? `${SITE_URL}${proj.liveAppHref}` : undefined);

    doc.font(FONT_BOLD).fontSize(8.4);
    const headH = doc.heightOfString(headerLeft, { width: WIDTH - 175, lineGap: 1.6 });
    doc.font(FONT_BOLD).fontSize(8.4).fillColor(INK).text(headerLeft, LEFT, y, {
      width: WIDTH - 175,
      lineGap: 1.6
    });
    if (repoLink) {
      doc
        .font(FONT_REGULAR)
        .fontSize(7.6)
        .fillColor(INK_MUTED)
        .text(repoLink.replace("https://", ""), LEFT + WIDTH - 175, y + 0.5, {
          width: 175,
          align: "right",
          link: repoLink
        });
    }
    y += headH + 1.5;

    const projBody = proj.tagline;
    doc.font(FONT_REGULAR).fontSize(7.7).fillColor(INK_SEC);
    const bodyH = doc.heightOfString(projBody, { width: WIDTH, lineGap: 1.2 });
    doc.text(projBody, LEFT, y, { width: WIDTH, lineGap: 1.2 });
    y += bodyH + 5.5;
  }

  /* Two columns: Left (Skills + Languages) | Right (Education + Volunteering) */
  const colGap = 20;
  const colW = (WIDTH - colGap) / 2;
  const colLeftX = LEFT;
  const colRightX = LEFT + colW + colGap;

  let leftY = drawSectionHeader(labels.skills, colLeftX, colW, y);
  for (const group of p.skillGroups) {
    const line = `${group.title}: ${group.items.join(", ")}`;
    doc.font(FONT_BOLD).fontSize(7.7).fillColor(INK).text(`${group.title}: `, colLeftX, leftY, {
      continued: true,
      width: colW,
      lineGap: 1.4
    });
    doc.font(FONT_REGULAR).fontSize(7.7).fillColor(INK_SEC).text(group.items.join(", "), {
      width: colW,
      lineGap: 1.4
    });
    doc.font(FONT_REGULAR).fontSize(7.7);
    const h = doc.heightOfString(line, { width: colW, lineGap: 1.4 });
    leftY = Math.max(leftY + h, doc.y) + 3.5;
  }

  leftY += 4;
  leftY = drawSectionHeader(labels.languages, colLeftX, colW, leftY);
  const langLine = p.languages.map((l) => `${l.name} (${l.level})`).join(" · ");
  doc.font(FONT_REGULAR).fontSize(7.7).fillColor(INK_SEC);
  const langH = doc.heightOfString(langLine, { width: colW, lineGap: 1.4 });
  doc.text(langLine, colLeftX, leftY, { width: colW, lineGap: 1.4 });
  leftY += langH + 4;

  let rightY = drawSectionHeader(labels.education, colRightX, colW, y);
  for (const edu of p.education) {
    doc.font(FONT_BOLD).fontSize(7.8);
    const schoolH = doc.heightOfString(edu.school, { width: colW - 86, lineGap: 1.8 });
    doc.font(FONT_REGULAR).fontSize(7.3);
    const periodH = doc.heightOfString(edu.period, { width: 86, lineGap: 1.8 });

    doc.font(FONT_BOLD).fontSize(7.8).fillColor(INK).text(edu.school, colRightX, rightY, {
      width: colW - 86,
      lineGap: 1.8
    });
    doc
      .font(FONT_REGULAR)
      .fontSize(7.3)
      .fillColor(INK_MUTED)
      .text(edu.period, colRightX + colW - 86, rightY, { width: 86, align: "right" });
    rightY += Math.max(schoolH, periodH) + 1.5;

    const sub = edu.note ? `${edu.degree} — ${edu.note}` : edu.degree;
    doc.font(FONT_REGULAR).fontSize(7.4).fillColor(INK_SEC);
    const subH = doc.heightOfString(sub, { width: colW, lineGap: 1.3 });
    doc.text(sub, colRightX, rightY, { width: colW, lineGap: 1.3 });
    rightY += subH + 3.5;
  }

  rightY += 2.5;
  rightY = drawSectionHeader(labels.volunteering, colRightX, colW, rightY);
  for (const vol of p.volunteering) {
    doc.font(FONT_BOLD).fontSize(7.7);
    const orgH = doc.heightOfString(vol.org, { width: colW - 86, lineGap: 2 });
    doc.font(FONT_REGULAR).fontSize(7.2);
    const periodH = doc.heightOfString(vol.period, { width: 86, lineGap: 2 });

    doc.font(FONT_BOLD).fontSize(7.7).fillColor(INK).text(vol.org, colRightX, rightY, {
      width: colW - 86,
      lineGap: 2
    });
    doc
      .font(FONT_REGULAR)
      .fontSize(7.2)
      .fillColor(INK_MUTED)
      .text(vol.period, colRightX + colW - 86, rightY, { width: 86, align: "right" });
    rightY += Math.max(orgH, periodH) + 1.5;

    const volSub = vol.note ? `${vol.role} — ${vol.note}` : vol.role;
    doc.font(FONT_REGULAR).fontSize(7.3).fillColor(INK_SEC);
    const volH = doc.heightOfString(volSub, { width: colW, lineGap: 1.3 });
    doc.text(volSub, colRightX, rightY, { width: colW, lineGap: 1.3 });
    rightY += volH + 3.5;
  }

  y = Math.max(leftY, rightY) + 6;

  /* Featured Certifications */
  y = drawSectionHeader(labels.certifications, LEFT, WIDTH, y);
  const featuredCerts = p.certifications.filter((c) => c.featured);
  for (const cert of featuredCerts) {
    const rightText = cert.license
      ? `${cert.authority} · ${cert.date} · ${cert.license}`
      : `${cert.authority} · ${cert.date}`;
    doc.font(FONT_BOLD).fontSize(7.7);
    const nameH = doc.heightOfString(cert.name, { width: WIDTH - 235, lineGap: 1.8 });
    doc.font(FONT_REGULAR).fontSize(7.3);
    const rightH = doc.heightOfString(rightText, { width: 235, lineGap: 1.8 });

    doc.font(FONT_BOLD).fontSize(7.7).fillColor(INK).text(cert.name, LEFT, y, {
      width: WIDTH - 235,
      lineGap: 1.8,
      link: cert.url || undefined
    });
    doc
      .font(FONT_REGULAR)
      .fontSize(7.3)
      .fillColor(INK_MUTED)
      .text(rightText, LEFT + WIDTH - 235, y, { width: 235, align: "right" });
    y += Math.max(nameH, rightH) + 2;
  }

  /* Footer */
  const footerY = doc.page.height - 28;
  doc
    .moveTo(LEFT, footerY - 6)
    .lineTo(RIGHT, footerY - 6)
    .lineWidth(0.5)
    .strokeColor(RULE)
    .stroke();
  doc
    .font(FONT_REGULAR)
    .fontSize(7.4)
    .fillColor(INK_MUTED)
    .text(labels.footer, LEFT, footerY, {
      width: WIDTH,
      align: "center",
      lineBreak: false,
      link: `${SITE_URL}/`
    });

  doc.end();
  return done;
}

async function main(): Promise<void> {
  await mkdir(PUBLIC_DIR, { recursive: true });

  await writeFile(resolve(PUBLIC_DIR, "llms.txt"), buildLlmsTxt(), "utf8");
  await writeFile(resolve(PUBLIC_DIR, "robots.txt"), buildRobotsTxt(), "utf8");
  await writeFile(resolve(PUBLIC_DIR, "sitemap.xml"), buildSitemapXml(), "utf8");

  const { fontFiles, fontFamily } = resolveFontConfig();

  const cvEn = await generateCvPdf("en");
  await writeFile(resolve(PUBLIC_DIR, "cv.pdf"), cvEn);

  const cvPt = await generateCvPdf("pt");
  await writeFile(resolve(PUBLIC_DIR, "cv-pt.pdf"), cvPt);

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
    console.log(
      `[generate-assets] wrote llms.txt, robots.txt, sitemap.xml, cv.pdf, cv-pt.pdf, og.png, favicon.png (font: ${fontFamily})`
    );
  } else {
    console.log(
      "[generate-assets] wrote llms.txt, robots.txt, sitemap.xml, cv.pdf, cv-pt.pdf (no mono TTF found; kept committed PNGs)"
    );
  }
}

await main();
