import type { Locale, Project } from "../types";

/**
 * Portfolio Projects (EN & PT)
 *
 * Add new projects to both `en` and `pt` in `projectsByLocale`.
 * Set `featured: true` to span full width on desktop.
 * Include `repo: "owner/name"` so `bun run sync` fetches live GitHub metadata.
 */
export const projectsByLocale: Record<Locale, Project[]> = {
  en: [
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
  ],
  pt: [
    {
      slug: "fush",
      name: "fush",
      repo: "colherdesopa/fush",
      featured: true,
      version: "v0.2.6",
      language: "Rust",
      license: "GPL-2.0",
      status: "ativo",
      tagline: "Friendly Unleashed Shell — sintaxe estilo fish, nativa para Windows, escrita em Rust.",
      summary:
        "Uma shell nativa para Windows que traz a ergonomia e a sintaxe de scripting do fish sem Cygwin, MSYS2 ou WSL. Construída sobre CreateProcess e ConPTY para arranque nativo rápido e execução direta de processos no Windows.",
      highlights: [
        "Autocompletar com TAB para builtins, funções, executáveis no PATH, ficheiros e regras por comando via complete",
        "Runtime da linguagem com indexação, blocos and/or, concatenação cartesiana, globs por caractere e variáveis universais (set -U)",
        "Suporte para prompt personalizado via status, set_color (nomes fish e 256 cores), prompt_pwd, fish_add_path e fish_prompt",
        "Perfis com controlo de permissões (--profile NOME) com listas de permissão fail-closed para comandos externos e escrita de ficheiros",
        "Canal de lançamentos assinado com fush.exe, instalador Inno Setup, SHA256SUMS e comando update integrado"
      ],
      links: [
        { label: "código", href: "https://github.com/colherdesopa/fush" },
        { label: "versão v0.2.6", href: "https://github.com/colherdesopa/fush/releases/tag/v0.2.6" },
        { label: "arquitetura", href: "https://github.com/colherdesopa/fush/blob/main/docs/DESIGN.md" }
      ],
      deepDive: {
        overview:
          "O fish é uma das shells interativas mais ergonómicas alguma vez criadas, mas executá-lo no Windows exige uma camada de emulação POSIX (Cygwin, MSYS2 ou WSL) cuja emulação de fork custa cerca de 40 ms por comando externo e ~85 ms no arranque. O fush mantém a linguagem e a ergonomia interativa do fish eliminando o substrato Unix: utiliza diretamente as APIs do Windows (CreateProcess e ConPTY) em Rust.",
        stack: [
          { label: "linguagem", value: "Rust (nativo Windows)" },
          { label: "modelo de processos", value: "Win32 CreateProcess + ConPTY (sem fork)" },
          { label: "metas de desempenho", value: "<5 ms spawn, <15 ms arranque a frio" },
          { label: "configuração", value: "%USERPROFILE%\\.config\\fush\\config.fush" },
          { label: "distribuição", value: "zip fush.exe, instalador Inno Setup, SHA256SUMS" },
          { label: "licença", value: "GPL-2.0" }
        ],
        sections: [
          {
            title: "Aposta de design: linguagem acima da compatibilidade POSIX",
            body: [
              "Em vez de empacotar o fish sobre Cygwin ou adaptar a sintaxe do fish a pipelines de dados estruturados como o Nushell, o fush implementa um novo runtime inspirado no fish diretamente sobre a semântica do Windows (caminhos C:\\, autocompletar de .exe e resolução nativa no PATH).",
              "A compatibilidade com POSIX sh / bash e suporte de primeira classe a Unix ficam explicitamente fora de âmbito para que a shell permaneça rápida, previsível e nativa no Windows 10/11."
            ],
            bullets: [
              "Atribuição de variáveis com set (local, global e universal persistida em disco com set -U) em vez de export",
              "Substituição de comandos via (cmd), encadeamento com and / or / not, indexação e concatenação cartesiana",
              "Importação única de config.fish sugerida no primeiro arranque interativo para config.fush"
            ]
          },
          {
            title: "Perfis com controlo de permissões para agentes e sandboxes",
            body: [
              "O fush inclui perfis nomeados fail-closed via `fush --profile NOME` (carregando `<config_dir>/profiles/NOME.fush` antes do arranque, com `--profile` sem argumento a atuar em modo só de leitura).",
              "Builtins da linguagem, funções e `cd` continuam disponíveis enquanto a execução de processos externos e a escrita em ficheiros são validadas contra listas de permissão explícitas — útil ao entregar uma sessão de shell a um agente de código com IA ou executor restrito."
            ],
            code:
              "# <config_dir>/profiles/agent-ro.fush\n" +
              "profile allow git status git diff rg\n" +
              "profile allow-write C:\\work\\sandbox"
          },
          {
            title: "Autocompletar, prompts e atualizações automáticas",
            body: [
              "O autocompletar com TAB cobre builtins, funções, executáveis no PATH, ficheiros/diretórios e regras por comando definidas com o builtin `complete`. A personalização de prompt suporta `fish_prompt`, `status`, `set_color` (nomes de cor fish e 256 cores `colorNNN`), `prompt_pwd` e `fish_add_path`.",
              "Cada tag `v*` dispara verificações de CI (fmt, clippy, suites de testes em Linux e Windows, build GNU de release) e publica artefactos assinados instaláveis diretamente via `update` ou `update --check`."
            ]
          }
        ]
      }
    }
  ]
};

export const projects: Project[] = projectsByLocale.en;
