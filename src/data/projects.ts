import type { Project } from "../types";

/**
 * Portfolio Projects
 *
 * Add new projects by appending an entry to `projects`.
 * Set `featured: true` to span full width on desktop.
 */
export const projects: Project[] = [
  {
    slug: "fush",
    name: "fush",
    featured: true,
    version: "v0.2.6",
    language: "Rust",
    license: "GPL-2.0",
    status: "active",
    tagline: "Friendly Unleashed Shell — fish-like syntax, Windows-native, written in Rust.",
    summary:
      "A Windows-native shell delivering fish's ergonomics and scripting syntax without Cygwin, MSYS2, or WSL. Designed from day one for native Windows startup speed and direct process spawning.",
    highlights: [
      "TAB completion for builtins, functions, PATH executables, files, and per-command rules via complete",
      "Language runtime with indexing, and/or blocks, cartesian concatenation, char-wise globs, and persistent universal variables (set -U)",
      "Custom prompt support via status, set_color (fish names & 256-color), prompt_pwd, fish_add_path, and fish_prompt",
      "Permission-gated profiles (--profile NAME) with fail-closed allow-lists for external commands and file writes",
      "Signed-off release channel with fush.exe, per-user Inno Setup installer, SHA256SUMS, and built-in update command"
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
    ]
  }
];
