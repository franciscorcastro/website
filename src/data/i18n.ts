import type { Locale } from "../types";

export interface UiCopy {
  pageTitle: string;
  pageDescription: string;
  nav: {
    projects: string;
    experience: string;
    skills: string;
    education: string;
    certifications: string;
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
    openToLabel: string;
    viewProjects: string;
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
    experienceTitle: string;
    experienceMeta: string;
    skillsTitle: string;
    skillsMeta: string;
    educationTitle: string;
    educationMeta: string;
    educationPaneTitle: string;
    volunteeringPaneTitle: string;
    certificationsTitle: string;
    certFeatured: (count: number) => string;
    certAll: (count: number) => string;
    contactTitle: string;
    contactDirectTitle: string;
    contactDirectNote: string;
    contactSendEmail: string;
    contactOpenToTitle: string;
  };
  projects: {
    deepDiveLink: string;
    backToPortfolio: string;
    backToAllProjects: string;
    crumbPrefix: string;
    notFoundTitle: (slug: string) => string;
    notFoundBody: string;
    specsTitle: string;
    archTitle: string;
    notesCount: (count: number) => string;
    capabilitiesTitle: string;
  };
  footer: {
    locationLine: string;
    top: string;
    projects: string;
    contact: string;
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
      home: string;
      projects: string;
      experience: string;
      skills: string;
      education: string;
      certifications: string;
      contact: string;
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
    pageTitle: "Francisco Castro — Systems & Data Analyst",
    pageDescription:
      "Portfolio of Francisco Castro (colherdesopa) — Systems & Data Analyst based in Porto, Portugal. Building data engineering, agentic AI workflows, and Windows-native Rust tooling.",
    nav: {
      projects: "projects",
      experience: "experience",
      skills: "skills",
      education: "education",
      certifications: "certifications",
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
      openToLabel: "open to:",
      viewProjects: "view projects"
    },
    copy: {
      copy: "copy",
      copied: "copied",
      unsupported: "unsupported"
    },
    sections: {
      projectsTitle: "Projects",
      projectSingular: "project",
      projectPlural: "projects",
      experienceTitle: "Experience",
      experienceMeta: "2020 – present",
      skillsTitle: "Skills & Languages",
      skillsMeta: "ai · data engineering · systems · 4 languages",
      educationTitle: "Education & Volunteering",
      educationMeta: "nova fcsh · universidade do porto · collegium civitas",
      educationPaneTitle: "Education",
      volunteeringPaneTitle: "Volunteering",
      certificationsTitle: "Certifications",
      certFeatured: (count) => `featured (${count})`,
      certAll: (count) => `all (${count})`,
      contactTitle: "Contact",
      contactDirectTitle: "Direct email",
      contactDirectNote:
        "Fastest way to reach me regarding data architecture, agentic workflows, or tooling.",
      contactSendEmail: "send email",
      contactOpenToTitle: "Open to"
    },
    projects: {
      deepDiveLink: "deep dive →",
      backToPortfolio: "← back to portfolio",
      backToAllProjects: "← back to all projects",
      crumbPrefix: "projects",
      notFoundTitle: (slug) => `Project "${slug}" not found`,
      notFoundBody: "No matching project entry exists in src/data/projects.ts.",
      specsTitle: "Specifications",
      archTitle: "Architecture & Design",
      notesCount: (count) => `${count} ${count === 1 ? "note" : "notes"}`,
      capabilitiesTitle: "Capabilities"
    },
    footer: {
      locationLine: "Francisco Castro · Porto, Portugal",
      top: "top",
      projects: "projects",
      contact: "contact"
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
        home: "home / hero",
        projects: "01 projects",
        experience: "02 experience",
        skills: "03 skills & languages",
        education: "04 education & volunteering",
        certifications: "05 certifications",
        contact: "06 contact",
        copyEmail: (email) => `copy email (${email})`,
        clipboardHint: "clipboard",
        switchTheme: (next) => `switch theme to ${next}`,
        currentTheme: (current) => `currently ${current}`,
        switchLang: (next) => (next === "pt" ? "switch language to PT (Português)" : "switch language to EN (English)"),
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
    pageTitle: "Francisco Castro — Analista de Sistemas e Dados",
    pageDescription:
      "Portefólio de Francisco Castro (colherdesopa) — Analista de Sistemas e Dados no Porto, Portugal. Engenharia de dados, fluxos de IA agêntica e ferramentas em Rust para Windows.",
    nav: {
      projects: "projetos",
      experience: "experiência",
      skills: "competências",
      education: "formação",
      certifications: "certificações",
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
      openToLabel: "disponível para:",
      viewProjects: "ver projetos"
    },
    copy: {
      copy: "copiar",
      copied: "copiado",
      unsupported: "não suportado"
    },
    sections: {
      projectsTitle: "Projetos",
      projectSingular: "projeto",
      projectPlural: "projetos",
      experienceTitle: "Experiência",
      experienceMeta: "2020 – presente",
      skillsTitle: "Competências e Idiomas",
      skillsMeta: "ia · engenharia de dados · sistemas · 4 idiomas",
      educationTitle: "Formação e Voluntariado",
      educationMeta: "nova fcsh · universidade do porto · collegium civitas",
      educationPaneTitle: "Formação Académica",
      volunteeringPaneTitle: "Voluntariado",
      certificationsTitle: "Certificações",
      certFeatured: (count) => `destaque (${count})`,
      certAll: (count) => `todas (${count})`,
      contactTitle: "Contacto",
      contactDirectTitle: "Email direto",
      contactDirectNote:
        "A forma mais rápida de me contactar sobre arquitetura de dados, fluxos agênticos ou ferramentas CLI.",
      contactSendEmail: "enviar email",
      contactOpenToTitle: "Disponível para"
    },
    projects: {
      deepDiveLink: "explorar →",
      backToPortfolio: "← voltar ao portefólio",
      backToAllProjects: "← voltar a todos os projetos",
      crumbPrefix: "projetos",
      notFoundTitle: (slug) => `Projeto "${slug}" não encontrado`,
      notFoundBody: "Não existe nenhuma entrada correspondente em src/data/projects.ts.",
      specsTitle: "Especificações",
      archTitle: "Arquitetura e Design",
      notesCount: (count) => `${count} ${count === 1 ? "nota" : "notas"}`,
      capabilitiesTitle: "Funcionalidades"
    },
    footer: {
      locationLine: "Francisco Castro · Porto, Portugal",
      top: "topo",
      projects: "projetos",
      contact: "contacto"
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
        home: "início / resumo",
        projects: "01 projetos",
        experience: "02 experiência",
        skills: "03 competências e idiomas",
        education: "04 formação e voluntariado",
        certifications: "05 certificações",
        contact: "06 contacto",
        copyEmail: (email) => `copiar email (${email})`,
        clipboardHint: "área de transf.",
        switchTheme: (next) =>
          next === "dark" ? "mudar tema para escuro" : "mudar tema para claro",
        currentTheme: (current) =>
          current === "dark" ? "atual: escuro" : "atual: claro",
        switchLang: (next) =>
          next === "pt" ? "mudar idioma para PT (Português)" : "mudar idioma para EN (Inglês)",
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
