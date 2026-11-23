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
        "A lightweight web app for checking next STCP buses by stop code or stop name without heavy transit apps. Built with a zero-dependency Go backend that proxies and caches STCP's realtime API, paired with a strict TypeScript frontend you can test right here or on the dedicated /nbus/ page.",
      highlights: [
        "Instant stop search by code (e.g. LFC, BCM1) or name (e.g. Bolhão, Casa da Música) with diacritic-aware exact-code ranking",
        "Live GTFS-RT arrivals via stcp.pt with 20s auto-refresh, clear live vs scheduled status badges, and XhYmins formatting over 60 min",
        "Keyboard-first UX (/ to focus, ↑↓ to pick, r to refresh), line filter pills, pinned & recent stops in localStorage, and shareable ?stop=CODE URLs",
        "Zero external Go dependencies and zero runtime frontend libraries — embeds web/dist into a single ~7 MB binary via //go:embed",
        "Interactive sandbox embedded in this portfolio plus a dedicated standalone route at /nbus/"
      ],
      liveAppHref: "/nbus/",
      liveAppLabel: "try live →",
      sandbox: "nbus",
      links: [],
      deepDive: {
        overview:
          "Checking when the next STCP bus arrives in Porto shouldn't require loading a map-heavy mobile app or digging through slow web tables. nbus boils the workflow down to one search box: type a stop code or name, hit Enter, and read live arrivals immediately.",
        stack: [
          { label: "backend", value: "Go stdlib net/http + //go:embed (0 external deps)" },
          { label: "frontend", value: "Vanilla TypeScript + Vite (0 runtime deps)" },
          { label: "data source", value: "STCP stops & GTFS-RT realtime API (stcp.pt)" },
          { label: "caching", value: "Bounded TTL cache (10m stop search, 10s realtime)" },
          { label: "standalone route", value: "francisco.nrio.eu/nbus/" },
          { label: "visibility", value: "Private repo (interactive demo live here)" }
        ],
        sections: [
          {
            title: "Why a Go proxy in front of STCP",
            body: [
              "STCP's /api/stops and /api/stops/{stopId}/realtime endpoints do not emit browser CORS headers and return paginated stop results where an exact stop code can be pushed behind alphabetically earlier names.",
              "The Go server handles CORS, caches stop searches and short-lived realtime snapshots in memory, probes /stops/{CODE} on paginated misses so exact codes always rank first, and ships the compiled TypeScript bundle inside a single binary."
            ],
            bullets: [
              "GET /api/stops?q=<query>&limit=<n> — diacritic-folded ranking (exact code → code prefix → name match)",
              "GET /api/stops/{stopId}/realtime[?fresh=1] — sorted arrivals with optional cache bypass",
              "Includes an optional Cloudflare Worker proxy for static frontend deployments"
            ]
          },
          {
            title: "Live vs scheduled clarity & readable ETAs",
            body: [
              "STCP's realtime endpoint surfaces live GTFS-RT predictions (ARRIVING, ON_TIME, DELAYED, EARLY) and can also carry scheduled-only fallback entries when live telemetry is unavailable.",
              "nbus separates live telemetry from scheduled entries visually in the status column and formats arrivals over 60 minutes as XhYmins alongside the estimated clock time."
            ]
          },
          {
            title: "Minimal footprint, fast interaction",
            body: [
              "The frontend uses the same monochrome Geist Mono design system as this portfolio: no framework runtime, debounced abortable fetch requests, automatic refresh that pauses while the tab is hidden, and localStorage persistence for pinned and recent stops."
            ]
          }
        ]
      }
    },
    {
      slug: "tms-integration-architecture",
      name: "Blue Yonder LBS / TMS Integrations",
      kind: "case-study",
      featured: false,
      version: "Case Study",
      language: "Supply Chain · Integrations",
      license: "Anonymized",
      status: "ongoing",
      tagline:
        "Bridging transportation operations and engineering across Blue Yonder LBS/TMS integration boundaries.",
      summary:
        "An anonymized architecture note on how I translate dispatch, routing, and carrier constraints into explicit integration contracts, resilient staging schemas, and testable handover specs between business stakeholders and engineering teams.",
      highlights: [
        "Domain-first discovery turning freight & dispatch edge cases into clear functional and technical specifications",
        "Explicit payload mapping, idempotent sync boundaries, and reconciliation checks across TMS/LBS and ERP systems",
        "Staging and audit-trail tables in PostgreSQL so failed or partial messages stay observable and replayable",
        "Structured acceptance criteria aligning operations teams, solution architects, and backend engineers"
      ],
      links: [],
      deepDive: {
        overview:
          "Enterprise transportation stacks rarely fail because of a single line of code — they fail in the gap between operational edge cases (split loads, late carrier events, amended stops) and rigid integration contracts. This note outlines the systems-analysis and product-ownership patterns I apply across Blue Yonder LBS/TMS engagements.",
        stack: [
          { label: "role", value: "Systems Analyst & Product Owner" },
          { label: "domain", value: "Supply Chain & Transportation Tech" },
          { label: "platforms", value: "Blue Yonder LBS / TMS · ERP / Carrier APIs" },
          { label: "data layer", value: "PostgreSQL staging, normalization & audit trails" },
          { label: "delivery", value: "Spec-driven contracts & stakeholder alignment" },
          { label: "visibility", value: "Anonymized architecture note" }
        ],
        sections: [
          {
            title: "1. Closing the business-to-engineering translation gap",
            body: [
              "Logistics operators think in exceptions — reroutes, partial deliveries, dock delays, and carrier overrides — while engineering teams need deterministic state transitions and unambiguous field semantics.",
              "Every integration starts by mapping operational lifecycles into an explicit state matrix and canonical field dictionary before implementation begins, catching mismatched assumptions early when changes are cheap."
            ],
            bullets: [
              "Canonical entity mapping between TMS shipments, stops, equipment, and downstream billing/ERP records",
              "Clear ownership rules per field so bidirectional updates never silently overwrite authoritative state",
              "Concrete example payloads and failure scenarios attached directly to each user story"
            ]
          },
          {
            title: "2. Resilient staging & reconciliation in PostgreSQL",
            body: [
              "Treating external logistics feeds as untrusted, out-of-order event streams keeps downstream workflows stable. Landing inbound payloads in normalized staging tables with deterministic idempotency keys allows safe retries and full operational traceability.",
              "Separating raw ingestion history from normalized operational projections makes root-cause analysis straightforward when a carrier or upstream system sends malformed data."
            ]
          },
          {
            title: "3. Iterative rollout & operational observability",
            body: [
              "Rather than big-bang cutovers, integrations ship with shadow validation, reconciliation queries comparing source vs target totals, and actionable exception views for operations analysts — reducing post-go-live fire drills."
            ]
          }
        ]
      }
    },
    {
      slug: "agentic-logistics-workflows",
      name: "PostgreSQL & Agentic AI Workflows",
      kind: "case-study",
      featured: false,
      version: "Case Study",
      language: "PostgreSQL · Agentic AI",
      license: "Anonymized",
      status: "ongoing",
      tagline:
        "Spec-driven agentic AI workflows backed by normalized, indexed PostgreSQL schemas for operational software.",
      summary:
        "How disciplined database design and spec-driven agent orchestration combine to make AI features reliable in logistics and enterprise workflows — emphasizing grounding, bounded tool access, and predictable data models.",
      highlights: [
        "Normalized PostgreSQL schema design with targeted indexing for high-volume operational queries and retrieval",
        "Spec-driven agent constitutions and tool schemas that constrain actions to explicit, verifiable contracts",
        "Retrieval-Augmented Generation (RAG) grounded in structured relational records instead of ad-hoc prompts",
        "Human-in-the-loop checkpoints and audit logs for high-impact operational decisions"
      ],
      links: [],
      deepDive: {
        overview:
          "AI workflows in enterprise operations are only as dependable as the data structures and tool boundaries underneath them. Drawing on hands-on PostgreSQL modeling and spec-driven agent design (GH-600), this note captures the core patterns I use to move AI prototypes toward predictable production tooling.",
        stack: [
          { label: "role", value: "Systems Analyst & Solutions Architect" },
          { label: "data store", value: "PostgreSQL (normalization, indexing, relational integrity)" },
          { label: "ai patterns", value: "Agentic workflows, RAG, tool orchestration" },
          { label: "governance", value: "Spec-driven design, bounded tools, auditability" },
          { label: "credential", value: "GitHub Certified: Agentic AI Developer (GH-600)" },
          { label: "visibility", value: "Anonymized architecture note" }
        ],
        sections: [
          {
            title: "1. Schema discipline before model prompts",
            body: [
              "Clean relational modeling eliminates entire classes of hallucinations. When shipment statuses, constraints, and timestamps live in well-normalized, properly indexed PostgreSQL tables with explicit constraints, agents query deterministic facts rather than guessing from unstructured text.",
              "Indexing strategies are designed around actual operational access patterns — time-windowed status lookups, reference-code joins, and exception queues — keeping retrieval fast under growing logistics datasets."
            ]
          },
          {
            title: "2. Spec-driven tool contracts & fail-closed boundaries",
            body: [
              "Instead of giving an agent broad write access or vague instructions, each workflow is decomposed into narrow, typed tools with clear read/write separation and deterministic validation.",
              "Feature specs define expected inputs, refusal paths, and escalation triggers up front so behavior can be evaluated against real operational edge cases before release."
            ],
            bullets: [
              "Read-only retrieval and analysis tools decoupled from state-mutating actions",
              "Structured outputs validated against schema constraints before surfacing to operators",
              "Full trace logging of tool calls and retrieved records for debugging and review"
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
        "Uma aplicação web leve para ver os próximos autocarros da STCP por código ou nome de paragem sem aplicações pesadas. Construída com um backend Go sem dependências externas que faz proxy e cache da API da STCP, e um frontend em TypeScript que podes experimentar aqui ou na página dedicada /nbus/.",
      highlights: [
        "Pesquisa instantânea por código (ex. LFC, BCM1) ou nome (ex. Bolhão, Casa da Música) com ordenação exata e tolerante a acentos",
        "Chegadas ao vivo via stcp.pt com atualização automática a cada 20s, distinção clara entre ao vivo e previsto, e formato XhYmin acima de 60 min",
        "Navegação rápida por teclado (/ focar, ↑↓ escolher, r atualizar), filtro por linha, paragens fixadas/recentes e links partilháveis ?stop=CODIGO",
        "Zero dependências externas em Go e zero bibliotecas de runtime no frontend — compila tudo num único binário (~7 MB) via //go:embed",
        "Sandbox interativa embutida neste portefólio e página dedicada em /nbus/"
      ],
      liveAppHref: "/nbus/",
      liveAppLabel: "experimentar →",
      sandbox: "nbus",
      links: [],
      deepDive: {
        overview:
          "Ver quando passa o próximo autocarro da STCP no Porto não devia exigir abrir mapas pesados ou tabelas lentas. O nbus reduz o fluxo a uma única caixa de texto: escreves o código ou nome da paragem, primes Enter e vês as chegadas ao vivo.",
        stack: [
          { label: "backend", value: "Go stdlib net/http + //go:embed (0 deps externas)" },
          { label: "frontend", value: "TypeScript puro + Vite (0 deps de runtime)" },
          { label: "fonte de dados", value: "API de paragens e tempo real STCP (stcp.pt)" },
          { label: "cache", value: "TTL em memória (10m pesquisa, 10s tempo real)" },
          { label: "página dedicada", value: "francisco.nrio.eu/nbus/" },
          { label: "visibilidade", value: "Repositório privado (demo interativa aqui)" }
        ],
        sections: [
          {
            title: "Porquê um proxy Go à frente da STCP",
            body: [
              "Os endpoints /api/stops e /api/stops/{stopId}/realtime da STCP não enviam cabeçalhos CORS para browsers e paginam resultados onde um código exato pode ficar atrás de nomes alfabeticamente anteriores.",
              "O servidor Go trata do CORS, faz cache em memória de pesquisas e respostas em tempo real, verifica /stops/{CODIGO} quando há paginação para garantir prioridade a códigos exatos e embute o frontend num único executável."
            ],
            bullets: [
              "GET /api/stops?q=<pesquisa>&limit=<n> — ordenação sem acentos (código exato → prefixo → nome)",
              "GET /api/stops/{stopId}/realtime[?fresh=1] — chegadas ordenadas com opção de bypass à cache",
              "Inclui um Cloudflare Worker opcional para alojar o frontend estaticamente"
            ]
          },
          {
            title: "Distinção entre ao vivo e previsto + tempos legíveis",
            body: [
              "O endpoint de tempo real da STCP devolve previsões GTFS-RT (ARRIVING, ON_TIME, DELAYED, EARLY) e pode devolver entradas previstas quando não existe telemetria ao vivo.",
              "O nbus separa visualmente chegadas ao vivo de horários previstos na coluna de estado e converte tempos acima de 60 minutos para XhYmin junto à hora estimada."
            ]
          },
          {
            title: "Pegada mínima e resposta imediata",
            body: [
              "O frontend partilha o mesmo sistema de design monocromático Geist Mono deste portefólio: sem framework de runtime, pedidos com debounce e AbortController, atualização automática que pausa em separadores inativos e paragens fixadas em localStorage."
            ]
          }
        ]
      }
    },
    {
      slug: "tms-integration-architecture",
      name: "Integrações Blue Yonder LBS / TMS",
      kind: "case-study",
      featured: false,
      version: "Caso de Estudo",
      language: "Supply Chain · Integrações",
      license: "Anonimizado",
      status: "em curso",
      tagline:
        "Ligação entre operações de transporte e engenharia nas fronteiras de integração Blue Yonder LBS/TMS.",
      summary:
        "Uma nota de arquitetura anonimizada sobre como traduzo restrições de despacho, rotas e transportadores em contratos de integração explícitos, esquemas de staging resilientes e especificações testáveis entre negócio e engenharia.",
      highlights: [
        "Descoberta orientada ao domínio, convertendo casos-limite de transporte em especificações funcionais e técnicas claras",
        "Mapeamento explícito de payloads, fronteiras idempotentes e reconciliação entre sistemas TMS/LBS e ERP",
        "Tabelas de staging e auditoria em PostgreSQL para manter mensagens falhadas ou parciais observáveis e reprocessáveis",
        "Critérios de aceitação estruturados que alinham operações, arquitetura de soluções e engenharia backend"
      ],
      links: [],
      deepDive: {
        overview:
          "Os sistemas empresariais de transporte raramente falham por causa de uma única linha de código — falham no espaço entre exceções operacionais (cargas parciais, eventos tardios, paragens alteradas) e contratos de integração rígidos. Esta nota resume os padrões de análise de sistemas e product ownership que aplico em integrações Blue Yonder LBS/TMS.",
        stack: [
          { label: "função", value: "Analista de Sistemas e Product Owner" },
          { label: "domínio", value: "Tecnologia de Supply Chain e Transportes" },
          { label: "plataformas", value: "Blue Yonder LBS / TMS · APIs ERP / Transportadores" },
          { label: "camada de dados", value: "Staging, normalização e auditoria em PostgreSQL" },
          { label: "entrega", value: "Contratos baseados em specs e alinhamento de negócio" },
          { label: "visibilidade", value: "Nota de arquitetura anonimizada" }
        ],
        sections: [
          {
            title: "1. Fechar a lacuna entre negócio e engenharia",
            body: [
              "As equipas de operações pensam em exceções — desvios, entregas parciais, atrasos em cais e alterações de transportador — enquanto as equipas de engenharia precisam de transições de estado determinísticas e semântica clara por campo.",
              "Cada integração começa por mapear o ciclo de vida operacional numa matriz de estados explícita e num dicionário canónico de campos antes do desenvolvimento, detetando desalinhamentos cedo quando mudar ainda custa pouco."
            ],
            bullets: [
              "Mapeamento canónico entre envios TMS, paragens, equipamento e registos de faturação/ERP",
              "Regras claras de autoridade por campo para que atualizações bidirecionais nunca sobrescrevam estado crítico",
              "Exemplos concretos de payloads e cenários de erro anexados diretamente a cada especificação"
            ]
          },
          {
            title: "2. Staging resiliente e reconciliação em PostgreSQL",
            body: [
              "Tratar fluxos externos de logística como streams de eventos fora de ordem mantém os processos a jusante estáveis. Registar payloads recebidos em tabelas de staging normalizadas com chaves de idempotência permite reprocessamento seguro e rastreabilidade total.",
              "Separar o histórico bruto de ingestão das projeções operacionais normalizadas simplifica o diagnóstico quando um parceiro ou sistema externo envia dados inconsistentes."
            ]
          },
          {
            title: "3. Lançamento iterativo e observabilidade operacional",
            body: [
              "Em vez de migrações tudo-ou-nada, as integrações avançam com validação paralela, queries de reconciliação entre origem e destino e vistas de exceções acionáveis para analistas operacionais."
            ]
          }
        ]
      }
    },
    {
      slug: "agentic-logistics-workflows",
      name: "PostgreSQL e Fluxos de IA Agêntica",
      kind: "case-study",
      featured: false,
      version: "Caso de Estudo",
      language: "PostgreSQL · IA Agêntica",
      license: "Anonimizado",
      status: "em curso",
      tagline:
        "Fluxos de IA agêntica orientados por specs, sustentados por esquemas PostgreSQL normalizados e indexados.",
      summary:
        "Como o rigor na modelação de bases de dados e a orquestração de agentes baseada em especificações tornam funcionalidades de IA fiáveis em contextos de logística e software empresarial.",
      highlights: [
        "Modelação normalizada em PostgreSQL com indexação dirigida para consultas operacionais e recuperação de alto volume",
        "Constituições de agentes e esquemas de ferramentas orientados por specs que limitam ações a contratos verificáveis",
        "Retrieval-Augmented Generation (RAG) ancorado em registos relacionais estruturados em vez de prompts soltos",
        "Pontos de validação humana e registos de auditoria para decisões operacionais de maior impacto"
      ],
      links: [],
      deepDive: {
        overview:
          "Os fluxos de IA em operações empresariais são tão fiáveis quanto as estruturas de dados e os limites de ferramentas que os sustentam. Combinando modelação PostgreSQL e design de agentes orientado por specs (GH-600), esta nota sintetiza os padrões que aplico para levar protótipos de IA a software previsível em produção.",
        stack: [
          { label: "função", value: "Analista de Sistemas e Arquiteto de Soluções" },
          { label: "base de dados", value: "PostgreSQL (normalização, indexação, integridade)" },
          { label: "padrões de IA", value: "Fluxos agênticos, RAG, orquestração de ferramentas" },
          { label: "governação", value: "Design por specs, ferramentas delimitadas, auditoria" },
          { label: "certificação", value: "GitHub Certified: Agentic AI Developer (GH-600)" },
          { label: "visibilidade", value: "Nota de arquitetura anonimizada" }
        ],
        sections: [
          {
            title: "1. Disciplina de esquema antes dos prompts",
            body: [
              "Uma modelação relacional limpa elimina classes inteiras de alucinações. Quando estados de envio, restrições e marcas temporais vivem em tabelas PostgreSQL bem normalizadas e indexadas com restrições explícitas, os agentes consultam factos determinísticos em vez de adivinhar a partir de texto solto.",
              "As estratégias de indexação acompanham os padrões reais de acesso operacional — filtros temporais, junções por códigos de referência e filas de exceções — mantendo a recuperação rápida à medida que os dados crescem."
            ]
          },
          {
            title: "2. Contratos de ferramentas e limites fail-closed",
            body: [
              "Em vez de dar a um agente acesso amplo de escrita ou instruções vagas, cada fluxo é decomposto em ferramentas estreitas e tipadas, com separação clara entre leitura e escrita e validação determinística.",
              "As especificações definem entradas esperadas, caminhos de recusa e gatilhos de escalamento à partida, permitindo validar o comportamento contra casos-limite reais antes do lançamento."
            ],
            bullets: [
              "Ferramentas de consulta e análise só de leitura separadas de ações que alteram estado",
              "Saídas estruturadas validadas contra esquemas antes de chegar aos operadores",
              "Registo completo de chamadas a ferramentas e registos recuperados para depuração e auditoria"
            ]
          }
        ]
      }
    }
  ]
};

export const projects: Project[] = projectsByLocale.en;
