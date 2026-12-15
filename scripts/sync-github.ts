import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { projects } from "../src/data/projects";
import type { GithubMetaMap, GithubRepoMeta, OssContribution } from "../src/types";

const GITHUB_USER = "franciscorcastro";

interface GithubRepoResponse {
  stargazers_count?: number;
  forks_count?: number;
  pushed_at?: string;
  default_branch?: string;
  html_url?: string;
  description?: string | null;
  language?: string | null;
  license?: { spdx_id?: string | null } | null;
}

interface GithubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
}

interface GithubSearchIssuesResponse {
  items?: {
    state?: string;
    repository_url?: string;
    pull_request?: {
      merged_at?: string | null;
    };
  }[];
}

const META_PATH = resolve(import.meta.dir, "../src/data/github-meta.json");
const OSS_PATH = resolve(import.meta.dir, "../src/data/oss-contributions.json");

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

async function discoverOssRepos(headers: Record<string, string>): Promise<string[] | null> {
  const query = encodeURIComponent(
    `type:pr author:${GITHUB_USER} is:public -user:${GITHUB_USER}`
  );
  const data = await fetchJson<GithubSearchIssuesResponse>(
    `https://api.github.com/search/issues?q=${query}&sort=updated&per_page=100`,
    headers
  );
  if (!data?.items) return null;

  const repos = new Set<string>();
  for (const item of data.items) {
    const isMerged = Boolean(item.pull_request?.merged_at);
    const isOpen = item.state === "open";
    if (!isMerged && !isOpen) continue;
    const match = item.repository_url?.match(/\/repos\/([^/]+\/[^/]+)$/);
    if (match?.[1]) repos.add(match[1]);
  }
  return [...repos];
}

async function main(): Promise<void> {
  let existingMeta: GithubMetaMap = {};
  try {
    const raw = await readFile(META_PATH, "utf8");
    existingMeta = JSON.parse(raw) as GithubMetaMap;
  } catch {
    existingMeta = {};
  }

  let existingOss: OssContribution[] = [];
  try {
    const raw = await readFile(OSS_PATH, "utf8");
    existingOss = JSON.parse(raw) as OssContribution[];
  } catch {
    existingOss = [];
  }

  const headers = buildHeaders();
  const nextMeta: GithubMetaMap = { ...existingMeta };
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

    const prev = existingMeta[repo];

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

    nextMeta[repo] = merged;
    console.log(
      `[sync-github] ${repo}: ${merged.latestTag ?? "no-release"} · ${merged.stars}★ · pushed ${merged.pushedAt}`
    );
  }

  const discovered = await discoverOssRepos(headers);
  const existingOssByRepo = new Map(existingOss.map((item) => [item.repo, item]));
  const ossRepos = discovered ?? existingOss.map((item) => item.repo);

  if (ossRepos.length > 0) {
    const nextOss: OssContribution[] = [];

    for (const repo of ossRepos) {
      const repoData = await fetchJson<GithubRepoResponse>(
        `https://api.github.com/repos/${repo}`,
        headers
      );
      const prevMeta = existingMeta[repo];
      const prevOss = existingOssByRepo.get(repo);

      if (!repoData && !prevOss) {
        console.warn(`[sync-github] could not fetch OSS repo ${repo}; skipping`);
        continue;
      }

      const stars = repoData?.stargazers_count ?? prevMeta?.stars ?? prevOss?.stars ?? 0;
      const htmlUrl = repoData?.html_url ?? prevOss?.url ?? `https://github.com/${repo}`;
      const language = repoData?.language ?? prevOss?.language ?? "";
      const summary = repoData?.description?.trim() || prevOss?.summary || "";
      const spdx = repoData?.license?.spdx_id;

      if (repoData) {
        nextMeta[repo] = {
          repo,
          stars,
          forks: repoData.forks_count ?? prevMeta?.forks ?? 0,
          pushedAt: repoData.pushed_at ?? prevMeta?.pushedAt ?? nowIso,
          defaultBranch: repoData.default_branch ?? prevMeta?.defaultBranch ?? "main",
          license: spdx && spdx !== "NOASSERTION" ? spdx : prevMeta?.license ?? null,
          latestTag: prevMeta?.latestTag ?? null,
          latestPublishedAt: prevMeta?.latestPublishedAt ?? null,
          latestUrl: prevMeta?.latestUrl ?? null,
          htmlUrl,
          fetchedAt: nowIso
        };
      }

      nextOss.push({
        repo,
        url: htmlUrl,
        language,
        stars,
        summary
      });

      console.log(`[sync-github] oss ${repo}: ${stars}★`);
    }

    nextOss.sort((a, b) => b.stars - a.stars);
    await writeFile(OSS_PATH, `${JSON.stringify(nextOss, null, 2)}\n`, "utf8");
  }

  await writeFile(META_PATH, `${JSON.stringify(nextMeta, null, 2)}\n`, "utf8");
}

await main();
