import type { Locale, Project } from "../types";

/**
 * Portfolio Projects & Case Studies (EN & PT)
 *
 * Add new entries to both `en` and `pt` in `projectsByLocale`.
 * Set `featured: true` to span full width on desktop.
 * Include `repo: "owner/name"` so `bun run sync` fetches live GitHub metadata.
 */
export const projectsByLocale: Record<Locale, Project[]> = {
  en: [
    {
      slug: "fush",
      name: "fush",
      kind: "software",
      repo: "franciscorcastro/fush",
      featured: true,
      version: "v0.2.6",
      language: "Rust",
      license: "GPL-2.0",
      status: "active",
      tagline: "Friendly Unleashed Shell — fish-like syntax, Windows-native, written in Rust.",
      summary:
        "A Windows-native shell delivering fish's ergonomics and scripting syntax without Cygwin, MSYS2, or WSL. Built around CreateProcess and ConPTY for native Windows startup speed and direct process spawning.",
      quickCmd: "gh repo view franciscorcastro/fush",
      highlights: [
        "TAB completion for builtins, functions, PATH executables, files, and per-command rules via complete",
        "Language runtime with indexing, and/or blocks, cartesian concatenation, char-wise globs, and universal variables (set -U)",
        "Custom prompt support via status, set_color (fish names & 256-color), prompt_pwd, fish_add_path, and fish_prompt",
        "Permission-gated profiles (--profile NAME) with fail-closed allow-lists for external commands and file writes",
        "Signed-off release channel with fush.exe, Inno Setup installer, SHA256SUMS, and built-in update command"
      ],
      links: [
        { label: "source", href: "https://github.com/franciscorcastro/fush" },
        { label: "release v0.2.6", href: "https://github.com/franciscorcastro/fush/releases/tag/v0.2.6" },
        { label: "design doc", href: "https://github.com/franciscorcastro/fush/blob/main/docs/DESIGN.md" }
      ]
    },
    {
      slug: "nbus",
      name: "nbus",
      featured: true,
      version: "v0.1.0",
      language: "Go / TypeScript",
      license: "Private",
      status: "active",
      tagline: "Fast, minimal live STCP bus arrivals lookup for Porto — Go single binary + vanilla TypeScript.",
      summary:
        "A lightweight web app for checking next STCP buses by stop code or stop name without heavy transit apps. Built with a zero-dependency Go backend that proxies and caches STCP's realtime API, paired with a strict TypeScript frontend on the dedicated /nbus/ page.",
      highlights: [
        "Instant stop search by code (e.g. LFC, BCM1) or name (e.g. Bolhão, Casa da Música) with diacritic-aware exact-code ranking",
        "Live GTFS-RT arrivals via stcp.pt with 20s auto-refresh, clear live vs scheduled status badges, and XhYmins formatting over 60 min",
        "Keyboard-first UX (/ to focus, ↑↓ to pick, r to refresh), line filter pills, pinned & recent stops in localStorage, and shareable ?stop=CODE URLs",
        "Zero external Go dependencies and zero runtime frontend libraries — embeds web/dist into a single ~7 MB binary via //go:embed",
        "Available live as a standalone web app at /nbus/"
      ],
      liveAppHref: "/nbus/",
      liveAppLabel: "try live →",
      links: []
    },
    {
      slug: "ingot",
      name: "ingot",
      kind: "software",
      featured: true,
      version: "pre-alpha",
      language: "Rust / Arch Linux (WSL2)",
      license: "AGPL-3.0",
      status: "in development",
      tagline: "Linux, cast for Windows — a hardened, minimal WSL2 distribution built on pinned Arch Linux snapshots.",
      summary:
        "A security-first WSL2 distribution that isolates Linux workloads from Windows by default: no C: automount, no Windows interop, password-gated sudo-rs, default-deny nftables firewall, and tested Arch Linux Archive snapshots.",
      highlights: [
        "Secure by default: no /mnt/c automount, no Windows interop, sudo-rs with password, and nftables default-deny inbound",
        "Pinned Arch Linux Archive snapshots shipped on a monthly tested cadence — fresh packages without rolling breakage",
        "Native ext4 workflow inside WSL2 with Rust-based in-image tooling and the ingot CLI to deliberately relax isolation",
        "Planned narrow Windows bridge for SSH keys, Git credentials, and Windows Hello for sudo without exposing the host filesystem"
      ],
      links: []
    },
    {
      slug: "logistics-optimization-engines",
      name: "Transportation Optimization Suite",
      kind: "case-study",
      featured: true,
      version: "",
      language: "Operations Research · Supply Chain",
      license: "ProperInn",
      status: "ongoing",
      tagline:
        "High-performance transportation optimizers built for vehicle routing, 3D load packing, and freight rating.",
      summary:
        "At ProperInn, I built high-performance optimization engines for route planning, 3D cargo load building, and carrier tariff rating — engineered to handle real operational constraints at speed for both dispatch teams and AI agents.",
      highlights: [
        "Built vehicle routing workflows combining road-network travel matrices, fleet constraints, and geographic clustering",
        "Developed a deterministic 3D load and pallet packing service for fast, repeatable cargo consolidation",
        "Built a freight rating and carrier-selection engine handling tariff compilation, zone filtering, multi-currency FX, and cost ranking"
      ],
      links: []
    },
    {
      slug: "tms-integration-architecture",
      name: "Blue Yonder LBS / TMS Integrations",
      kind: "case-study",
      featured: true,
      version: "",
      language: "Supply Chain · Integrations",
      license: "",
      status: "ongoing",
      tagline:
        "End-to-end solutions architecture for Blue Yonder LBS/TMS implementations and enterprise integrations.",
      summary:
        "As Solutions Architect, I design and lead Blue Yonder LBS/TMS implementations and integrations with ERP and carrier platforms — owning the end-to-end architecture, operational workflows, and technical delivery from discovery through production.",
      highlights: [
        "Ran domain-first discovery to turn freight and dispatch edge cases into clear functional and technical specifications",
        "Defined explicit payload mappings, idempotent sync boundaries, and reconciliation checks across TMS/LBS and ERP systems",
        "Wrote structured acceptance criteria that aligned operations teams, solution architects, and backend engineers"
      ],
      links: []
    }
  ],
  pt: [
    {
      slug: "fush",
      name: "fush",
      kind: "software",
      repo: "franciscorcastro/fush",
      featured: true,
      version: "v0.2.6",
      language: "Rust",
      license: "GPL-2.0",
      status: "ativo",
      tagline: "Friendly Unleashed Shell — sintaxe estilo fish, nativa para Windows, escrita em Rust.",
      summary:
        "Uma shell nativa para Windows que traz a ergonomia e a sintaxe de scripting do fish sem Cygwin, MSYS2 ou WSL. Construída sobre CreateProcess e ConPTY para arranque nativo rápido e execução direta de processos no Windows.",
      quickCmd: "gh repo view franciscorcastro/fush",
      highlights: [
        "Autocompletar com TAB para builtins, funções, executáveis no PATH, ficheiros e regras por comando via complete",
        "Runtime da linguagem com indexação, blocos and/or, concatenação cartesiana, globs por caractere e variáveis universais (set -U)",
        "Suporte para prompt personalizado via status, set_color (nomes fish e 256 cores), prompt_pwd, fish_add_path e fish_prompt",
        "Perfis com controlo de permissões (--profile NOME) com listas de permissão fail-closed para comandos externos e escrita de ficheiros",
        "Canal de lançamentos assinado com fush.exe, instalador Inno Setup, SHA256SUMS e comando update integrado"
      ],
      links: [
        { label: "código", href: "https://github.com/franciscorcastro/fush" },
        { label: "versão v0.2.6", href: "https://github.com/franciscorcastro/fush/releases/tag/v0.2.6" },
        { label: "arquitetura", href: "https://github.com/franciscorcastro/fush/blob/main/docs/DESIGN.md" }
      ]
    },
    {
      slug: "nbus",
      name: "nbus",
      featured: true,
      version: "v0.1.0",
      language: "Go / TypeScript",
      license: "Privado",
      status: "ativo",
      tagline: "Consulta rápida e minimalista de horários STCP ao vivo no Porto — binário único em Go + TypeScript.",
      summary:
        "Uma aplicação web leve para ver os próximos autocarros da STCP por código ou nome de paragem sem aplicações pesadas. Construída com um backend Go sem dependências externas que faz proxy e cache da API da STCP, e um frontend em TypeScript na página dedicada /nbus/.",
      highlights: [
        "Pesquisa instantânea por código (ex. LFC, BCM1) ou nome (ex. Bolhão, Casa da Música) com ordenação exata e tolerante a acentos",
        "Chegadas ao vivo via stcp.pt com atualização automática a cada 20s, distinção clara entre ao vivo e previsto, e formato XhYmin acima de 60 min",
        "Navegação rápida por teclado (/ focar, ↑↓ escolher, r atualizar), filtro por linha, paragens fixadas/recentes e links partilháveis ?stop=CODIGO",
        "Zero dependências externas em Go e zero bibliotecas de runtime no frontend — compila tudo num único binário (~7 MB) via //go:embed",
        "Disponível ao vivo numa página dedicada em /nbus/"
      ],
      liveAppHref: "/nbus/",
      liveAppLabel: "experimentar →",
      links: []
    },
    {
      slug: "ingot",
      name: "ingot",
      kind: "software",
      featured: true,
      version: "pré-alfa",
      language: "Rust / Arch Linux (WSL2)",
      license: "AGPL-3.0",
      status: "em desenvolvimento",
      tagline: "Linux, moldado para Windows — uma distribuição WSL2 reforçada e minimalista baseada em snapshots testados de Arch Linux.",
      summary:
        "Uma distribuição WSL2 focada em segurança que isola o ambiente Linux do Windows por defeito: sem montagem automática de C:, sem interop com Windows, sudo-rs com palavra-passe, firewall nftables default-deny e snapshots testados do Arch Linux Archive.",
      highlights: [
        "Seguro por defeito: sem automount de /mnt/c, sem interop Windows, sudo-rs com palavra-passe e nftables default-deny",
        "Snapshots fixos do Arch Linux Archive publicados mensalmente após testes — pacotes recentes sem quebras de rolling release",
        "Fluxo nativo em ext4 dentro do WSL2 com ferramentas em Rust e o CLI ingot para relaxar o isolamento de forma deliberada",
        "Ponte estreita planeada para chaves SSH, credenciais Git e Windows Hello no sudo sem expor o sistema de ficheiros do anfitrião"
      ],
      links: []
    },
    {
      slug: "logistics-optimization-engines",
      name: "Suite de Otimização de Transportes",
      kind: "case-study",
      featured: true,
      version: "",
      language: "Investigação Operacional · Supply Chain",
      license: "ProperInn",
      status: "em curso",
      tagline:
        "Otimizadores de transporte de alto desempenho construídos para planeamento de rotas, carregamento 3D e rating tarifário.",
      summary:
        "Na ProperInn, construí motores de otimização de alto desempenho para planeamento de rotas, carregamento 3D de carga e rating tarifário de transportadores — desenhados para resolver restrições operacionais reais com rapidez para equipas de despacho e agentes de IA.",
      highlights: [
        "Construí fluxos de planeamento de rotas combinando matrizes rodoviárias, restrições de frota e clustering geográfico",
        "Desenvolvi um serviço determinístico de carregamento 3D e paletização para consolidação rápida e reproduzível",
        "Construí um motor de rating e seleção de transportadores com compilação de tarifas, zonas, câmbio multi-moeda e ranking de custos"
      ],
      links: []
    },
    {
      slug: "tms-integration-architecture",
      name: "Integrações Blue Yonder LBS / TMS",
      kind: "case-study",
      featured: true,
      version: "",
      language: "Supply Chain · Integrações",
      license: "",
      status: "em curso",
      tagline:
        "Arquitetura de soluções ponta a ponta para implementações Blue Yonder LBS/TMS e integrações empresariais.",
      summary:
        "Como Arquiteto de Soluções, desenho e lidero implementações Blue Yonder LBS/TMS e integrações com sistemas ERP e plataformas de transportadores — assegurando a arquitetura ponta a ponta, os fluxos operacionais e a entrega técnica da descoberta até produção.",
      highlights: [
        "Conduzi descoberta orientada ao domínio para transformar casos-limite de transporte em especificações funcionais e técnicas claras",
        "Defini mapeamentos explícitos de payloads, fronteiras idempotentes e reconciliação entre sistemas TMS/LBS e ERP",
        "Escrevi critérios de aceitação estruturados que alinharam operações, arquitetura de soluções e engenharia backend"
      ],
      links: []
    }
  ]
};

export const projects: Project[] = projectsByLocale.en;
