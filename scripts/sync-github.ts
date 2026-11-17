import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { projects } from "../src/data/projects";
import type { GithubMetaMap, GithubRepoMeta } from "../src/types";

interface GithubRepoResponse {
  stargazers_count?: number;
  forks_count?: number;
  pushed_at?: string;
  default_branch?: string;
  html_url?: string;
  license?: { spdx_id?: string | null } | null;
}

interface GithubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
}

const META_PATH = resolve(import.meta.dir, "../src/data/github-meta.json");

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "francisco-portfolio-sync"
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchJson<T>(url: string, headers: Record<string, string>): Promise<T | null> {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function main(): Promise<void> {
  let existing: GithubMetaMap = {};
  try {
    const raw = await readFile(META_PATH, "utf8");
    existing = JSON.parse(raw) as GithubMetaMap;
  } catch {
    existing = {};
  }

  const headers = buildHeaders();
  const next: GithubMetaMap = { ...existing };
  const nowIso = new Date().toISOString();

  for (const project of projects) {
    if (!project.repo) continue;
    const repo = project.repo;

    const repoData = await fetchJson<GithubRepoResponse>(
      `https://api.github.com/repos/${repo}`,
      headers
    );
    const releaseData = await fetchJson<GithubReleaseResponse>(
      `https://api.github.com/repos/${repo}/releases/latest`,
      headers
    );

    const prev = existing[repo];

    if (!repoData && !releaseData) {
      console.warn(`[sync-github] could not refresh ${repo}; keeping cached metadata`);
      continue;
    }

    const spdx = repoData?.license?.spdx_id;
    const merged: GithubRepoMeta = {
      repo,
      stars: repoData?.stargazers_count ?? prev?.stars ?? 0,
      forks: repoData?.forks_count ?? prev?.forks ?? 0,
      pushedAt: repoData?.pushed_at ?? prev?.pushedAt ?? nowIso,
      defaultBranch: repoData?.default_branch ?? prev?.defaultBranch ?? "main",
      license: spdx && spdx !== "NOASSERTION" ? spdx : prev?.license ?? project.license,
      latestTag: releaseData?.tag_name ?? prev?.latestTag ?? project.version,
      latestPublishedAt: releaseData?.published_at ?? prev?.latestPublishedAt ?? null,
      latestUrl: releaseData?.html_url ?? prev?.latestUrl ?? null,
      htmlUrl: repoData?.html_url ?? prev?.htmlUrl ?? `https://github.com/${repo}`,
      fetchedAt: nowIso
    };

    next[repo] = merged;
    console.log(
      `[sync-github] ${repo}: ${merged.latestTag ?? "no-release"} · ${merged.stars}★ · pushed ${merged.pushedAt}`
    );
  }

  await writeFile(META_PATH, `${JSON.stringify(next, null, 2)}\n`, "utf8");
}

await main();
