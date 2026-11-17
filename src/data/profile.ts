import type { PortfolioProfile } from "../types";

/**
 * Portfolio Profile Data
 *
 * Sourced from Francisco Castro's LinkedIn export and GitHub profile (@colherdesopa).
 */
export const profile: PortfolioProfile = {
  name: "Francisco Castro",
  handle: "colherdesopa",
  email: "fc@nrio.eu",
  headline: "Systems & Data Analyst",
  location: "Porto, Portugal",
  status: "available for select work",
  openTo: [
    "data & PostgreSQL architecture",
    "agentic AI workflows",
    "advisory & open-source collaboration"
  ],
  quickCmd: "gh repo view colherdesopa/fush",
  bio: [
    "Systems and data analyst working across database engineering, analytics, and agentic AI software in Porto, Portugal.",
    "At ProperInn, I help design and implement data structures and AI-backed software solutions for logistics and transportation companies. Outside client work, I build developer and CLI tooling in Rust such as fush."
  ],
  links: [
    { label: "github", href: "https://github.com/colherdesopa" },
    { label: "linkedin", href: "https://www.linkedin.com/in/franciscorcastro/" }
  ],
  experience: [
    {
      period: "Aug 2024 – Present",
      location: "Porto, Portugal",
      role: "Systems Analyst",
      org: "ProperInn",
      description:
        "Designing scalable PostgreSQL data structures, indexing and normalization strategies, and AI-focused software workflows for logistics and transportation clients."
    },
    {
      period: "Aug 2024 – Present",
      location: "Barcelona, Spain",
      role: "Analytics Consultant",
      org: "AFACIS",
      description: "Analytical consulting and data-driven decision support."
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
        "Rust (CLI & Windows tooling)",
        "GitHub & Cloud Computing",
        "Microsoft 365 & Excel"
      ]
    },
    {
      title: "Domain & Delivery",
      items: [
        "Transport & Logistics Systems",
        "Business Consulting",
        "Project & Priority Management",
        "Diplomacy & Academic Writing"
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
  certifications: [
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
  ]
};
