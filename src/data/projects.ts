import type { Project } from "../types";

/**
 * Portfolio Projects
 *
 * Add new projects by appending an entry to `projects`.
 * Set `featured: true` to span full width on desktop.
 * Include `repo: "owner/name"` so `bun run sync` fetches live GitHub metadata.
 */
export const projects: Project[] = [
  {
    slug: "fush",
    name: "fush",
    repo: "colherdesopa/fush",
    featured: true,
    version: "v0.2.6",
    language: "Rust",
    license: "GPL-2.0",
    status: "active",
    tagline: "Friendly Unleashed Shell — fish-like syntax, Windows-native, written in Rust.",
    summary:
      "A Windows-native shell delivering fish's ergonomics and scripting syntax without Cygwin, MSYS2, or WSL. Built around CreateProcess and ConPTY for native Windows startup speed and direct process spawning.",
    highlights: [
      "TAB completion for builtins, functions, PATH executables, files, and per-command rules via complete",
      "Language runtime with indexing, and/or blocks, cartesian concatenation, char-wise globs, and universal variables (set -U)",
      "Custom prompt support via status, set_color (fish names & 256-color), prompt_pwd, fish_add_path, and fish_prompt",
      "Permission-gated profiles (--profile NAME) with fail-closed allow-lists for external commands and file writes",
      "Signed-off release channel with fush.exe, Inno Setup installer, SHA256SUMS, and built-in update command"
    ],
    installLabel: "quick install (PowerShell)",
    installCmd: "irm https://raw.githubusercontent.com/colherdesopa/fush/main/installer/install.ps1 | iex",
    installNote:
      "Options: -NoWT (skip Windows Terminal profile), -NoPath (skip PATH). Run `update` inside fush for future upgrades.",
    previewLines: [
      "~> fush --profile readonly",
      "profile: readonly (allow-list: status, prompt_pwd)",
      "~> set -U EDITOR nvim",
      "~> update --check",
      "fush v0.2.6 is up to date"
    ],
    links: [
      { label: "source", href: "https://github.com/colherdesopa/fush" },
      { label: "release v0.2.6", href: "https://github.com/colherdesopa/fush/releases/tag/v0.2.6" },
      { label: "design doc", href: "https://github.com/colherdesopa/fush/blob/main/docs/DESIGN.md" }
    ],
    deepDive: {
      overview:
        "fish is one of the friendliest interactive shells ever built, but running it on Windows requires a POSIX emulation layer (Cygwin, MSYS2, or WSL) whose fork emulation costs roughly 40 ms per external command and ~85 ms on startup. fush keeps fish's language and interactive ergonomics while deleting the Unix substrate: it targets Windows APIs (CreateProcess and ConPTY) directly in Rust.",
      stack: [
        { label: "language", value: "Rust (Windows-native)" },
        { label: "process model", value: "Win32 CreateProcess + ConPTY (no fork)" },
        { label: "performance targets", value: "<5 ms spawn, <15 ms cold start" },
        { label: "config home", value: "%USERPROFILE%\\.config\\fush\\config.fush" },
        { label: "distribution", value: "fush.exe zip, Inno Setup exe, SHA256SUMS" },
        { label: "license", value: "GPL-2.0" }
      ],
      sections: [
        {
          title: "Design bet: language over POSIX compatibility",
          body: [
            "Rather than packaging fish under Cygwin or bolting fish syntax onto structured-data pipelines like Nushell, fush implements a fresh fish-inspired language runtime directly on Windows semantics (C:\\ paths, .exe completion, and native PATH resolution).",
            "POSIX sh / bash compatibility and Unix as a first-class target are explicit non-goals so the shell stays fast, predictable, and native to Windows 10/11."
          ],
          bullets: [
            "Variable assignment with set (local, global, and disk-persisted universal set -U) instead of export",
            "Command substitution via (cmd), pipeline chaining with and / or / not, indexing, and cartesian concatenation",
            "One-time config.fish import offered on first interactive startup into config.fush"
          ]
        },
        {
          title: "Permission-gated profiles for agents & sandboxes",
          body: [
            "fush ships named fail-closed profiles via `fush --profile NAME` (loading `<config_dir>/profiles/NAME.fush` before startup, with bare `--profile` acting as read-only mode).",
            "Language builtins, functions, and `cd` remain available while external process spawns and file writes are gated against explicit allow-lists — useful when handing a shell session to an AI coding agent or restricted runner."
          ],
          code:
            "# <config_dir>/profiles/agent-ro.fush\n" +
            "profile allow git status git diff rg\n" +
            "profile allow-write C:\\work\\sandbox"
        },
        {
          title: "Completions, prompts, and self-updating releases",
          body: [
            "TAB completion covers builtins, functions, PATH executables, files/directories, and per-command rules defined via the `complete` builtin. Prompt customization supports `fish_prompt`, `status`, `set_color` (fish color names and 256-color `colorNNN`), `prompt_pwd`, and `fish_add_path`.",
            "Every `v*` tag triggers CI checks (fmt, clippy, Linux & Windows test suites, GNU release build) and publishes signed-off artifacts consumable directly via `update` or `update --check`."
          ]
        }
      ]
    }
  }
];
