import type { Locale } from "../types";

export interface UiCopy {
  pageTitle: string;
  pageDescription: string;
  nav: {
    projects: string;
    caseStudies: string;
    openSource: string;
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
    caseStudiesTitle: string;
    caseStudySingular: string;
    caseStudyPlural: string;
    openSourceTitle: string;
    openSourceRepoSingular: string;
    openSourceRepoPlural: string;
    cvTitle: string;
    cvMeta: string;
    cvShowLabel: string;
    cvHideLabel: string;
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
  };
  projects: {
    highlightsTitle: string;
    caseStudyHighlightsTitle: string;
    tryLiveLink: string;
    copyAnchorAria: (label: string) => string;
  };
  footer: {
    locationLine: string;
    top: string;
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
      openApp: (name: string) => string;
      home: string;
      projects: string;
      caseStudies: string;
      openSource: string;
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
      "Portfolio of Francisco Castro (franciscorcastro) — Systems Analyst & Product Owner based in Porto, Portugal. Supply chain & transportation tech, Blue Yonder LBS/TMS integrations, transportation optimization, agentic AI workflows, and developer tooling.",
    nav: {
      projects: "projects",
      caseStudies: "selected work",
      openSource: "open source",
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
      projectsTitle: "Personal Projects",
      projectSingular: "project",
      projectPlural: "projects",
      caseStudiesTitle: "Selected Work",
      caseStudySingular: "system",
      caseStudyPlural: "systems",
      openSourceTitle: "Open Source Contributions",
      openSourceRepoSingular: "repo",
      openSourceRepoPlural: "repos",
      cvTitle: "CV",
      cvMeta: "experience · skills · education · certifications",
      cvShowLabel: "show cv",
      cvHideLabel: "hide cv",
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
      contactDirectNote: "Fastest way to reach me.",
      contactSendEmail: "send email"
    },
    projects: {
      highlightsTitle: "key capabilities",
      caseStudyHighlightsTitle: "key practices",
      tryLiveLink: "try live →",
      copyAnchorAria: (label) => `Copy link to ${label}`
    },
    footer: {
      locationLine: "Francisco Castro · Porto, Portugal",
      top: "top",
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
        openApp: (name) => `open ${name} (standalone app)`,
        home: "home / hero",
        cv: "01 cv",
        caseStudies: "02 selected work",
        projects: "03 personal projects",
        openSource: "04 open source",
        contact: "05 contact",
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
      "Portefólio de Francisco Castro (franciscorcastro) — Analista de Sistemas e Product Owner no Porto, Portugal. Tecnologia de supply chain e transportes, integrações Blue Yonder LBS/TMS, otimização de transportes, IA agêntica e ferramentas de desenvolvimento.",
    nav: {
      projects: "projetos",
      caseStudies: "trabalho selecionado",
      openSource: "open source",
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
      projectsTitle: "Projetos Pessoais",
      projectSingular: "projeto",
      projectPlural: "projetos",
      caseStudiesTitle: "Trabalho Selecionado",
      caseStudySingular: "sistema",
      caseStudyPlural: "sistemas",
      openSourceTitle: "Contribuições Open Source",
      openSourceRepoSingular: "repositório",
      openSourceRepoPlural: "repositórios",
      cvTitle: "CV",
      cvMeta: "experiência · competências · formação · certificações",
      cvShowLabel: "ver cv",
      cvHideLabel: "ocultar cv",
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
      contactDirectNote: "A forma mais rápida de me contactar.",
      contactSendEmail: "enviar email"
    },
    projects: {
      highlightsTitle: "principais funcionalidades",
      caseStudyHighlightsTitle: "práticas-chave",
      tryLiveLink: "experimentar →",
      copyAnchorAria: (label) => `Copiar link para ${label}`
    },
    footer: {
      locationLine: "Francisco Castro · Porto, Portugal",
      top: "topo",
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
        openApp: (name) => `abrir ${name} (app dedicada)`,
        home: "início / resumo",
        cv: "01 cv",
        caseStudies: "02 trabalho selecionado",
        projects: "03 projetos pessoais",
        openSource: "04 open source",
        contact: "05 contacto",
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
