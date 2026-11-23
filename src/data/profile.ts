import type { Locale, PortfolioProfile } from "../types";

const BASE_LINKS = [
  { label: "github", href: "https://github.com/franciscorcastro" },
  { label: "linkedin", href: "https://www.linkedin.com/in/franciscorcastro/" }
];

const CERTIFICATIONS_EN = [
  {
    name: "GitHub Certified: Agentic AI Developer",
    authority: "Microsoft / GitHub",
    date: "Jul 2026 – Jul 2027",
    license: "6D88FC8D64D509BA",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/FranciscoNabaisRio-1558/6D88FC8D64D509BA?sharingId=57B2F61B23E0BF65",
    featured: true
  },
  {
    name: "Design Databases With PostgreSQL",
    authority: "Codecademy",
    date: "Oct 2025",
    license: "",
    url: "https://www.codecademy.com/profiles/innfastro/certificates/5f64e3b492de0000131ecbe0",
    featured: true
  },
  {
    name: "Google 5-Day Gen AI Intensive",
    authority: "Kaggle",
    date: "Apr 2025",
    license: "",
    url: "https://www.kaggle.com/certification/badges/franciscorcastro/96",
    featured: true
  },
  {
    name: "Intermediate Python",
    authority: "DataCamp",
    date: "Jan 2025",
    license: "",
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/8ffb91de6d4902a24dcb186631f22e71a7ff5727",
    featured: true
  },
  {
    name: "Google Data Analytics Specialization",
    authority: "Google / Coursera",
    date: "Jul 2024",
    license: "8CNJN3PWJ9HP",
    url: "https://www.coursera.org/account/accomplishments/specialization/8CNJN3PWJ9HP",
    featured: true
  },
  {
    name: "Data Analysis with R Programming",
    authority: "Google / Coursera",
    date: "Jul 2024",
    license: "LCYZH8LN7427",
    url: "https://www.coursera.org/account/accomplishments/records/LCYZH8LN7427",
    featured: false
  },
  {
    name: "Share Data Through the Art of Visualization",
    authority: "Google / Coursera",
    date: "Jun 2024",
    license: "FG66K22KBP9B",
    url: "https://www.coursera.org/account/accomplishments/records/FG66K22KBP9B",
    featured: false
  },
  {
    name: "Introduction to Python",
    authority: "DataCamp",
    date: "Jan 2025",
    license: "",
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/64df39b9a9a52351988f34e6cb4734d550c4fd58",
    featured: false
  },
  {
    name: "Introduction to Python",
    authority: "Kaggle",
    date: "Oct 2024",
    license: "",
    url: "https://www.kaggle.com/learn/certification/franciscorcastro/python",
    featured: false
  },
  {
    name: "Learning Cloud Computing: Core Concepts",
    authority: "LinkedIn Learning",
    date: "May 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/e7273ea241ef47a2b84edbb98aa4672259bb0232caed2f869030659c513f7ee0",
    featured: false
  },
  {
    name: "Finance Foundations",
    authority: "LinkedIn Learning",
    date: "Apr 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/d638147e9d05569b063a485a22f662a5025e223677fb59188195817588a0c638",
    featured: false
  },
  {
    name: "Managing Projects with Microsoft 365",
    authority: "LinkedIn Learning",
    date: "Apr 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/500b2ea9fbc1b6b7eea4a8300b065ecb81853e40d6cebac571f7325c37ded540",
    featured: false
  },
  {
    name: "Project Management Foundations",
    authority: "LinkedIn Learning",
    date: "Apr 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/d75e207e80a0c18dbd3928c13df5b53caca3cd33f221de7002cdbd18354fce7b",
    featured: false
  },
  {
    name: "Conflict Resolution For Beginners",
    authority: "LinkedIn Learning",
    date: "Apr 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/935d6c402a3aef66ac1ff235b905c6169ffe7e6b779c1717ced81a73d0fe974c",
    featured: false
  },
  {
    name: "What Is MoSCoW Prioritization?",
    authority: "LinkedIn Learning",
    date: "Mar 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/5950df7e604c278c202fd655f51854f82f5c4f1a202dfc2e7ebb6d8f2ae796c9",
    featured: false
  },
  {
    name: "Learning Excel Desktop (Microsoft 365)",
    authority: "LinkedIn Learning",
    date: "Mar 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/02287b4e72b106e13b401b72b1e069accbc5b440d8b777253ebbb5ace51c5132",
    featured: false
  },
  {
    name: "Excel Quick Tips",
    authority: "LinkedIn Learning",
    date: "Mar 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/e127f933ef0b9456bcebacb41e886e5c58447b5b140a7148629a9f031eb08c01",
    featured: false
  },
  {
    name: "Excel: PivotTables for Beginners",
    authority: "LinkedIn Learning",
    date: "Mar 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/3086fcd3ba6542f0d651a3343fae4a63c1c4b678cb35e7ce0aca712fd65b2e68",
    featured: false
  },
  {
    name: "Getting Started with Microsoft Excel",
    authority: "LinkedIn Learning",
    date: "Mar 2024",
    license: "",
    url: "https://www.linkedin.com/learning/certificates/93cba37a63549bae63bc8a677707ad1b5024c584d3c7754306903f70491ec7ab",
    featured: false
  },
  {
    name: "How to Write a Successful Research Paper",
    authority: "Udemy",
    date: "May 2023",
    license: "UC-80341322-b058-40dd-9f89-7c089c38583c",
    url: "https://www.udemy.com/certificate/UC-80341322-b058-40dd-9f89-7c089c38583c/",
    featured: false
  },
  {
    name: "Foundations of Project Management",
    authority: "Coursera",
    date: "Jan 2023",
    license: "HBCNM8EJWVC9",
    url: "https://www.coursera.org/account/accomplishments/certificate/HBCNM8EJWVC9",
    featured: false
  },
  {
    name: "Think Resilience Certificate",
    authority: "Post Carbon Institute",
    date: "Mar 2021",
    license: "",
    url: "",
    featured: false
  }
];

