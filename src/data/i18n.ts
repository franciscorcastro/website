import type { Locale } from "../types";

export interface UiCopy {
  pageTitle: string;
  pageDescription: string;
  nav: {
    projects: string;
    cv: string;
    contact: string;
    github: string;
    linkedin: string;
    cmdPaletteAria: string;
    themeToggleAria: string;
    langToggleAria: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    viewProjects: string;
    downloadCv: string;
    portraitAlt: string;
  };
  copy: {
    copy: string;
    copied: string;
    unsupported: string;
  };
  sections: {
    projectsTitle: string;
    projectSingular: string;
    projectPlural: string;
    caseStudySingular: string;
    caseStudyPlural: string;
    cvTitle: string;
    cvMeta: string;
    cvDownloadLabel: string;
    cvPdfHref: string;
    cvPdfFilename: string;
    cvExperienceTitle: string;
    cvSkillsTitle: string;
    cvLanguagesTitle: string;
    cvEducationTitle: string;
    cvVolunteeringTitle: string;
    cvCertificationsTitle: string;
    certFeatured: (count: number) => string;
    certAll: (count: number) => string;
    contactTitle: string;
    contactDirectTitle: string;
    contactDirectNote: string;
    contactSendEmail: string;
    contactOpenToTitle: string;
  };
  projects: {
    highlightsTitle: string;
    caseStudyHighlightsTitle: string;
    deepDiveLink: string;
    readNoteLink: string;
    tryLiveLink: string;
    sandboxTitle: string;
    sandboxMeta: string;
    openStandalone: string;
    backToPortfolio: string;
    backToAllProjects: string;
    crumbPrefix: string;
    notFoundTitle: (slug: string) => string;
    notFoundBody: string;
    specsTitle: string;
    archTitle: string;
    notesCount: (count: number) => string;
    capabilitiesTitle: string;
    copyAnchorAria: (label: string) => string;
  };
  footer: {
    locationLine: string;
    top: string;
    projects: string;
    cv: string;
    contact: string;
    cvPdf: string;
  };
  palette: {
    title: string;
    placeholder: string;
    searchAria: string;
    listAria: string;
    empty: string;
    footHints: string;
    footShortcut: string;
    groups: {
      project: string;
      go: string;
      copy: string;
      theme: string;
      lang: string;
      view: string;
      open: string;
    };
    cmd: {
      deepDive: (name: string) => string;
      openApp: (name: string) => string;
      home: string;
      projects: string;
      cv: string;
      contact: string;
      downloadCv: string;
      downloadCvHint: string;
      copyEmail: (email: string) => string;
      clipboardHint: string;
      switchTheme: (next: "light" | "dark") => string;
      currentTheme: (current: "light" | "dark") => string;
      switchLang: (next: Locale) => string;
      currentLang: (current: Locale) => string;
      showAllCerts: (count: number) => string;
      showFeaturedCerts: (count: number) => string;
      filterHint: string;
      externalHint: string;
      llmsTxt: string;
    };
  };
}

