export type Language = 'en' | 'da';

export const translations = {
  en: {
    // Hero Section
    location: "Odense, Denmark",
    name: "Vi The Ngo",
    title: "Full Stack Developer",
    designs: { original: "Original design", latest: "New design" },
    menu: { label: "Main menu", work: "Work", skills: "Skills", contact: "Contact" },
    bio: "I specialize in React, Next.js and TypeScript. I take ownership of the whole solution, from interface to integrations and operations, and I'm used to making complex systems simple for the people who use them.",
    viewMyWork: "View my work",
    getInTouch: "Get in touch",
    heroProject: {
      title: "Customer portal at Forsia Forsikring",
      context: "Taken over from an external agency, with me as the only in-house developer",
      before: "Developed by",
      beforeValue: "External agency",
      after: "Now",
      afterValue: "In-house",
      parts: ["Frontend", "API", "Data", "Operations"],
    },

    journey: {
      title: "The route so far",
      subtitle: "Where I started and where I am now",
      start: "Studies",
      startPlace: "University of Southern Denmark",
      now: "Now",
    },

    // Skills Section
    technicalSkills: "Technical skills",
    skillsSubtitle: "Languages, frameworks and tools I work with",
    skillCategories: {
      languages: "Languages",
      frontend: "Frontend",
      backendData: "Backend and data",
      mobile: "Mobile",
      devopsTools: "DevOps and tools",
      cloudServices: "Cloud and services",
      testing: "Testing",
    },

    // Experience Section
    experienceProjects: "Experience and projects",
    experienceSubtitle: "Work and education by year, then personal projects",
    workExperience: "Work experience",
    education: "Education",
    projectsTitle: "Projects",
    bachelorsThesis: "Bachelor's thesis",
    personalProject: "Personal project",
    mobileApp: "Mobile app",
    productionDeployed: "in production",
    serverless: "serverless",
    crossPlatform: "cross-platform",

    // Forsia
    selectedResult: "Selected result",
    forsia: {
      title: "Forsia Forsikring",
      position: "Full Stack Developer • April 2026 – present • Odense, Denmark",
      summary: "I have technical responsibility for a customer portal in the insurance industry. I took it over from an external agency and now develop it as the only in-house developer, following each task from idea and scoping to finished solution.",
      points: [
        "Build user-facing solutions in React, Next.js and TypeScript, from interface to API and data",
        "Connect modern web solutions with complex business systems and external APIs",
        "Learned a large existing codebase and now develop it further independently",
        "Find and fix production errors, and improve monitoring, stability and security",
        "Turn business needs into technical solutions together with product, UX, backend and legal"
      ],
      result: "Led the migration of a business-critical address integration to a new national service before the old one shut down."
    },

    // Sneakerzone
    sneakerzone: {
      title: "Sneakerzone ApS",
      position: "Developer • Odense, Denmark",
      points: [
        "Implemented responsive design improving mobile UX by 35%",
        "Optimized frontend with React & Tailwind CSS for 20% faster page loads",
        "Delivered 8+ reusable UI components across the e-commerce platform",
        "Achieved 100% brand consistency with 3-person design team"
      ]
    },

    // Education
    educationData: {
      title: "B.Eng. Software Technology",
      institution: "University of Southern Denmark • Graduated January 2025",
      competencies: [
        "Software Development",
        "System Analysis",
        "Web & Distributed Systems",
        "UI Testing",
        "Cybersecurity",
        "Mobile Dev",
        "DevOps"
      ]
    },

    // Universal Robots
    universalRobots: {
      title: "Universal Robots",
      position: "Intern & Student Worker • Odense, Denmark",
      points: [
        "Contributed to Polyscope X UI with focus on performance & accessibility",
        "Developed full-stack features using Angular, TypeScript & Docker",
        "Participated in CI/CD pipelines and automated testing",
        "Collaborated with UX designers to deliver user-centered solutions"
      ]
    },

    // Migration Tool
    migrationTool: {
      title: "Migration tool for Polyscope X",
      description: "Automated migration system for Universal Robots customers transitioning to the new Polyscope X platform.",
      metrics: {
        onboardingValue: "2 weeks → 3 days",
        onboarding: "Onboarding time",
        accuracy: "Conversion accuracy",
        configs: "Configurations analyzed",
        tickets: "Support tickets"
      },
      points: [
        "Facilitated stakeholder workshops with 10+ customer representatives",
        "Now deployed in production at Universal Robots"
      ]
    },

    // ResumeAI
    resumeAI: {
      title: "ResumeAI",
      description: "Compares a CV with a job description and gives feedback on how well it will pass an applicant tracking system (ATS).",
      points: [
        "Multi-LLM integration via Puter.js cloud platform",
        "PDF upload with automatic image conversion",
        "Detailed feedback on tone, skills, structure & content"
      ]
    },

    // Trackit
    trackit: {
      title: "Trackit",
      description: "Expense tracking app with receipt scanning and OCR for automated data extraction.",
      accuracy: "OCR accuracy"
    },

    // Languages Section
    languagesTitle: "Languages",
    languagesData: [
      { lang: "Danish", level: "Native" },
      { lang: "English", level: "Fluent" },
      { lang: "Vietnamese", level: "Fluent" }
    ],

    // Contact Section
    letsConnect: "Get in touch",
    contactSubtitle: "Questions and interesting projects are always welcome.",

    // Footer
    footerText: "Built with Next.js and Tailwind CSS"
  },
  da: {
    // Hero Section
    location: "Odense, Danmark",
    name: "Vi The Ngo",
    title: "Full Stack Developer",
    designs: { original: "Originalt design", latest: "Nyt design" },
    menu: { label: "Hovedmenu", work: "Erfaring", skills: "Færdigheder", contact: "Kontakt" },
    bio: "Jeg har speciale i React, Next.js og TypeScript. Jeg tager ejerskab over hele løsningen, fra brugerflade til integrationer og drift, og er vant til at gøre komplekse systemer enkle for brugerne.",
    viewMyWork: "Se mit arbejde",
    getInTouch: "Kontakt mig",
    heroProject: {
      title: "Kundeportal hos Forsia Forsikring",
      context: "Overtaget fra et eksternt bureau, med mig som eneste interne udvikler",
      before: "Udviklet af",
      beforeValue: "Eksternt bureau",
      after: "Nu",
      afterValue: "In-house",
      parts: ["Frontend", "API", "Data", "Drift"],
    },

    journey: {
      title: "Ruten indtil nu",
      subtitle: "Hvor jeg startede, og hvor jeg er nu",
      start: "Studie",
      startPlace: "Syddansk Universitet",
      now: "Nu",
    },

    // Skills Section
    technicalSkills: "Tekniske færdigheder",
    skillsSubtitle: "Sprog, frameworks og værktøjer jeg arbejder med",
    skillCategories: {
      languages: "Programmeringssprog",
      frontend: "Frontend",
      backendData: "Backend og data",
      mobile: "Mobil",
      devopsTools: "DevOps og værktøjer",
      cloudServices: "Cloud og tjenester",
      testing: "Testing",
    },

    // Experience Section
    experienceProjects: "Erfaring og projekter",
    experienceSubtitle: "Arbejde og uddannelse efter år, derefter personlige projekter",
    workExperience: "Erhvervserfaring",
    education: "Uddannelse",
    projectsTitle: "Projekter",
    bachelorsThesis: "Bachelorprojekt",
    personalProject: "Personligt projekt",
    mobileApp: "Mobilapp",
    productionDeployed: "i produktion",
    serverless: "serverless",
    crossPlatform: "cross-platform",

    // Forsia
    selectedResult: "Udvalgt resultat",
    forsia: {
      title: "Forsia Forsikring",
      position: "Full Stack Developer • April 2026 – nu • Odense, Danmark",
      summary: "Jeg har det tekniske ansvar for en kundeportal i forsikringsbranchen, som jeg har overtaget fra et eksternt bureau og nu udvikler som eneste interne udvikler. Jeg arbejder i hele stacken og følger opgaverne fra idé og afklaring til færdig løsning.",
      points: [
        "Bygger brugervendte løsninger i React, Next.js og TypeScript, fra brugerflade til API og data",
        "Forbinder moderne webløsninger med komplekse forretningssystemer og eksterne API'er",
        "Har sat mig ind i en stor eksisterende kodebase og videreudvikler den selvstændigt",
        "Finder og retter fejl i produktion og forbedrer overvågning, stabilitet og sikkerhed",
        "Omsætter forretningens behov til tekniske løsninger sammen med produkt, UX, backend og jura"
      ],
      result: "Stod for migreringen af en forretningskritisk adresseintegration til en ny national tjeneste, inden den gamle lukkede."
    },

    // Sneakerzone
    sneakerzone: {
      title: "Sneakerzone ApS",
      position: "Udvikler • Odense, Danmark",
      points: [
        "Implementerede responsivt design der forbedrede mobil UX med 35%",
        "Optimerede frontend med React & Tailwind CSS for 20% hurtigere sideindlæsninger",
        "Leverede 8+ genanvendelige UI-komponenter på tværs af e-handelsplatformen",
        "Opnåede 100% brandkonsistens med 3-personers designteam"
      ]
    },

    // Education
    educationData: {
      title: "B.Eng. Softwareteknologi",
      institution: "Syddansk Universitet • Færdiggjort januar 2025",
      competencies: [
        "Softwareudvikling",
        "Systemanalyse",
        "Web & Distribuerede Systemer",
        "UI Testing",
        "Cybersikkerhed",
        "Mobil Udvikling",
        "DevOps"
      ]
    },

    // Universal Robots
    universalRobots: {
      title: "Universal Robots",
      position: "Praktikant & Studentermedarbejder • Odense, Danmark",
      points: [
        "Bidrog til Polyscope X UI med fokus på performance & tilgængelighed",
        "Udviklede full-stack features ved brug af Angular, TypeScript & Docker",
        "Deltog i CI/CD pipelines og automatiseret testing",
        "Samarbejdede med UX-designere om at levere brugercentrerede løsninger"
      ]
    },

    // Migration Tool
    migrationTool: {
      title: "Migreringsværktøj til Polyscope X",
      description: "Automatiseret migreringssystem for Universal Robots kunder der overgår til den nye Polyscope X platform.",
      metrics: {
        onboardingValue: "2 uger → 3 dage",
        onboarding: "Onboardingtid",
        accuracy: "Konverterings\u00adnøjagtighed",
        configs: "Konfigurationer analyseret",
        tickets: "Support tickets"
      },
      points: [
        "Faciliterede interessentworkshops med 10+ kunderepræsentanter",
        "Nu deployeret i produktion hos Universal Robots"
      ]
    },

    // ResumeAI
    resumeAI: {
      title: "ResumeAI",
      description: "Sammenligner et CV med et jobopslag og giver feedback på, hvor godt det klarer sig i et rekrutteringssystem (ATS).",
      points: [
        "Multi-LLM integration via Puter.js cloud platform",
        "PDF-upload med automatisk billedkonvertering",
        "Detaljeret feedback om tone, færdigheder, struktur & indhold"
      ]
    },

    // Trackit
    trackit: {
      title: "Trackit",
      description: "Udgiftssporingsapp med kvitteringsscanning og OCR til automatiseret dataekstraktion.",
      accuracy: "OCR nøjagtighed"
    },

    // Languages Section
    languagesTitle: "Sprog",
    languagesData: [
      { lang: "Dansk", level: "Modersmål" },
      { lang: "Engelsk", level: "Flydende" },
      { lang: "Vietnamesisk", level: "Flydende" }
    ],

    // Contact Section
    letsConnect: "Kontakt mig",
    contactSubtitle: "Spørgsmål og spændende projekter er altid velkomne.",

    // Footer
    footerText: "Bygget med Next.js og Tailwind CSS"
  }
};

export type Translations = typeof translations.en;