function localizeCertDatePt(date: string): string {
  return date
    .replace(/\bApr\b/g, "Abr")
    .replace(/\bMay\b/g, "Mai")
    .replace(/\bAug\b/g, "Ago")
    .replace(/\bSep\b/g, "Set")
    .replace(/\bOct\b/g, "Out")
    .replace(/\bDec\b/g, "Dez");
}

/**
 * Portfolio Profile Data (EN & PT)
 *
 * Sourced from Francisco Castro's LinkedIn export and GitHub profile (@franciscorcastro).
 */
export const profilesByLocale: Record<Locale, PortfolioProfile> = {
  en: {
    name: "Francisco Castro",
    handle: "franciscorcastro",
    email: "fc@nrio.eu",
    roleTitle: "Systems Analyst & Product Owner",
    subtitle:
      "Supply Chain & Transportation Technology · Blue Yonder LBS/TMS integrations · Bridging business and engineering",
    headline:
      "Systems Analyst & Product Owner · Supply Chain & Transportation Technology · Blue Yonder LBS/TMS integrations · Bridging business and engineering",
    location: "Porto, Portugal",
    status: "available for select work",
    openTo: [
      "supply chain, TMS/LBS integrations & product ownership",
      "data & PostgreSQL architecture",
      "agentic AI workflows & open-source collaboration"
    ],
    quickCmd: "gh repo view franciscorcastro/fush",
    bio: [
      "Systems Analyst & Product Owner working in supply chain and transportation technology in Porto, Portugal — bridging business requirements and engineering delivery.",
      "At ProperInn and AFACIS, I architect Blue Yonder LBS/TMS integrations, PostgreSQL data structures, and AI-backed software workflows. Outside client work, I build developer and transit tooling like fush (Rust) and nbus (Go/TypeScript)."
    ],
    links: BASE_LINKS,
    experience: [
      {
        period: "Aug 2024 – Present",
        location: "Porto, Portugal",
        role: "Systems Analyst",
        org: "ProperInn",
        description:
          "Bridging logistics operations and engineering delivery across supply chain, database architecture, and AI-backed software.",
        highlights: [
          "Architecting Blue Yonder LBS/TMS integrations, mapping operational requirements into reliable sync contracts and system workflows.",
          "Designing normalized, indexed PostgreSQL data structures built to scale for high-volume transportation and logistics workloads.",
          "Defining product requirements, technical specs, and spec-driven agentic AI workflows for client software delivery."
        ]
      },
      {
        period: "Aug 2024 – Present",
        location: "Barcelona, Spain",
        role: "Solutions Architect",
        org: "AFACIS",
        description:
          "Solutions architecture, systems design, and technical consulting connecting business objectives with pragmatic engineering execution.",
        highlights: [
          "Leading technical discovery and solutions architecture across client engagements, aligning domain constraints with maintainable system design.",
          "Translating stakeholder needs into clear architectural specifications, data models, and iterative delivery plans."
        ]
      },
      {
        period: "Sep 2023 – Jul 2024",
        location: "Braga, Portugal",
        role: "Service Desk Agent",
        org: "Fujitsu Portugal",
        description:
          "Technical incident triage, troubleshooting, and multilingual user support across enterprise IT environments."
      },
      {
        period: "Oct 2022 – Apr 2023",
        location: "Athens, Greece",
        role: "Curricular Intern (19.6 / 20)",
        org: "Embassy of Portugal in Athens",
        description:
          "Daily political and macroeconomic reporting (in coordination with AICEP), consular administration, cultural programming, diplomatic representation, cloud workflow transition, telephone routing redesign, and a consular productivity monitoring system."
      },
      {
        period: "Oct 2020 – Sep 2022",
        location: "Porto, Portugal",
        role: "Porto Ambassador",
        org: "SPEAK - Share your world!",
        description: "Community coordination and intercultural exchange facilitation in Porto."
      },
      {
        period: "Oct 2020 – Oct 2021",
        location: "Porto, Portugal",
        role: "Treasurer",
        org: "NERI-UP",
        description:
          "Financial management and budgeting for the University of Porto International Relations student society."
      }
    ],
    skillGroups: [
      {
        title: "AI & Agents",
        items: [
          "Agentic AI Development",
          "Retrieval-Augmented Generation (RAG)",
          "Generative AI & Prompt Engineering",
          "Google Gemini"
        ]
      },
      {
        title: "Data & Databases",
        items: [
          "PostgreSQL & Database Design",
          "SQL, Power Query & Tableau",
          "Statistical & Exploratory Analysis",
          "Data Cleaning & Visualization"
        ]
      },
      {
        title: "Systems & Tooling",
        items: [
          "Software Systems Analysis",
          "Blue Yonder LBS / TMS Integrations",
          "Rust (CLI & Windows tooling)",
          "GitHub & Cloud Computing"
        ]
      },
      {
        title: "Domain & Delivery",
        items: [
          "Supply Chain & Transportation Tech",
          "Product Ownership & Business Alignment",
          "Solutions Architecture & Consulting",
          "Project & Priority Management"
        ]
      }
    ],
    languages: [
      { name: "Portuguese", level: "Native / Bilingual" },
      { name: "English", level: "Native / Bilingual" },
      { name: "French", level: "Professional" },
      { name: "Spanish", level: "Professional" }
    ],
    education: [
      {
        school: "NOVA FCSH",
        degree: "MSc in Political Science & International Relations",
        period: "2021 – 2023",
        note: "Thesis internship completed at the Embassy of Portugal in Athens."
      },
      {
        school: "Universidade do Porto",
        degree: "Bachelor's Degree (Licenciatura)",
        period: "2018 – 2021",
        note: "Additional coursework completed in Spring 2021."
      },
      {
        school: "Collegium Civitas",
        degree: "ERASMUS Exchange",
        period: "Feb 2020 – Jun 2020",
        note: "Warsaw, Poland."
      }
    ],
    volunteering: [
      {
        org: "VO.U. - Associação de Voluntariado Universitário",
        role: "Instructor, VO.U. Formar",
        period: "Oct 2020 – Apr 2021",
        note: "Facilitated sessions and workshops advocating human rights."
      },
      {
        org: "AEFLUP",
        role: "Cultural Department Member",
        period: "Oct 2019",
        note: "Organized cultural events for students at the Faculty of Arts (FLUP)."
      },
      {
        org: "Colégio Paulo VI",
        role: "Student Mentor",
        period: "Sep 2014 – Jun 2015",
        note: "Peer mentoring program."
      }
    ],
    certifications: CERTIFICATIONS_EN
  },
  pt: {
    name: "Francisco Castro",
    handle: "franciscorcastro",
    email: "fc@nrio.eu",
    roleTitle: "Analista de Sistemas e Product Owner",
    subtitle:
      "Tecnologia de Supply Chain e Transportes · Integrações Blue Yonder LBS/TMS · Ligação entre negócio e engenharia",
    headline:
      "Analista de Sistemas e Product Owner · Tecnologia de Supply Chain e Transportes · Integrações Blue Yonder LBS/TMS · Ligação entre negócio e engenharia",
    location: "Porto, Portugal",
    status: "disponível para projetos selecionados",
    openTo: [
      "supply chain, integrações TMS/LBS e product ownership",
      "arquitetura de dados e PostgreSQL",
      "fluxos de IA agêntica e colaboração open-source"
    ],
    quickCmd: "gh repo view franciscorcastro/fush",
    bio: [
      "Analista de sistemas e Product Owner em tecnologia de supply chain e transportes no Porto, Portugal — a ligar requisitos de negócio e entrega de engenharia.",
      "Na ProperInn e na AFACIS, arquiteto integrações Blue Yonder LBS/TMS, estruturas de dados em PostgreSQL e fluxos de software apoiados por IA. Fora do trabalho com clientes, desenvolvo ferramentas como o fush (Rust) e o nbus (Go/TypeScript)."
    ],
    links: BASE_LINKS,
    experience: [
      {
        period: "Ago 2024 – Presente",
        location: "Porto, Portugal",
        role: "Analista de Sistemas",
        org: "ProperInn",
        description:
          "Ligação entre operações de logística e entrega de engenharia em supply chain, arquitetura de bases de dados e software apoiado por IA.",
        highlights: [
          "Arquitetura de integrações Blue Yonder LBS/TMS, traduzindo requisitos operacionais em contratos de sincronização e fluxos fiáveis.",
          "Conceção de estruturas de dados normalizadas e indexadas em PostgreSQL para grandes volumes operacionais de transporte e logística.",
          "Definição de requisitos de produto, especificações técnicas e fluxos de IA agêntica orientados por specs para projetos de clientes."
        ]
      },
      {
        period: "Ago 2024 – Presente",
        location: "Barcelona, Espanha",
        role: "Arquiteto de Soluções",
        org: "AFACIS",
        description:
          "Arquitetura de soluções, conceção de sistemas e consultoria técnica na ligação entre objetivos de negócio e execução de engenharia.",
        highlights: [
          "Condução de descoberta técnica e arquitetura de soluções, alinhando restrições de domínio com sistemas fáceis de manter.",
          "Tradução de necessidades dos stakeholders em especificações de arquitetura, modelos de dados e planos de entrega iterativos."
        ]
      },
      {
        period: "Set 2023 – Jul 2024",
        location: "Braga, Portugal",
        role: "Agente de Service Desk",
        org: "Fujitsu Portugal",
        description:
          "Triagem técnica de incidentes, resolução de problemas e suporte multilingue a utilizadores em ambientes de TI empresariais."
      },
      {
        period: "Out 2022 – Abr 2023",
        location: "Atenas, Grécia",
        role: "Estagiário Curricular (19,6 / 20)",
        org: "Embaixada de Portugal em Atenas",
        description:
          "Relatórios políticos e macroeconómicos diários (em coordenação com a AICEP), administração consular, programação cultural, representação diplomática, transição para fluxos na cloud, redesenho de encaminhamento telefónico e sistema de monitorização de produtividade consular."
      },
      {
        period: "Out 2020 – Set 2022",
        location: "Porto, Portugal",
        role: "Embaixador no Porto",
        org: "SPEAK - Share your world!",
        description: "Coordenação comunitária e facilitação de intercâmbio intercultural no Porto."
      },
      {
        period: "Out 2020 – Out 2021",
        location: "Porto, Portugal",
        role: "Tesoureiro",
        org: "NERI-UP",
        description:
          "Gestão financeira e orçamental do Núcleo de Estudantes de Relações Internacionais da Universidade do Porto."
      }
    ],
    skillGroups: [
      {
        title: "IA e Agentes",
        items: [
          "Desenvolvimento de IA Agêntica",
          "Retrieval-Augmented Generation (RAG)",
          "IA Generativa e Prompt Engineering",
          "Google Gemini"
        ]
      },
      {
        title: "Dados e Bases de Dados",
        items: [
          "PostgreSQL e Modelação de Bases de Dados",
          "SQL, Power Query e Tableau",
          "Análise Estatística e Exploratória",
          "Limpeza e Visualização de Dados"
        ]
      },
      {
        title: "Sistemas e Ferramentas",
        items: [
          "Análise de Sistemas de Software",
          "Integrações Blue Yonder LBS / TMS",
          "Rust (CLI e ferramentas Windows)",
          "GitHub e Cloud Computing"
        ]
      },
      {
        title: "Domínio e Entrega",
        items: [
          "Tecnologia de Supply Chain e Transportes",
          "Product Ownership e Alinhamento de Negócio",
          "Arquitetura de Soluções e Consultoria",
          "Gestão de Projetos e Prioridades"
        ]
      }
    ],
    languages: [
      { name: "Português", level: "Nativo / Bilingue" },
      { name: "Inglês", level: "Nativo / Bilingue" },
      { name: "Francês", level: "Profissional" },
      { name: "Espanhol", level: "Profissional" }
    ],
    education: [
      {
        school: "NOVA FCSH",
        degree: "Mestrado em Ciência Política e Relações Internacionais",
        period: "2021 – 2023",
        note: "Estágio curricular concluído na Embaixada de Portugal em Atenas."
      },
      {
        school: "Universidade do Porto",
        degree: "Licenciatura",
        period: "2018 – 2021",
        note: "Unidades curriculares adicionais concluídas na primavera de 2021."
      },
      {
        school: "Collegium Civitas",
        degree: "Intercâmbio ERASMUS",
        period: "Fev 2020 – Jun 2020",
        note: "Varsóvia, Polónia."
      }
    ],
    volunteering: [
      {
        org: "VO.U. - Associação de Voluntariado Universitário",
        role: "Formador, VO.U. Formar",
        period: "Out 2020 – Abr 2021",
        note: "Dinamização de sessões e oficinas de sensibilização para os direitos humanos."
      },
      {
        org: "AEFLUP",
        role: "Membro do Departamento Cultural",
        period: "Out 2019",
        note: "Organização de eventos culturais para estudantes da Faculdade de Letras (FLUP)."
      },
      {
        org: "Colégio Paulo VI",
        role: "Mentor de Alunos",
        period: "Set 2014 – Jun 2015",
        note: "Programa de mentoria entre pares."
      }
    ],
    certifications: CERTIFICATIONS_EN.map((cert) => ({
      ...cert,
      date: localizeCertDatePt(cert.date)
    }))
  }
};

export const profile: PortfolioProfile = profilesByLocale.en;