export const uiCopy: Record<Locale, UiCopy> = {
  en: {
    pageTitle: "Francisco Castro — Systems Analyst & Product Owner",
    pageDescription:
      "Portfolio of Francisco Castro (franciscorcastro) — Systems Analyst & Product Owner based in Porto, Portugal. Supply chain & transportation tech, Blue Yonder LBS/TMS integrations, PostgreSQL, agentic AI workflows, and Windows-native Rust tooling.",
    nav: {
      projects: "projects",
      cv: "cv",
      contact: "contact",
      github: "github",
      linkedin: "linkedin",
      cmdPaletteAria: "Open command palette (Ctrl+K or Cmd+K)",
      themeToggleAria: "Toggle color theme",
      langToggleAria: "Switch language to Portuguese",
      themeLight: "theme: light",
      themeDark: "theme: dark"
    },
    hero: {
      viewProjects: "view projects",
      downloadCv: "download cv",
      portraitAlt: "Portrait of Francisco Castro"
    },
    copy: {
      copy: "copy",
      copied: "copied",
      unsupported: "unsupported"
    },
    sections: {
      projectsTitle: "Projects & Case Studies",
      projectSingular: "project",
      projectPlural: "projects",
      caseStudySingular: "case study",
      caseStudyPlural: "case studies",
      cvTitle: "CV",
      cvMeta: "experience · skills · education · certifications",
      cvDownloadLabel: "download pdf",
      cvPdfHref: "/cv.pdf",
      cvPdfFilename: "Francisco-Castro-CV.pdf",
      cvExperienceTitle: "Experience",
      cvSkillsTitle: "Skills",
      cvLanguagesTitle: "Languages",
      cvEducationTitle: "Education",
      cvVolunteeringTitle: "Volunteering",
      cvCertificationsTitle: "Certifications",
      certFeatured: (count) => `featured (${count})`,
      certAll: (count) => `all (${count})`,
      contactTitle: "Contact",
      contactDirectTitle: "Direct email",
      contactDirectNote:
        "Fastest way to reach me regarding supply chain systems, integrations, data architecture, or tooling.",
      contactSendEmail: "send email",
      contactOpenToTitle: "Open to"
    },
    projects: {
      highlightsTitle: "key capabilities",
      caseStudyHighlightsTitle: "key practices",
      deepDiveLink: "deep dive →",
      readNoteLink: "read note →",
      tryLiveLink: "try live →",
      sandboxTitle: "Live Sandbox",
      sandboxMeta: "interactive · stcp porto",
      openStandalone: "open standalone (/nbus/) →",
      backToPortfolio: "← back to portfolio",
      backToAllProjects: "← back to all projects",
      crumbPrefix: "projects",
      notFoundTitle: (slug) => `Project "${slug}" not found`,
      notFoundBody: "No matching project entry exists in src/data/projects.ts.",
      specsTitle: "Specifications",
      archTitle: "Architecture & Design",
      notesCount: (count) => `${count} ${count === 1 ? "note" : "notes"}`,
      capabilitiesTitle: "Capabilities",
      copyAnchorAria: (label) => `Copy link to ${label}`
    },
    footer: {
      locationLine: "Francisco Castro · Porto, Portugal",
      top: "top",
      projects: "projects",
      cv: "cv",
      contact: "contact",
      cvPdf: "cv.pdf"
    },
    palette: {
      title: "Command palette",
      placeholder: "type a command, section, or project...",
      searchAria: "Search commands",
      listAria: "Commands",
      empty: "no matching commands",
      footHints: "↑↓ navigate · enter run · esc close",
      footShortcut: "ctrl/cmd+k or /",
      groups: {
        project: "project",
        go: "go",
        copy: "copy",
        theme: "theme",
        lang: "lang",
        view: "view",
        open: "open"
      },
      cmd: {
        deepDive: (name) => `${name} — deep dive`,
        openApp: (name) => `open ${name} (standalone app)`,
        home: "home / hero",
        projects: "01 projects",
        cv: "02 cv",
        contact: "03 contact",
        downloadCv: "download cv (pdf)",
        downloadCvHint: "cv.pdf",
        copyEmail: (email) => `copy email (${email})`,
        clipboardHint: "clipboard",
        switchTheme: (next) => `switch theme to ${next}`,
        currentTheme: (current) => `currently ${current}`,
        switchLang: (next) =>
          next === "pt"
            ? "switch language to PT (Português)"
            : "switch language to EN (English)",
        currentLang: (current) => `currently ${current.toUpperCase()}`,
        showAllCerts: (count) => `show all certifications (${count})`,
        showFeaturedCerts: (count) => `show featured certifications (${count})`,
        filterHint: "filter",
        externalHint: "external",
        llmsTxt: "llms.txt (structured profile)"
      }
    }
  },
  pt: {
    pageTitle: "Francisco Castro — Analista de Sistemas e Product Owner",
    pageDescription:
      "Portefólio de Francisco Castro (franciscorcastro) — Analista de Sistemas e Product Owner no Porto, Portugal. Tecnologia de supply chain e transportes, integrações Blue Yonder LBS/TMS, PostgreSQL, IA agêntica e ferramentas em Rust.",
    nav: {
      projects: "projetos",
      cv: "cv",
      contact: "contacto",
      github: "github",
      linkedin: "linkedin",
      cmdPaletteAria: "Abrir paleta de comandos (Ctrl+K ou Cmd+K)",
      themeToggleAria: "Alternar tema de cores",
      langToggleAria: "Mudar idioma para inglês",
      themeLight: "tema: claro",
      themeDark: "tema: escuro"
    },
    hero: {
      viewProjects: "ver projetos",
      downloadCv: "descarregar cv",
      portraitAlt: "Retrato de Francisco Castro"
    },
    copy: {
      copy: "copiar",
      copied: "copiado",
      unsupported: "não suportado"
    },
    sections: {
      projectsTitle: "Projetos e Casos de Estudo",
      projectSingular: "projeto",
      projectPlural: "projetos",
      caseStudySingular: "caso de estudo",
      caseStudyPlural: "casos de estudo",
      cvTitle: "CV",
      cvMeta: "experiência · competências · formação · certificações",
      cvDownloadLabel: "descarregar pdf",
      cvPdfHref: "/cv-pt.pdf",
      cvPdfFilename: "Francisco-Castro-CV-PT.pdf",
      cvExperienceTitle: "Experiência",
      cvSkillsTitle: "Competências",
      cvLanguagesTitle: "Idiomas",
      cvEducationTitle: "Formação",
      cvVolunteeringTitle: "Voluntariado",
      cvCertificationsTitle: "Certificações",
      certFeatured: (count) => `destaque (${count})`,
      certAll: (count) => `todas (${count})`,
      contactTitle: "Contacto",
      contactDirectTitle: "Email direto",
      contactDirectNote:
        "A forma mais rápida de me contactar sobre sistemas de supply chain, integrações, arquitetura de dados ou ferramentas CLI.",
      contactSendEmail: "enviar email",
      contactOpenToTitle: "Disponível para"
    },
    projects: {
      highlightsTitle: "principais funcionalidades",
      caseStudyHighlightsTitle: "práticas-chave",
      deepDiveLink: "explorar →",
      readNoteLink: "ler nota →",
      tryLiveLink: "experimentar →",
      sandboxTitle: "Sandbox ao vivo",
      sandboxMeta: "interativo · stcp porto",
      openStandalone: "abrir app dedicada (/nbus/) →",
      backToPortfolio: "← voltar ao portefólio",
      backToAllProjects: "← voltar a todos os projetos",
      crumbPrefix: "projetos",
      notFoundTitle: (slug) => `Projeto "${slug}" não encontrado`,
      notFoundBody: "Não existe nenhuma entrada correspondente em src/data/projects.ts.",
      specsTitle: "Especificações",
      archTitle: "Arquitetura e Design",
      notesCount: (count) => `${count} ${count === 1 ? "nota" : "notas"}`,
      capabilitiesTitle: "Funcionalidades",
      copyAnchorAria: (label) => `Copiar link para ${label}`
    },
    footer: {
      locationLine: "Francisco Castro · Porto, Portugal",
      top: "topo",
      projects: "projetos",
      cv: "cv",
      contact: "contacto",
      cvPdf: "cv.pdf"
    },
    palette: {
      title: "Paleta de comandos",
      placeholder: "escreva um comando, secção ou projeto...",
      searchAria: "Pesquisar comandos",
      listAria: "Comandos",
      empty: "sem comandos correspondentes",
      footHints: "↑↓ navegar · enter executar · esc fechar",
      footShortcut: "ctrl/cmd+k ou /",
      groups: {
        project: "projeto",
        go: "ir",
        copy: "copiar",
        theme: "tema",
        lang: "idioma",
        view: "ver",
        open: "abrir"
      },
      cmd: {
        deepDive: (name) => `${name} — explorar`,
        openApp: (name) => `abrir ${name} (app dedicada)`,
        home: "início / resumo",
        projects: "01 projetos",
        cv: "02 cv",
        contact: "03 contacto",
        downloadCv: "descarregar cv (pdf)",
        downloadCvHint: "cv-pt.pdf",
        copyEmail: (email) => `copiar email (${email})`,
        clipboardHint: "área de transf.",
        switchTheme: (next) =>
          next === "dark" ? "mudar tema para escuro" : "mudar tema para claro",
        currentTheme: (current) =>
          current === "dark" ? "atual: escuro" : "atual: claro",
        switchLang: (next) =>
          next === "pt"
            ? "mudar idioma para PT (Português)"
            : "mudar idioma para EN (Inglês)",
        currentLang: (current) => `atual: ${current.toUpperCase()}`,
        showAllCerts: (count) => `mostrar todas as certificações (${count})`,
        showFeaturedCerts: (count) => `mostrar certificações em destaque (${count})`,
        filterHint: "filtro",
        externalHint: "externo",
        llmsTxt: "llms.txt (perfil estruturado)"
      }
    }
  }
};
