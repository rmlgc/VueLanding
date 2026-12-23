export default {
  nav: {
    aboutMe: "About Me",
    resume: "Experience",
    knowledge: "Tech Stack",
    portfolio: "Portfolio",
    contact: "Contact",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    switchLanguage: "Cambiar a español",
    currentLanguage: "EN",
    githubProfile: "Rommel's GitHub profile",
    linktreeProfile: "Rommel's Linktree profile",
    emailCtaAriaLabel: "Send Rommel an email",
    contentModeToggleAriaLabel: "Switch between summary and full view",
    contentModeSummary: "Summary view",
    contentModeFull: "Full view",
    accessibilityToggle: "Open accessibility panel"
  },
  skipLink: "Skip to main content",
  a11y: {
    panelTitle: "Accessibility",
    closePanel: "Close accessibility panel",
    fontSizeLabel: "Text size",
    fontSizeDecrease: "Decrease text size",
    fontSizeIncrease: "Increase text size",
    fontSizeReset: "Reset text size",
    fontSizeCurrent: "{percent}%",
    reducedMotionLabel: "Reduce motion",
    reducedMotionDesc: "Stops non-essential animations and transitions, including the welcome demo.",
    highContrastLabel: "High contrast",
    highContrastDesc: "Alternative theme with the highest possible contrast, only available here."
  },
  wip: {
    title: "Work In Progress",
    hint: "Click to interact",
    scrollHint: "Back to top"
  },
  aboutMe: {
    name: "Rommel:",
    role: "Senior Web Developer and Project Mentor",
    quote: "Kanban, Scrum, KISS... methodology is a tool, not a rule. It must always be flexible and adapt to the specific needs of the project.",
    author: "Rommel Garcia Coronado",
    experienceSummaryIntro: "Web Developer with {academicYears}+ years of combined experience: ",
    experienceSummaryHighlight: "{professionalYears}+ years in the professional industry",
    experienceSummaryOutro: " and {learningYears} years of academic training and personal projects.",
    viewFullResume: "View full resume",
    educationTitle: "🧑‍🎓 Professional Formation Grade as Web Application Developer 👨‍💻",
    fullstackTitle: "$: FullStack Web Developer",
    fullstackDesc: "Experienced with Apache servers, Linux environments, and CI/CD pipelines. Currently exploring serverless architectures and cloud deployments.",
    frontendTitle: "$ Frontend Web Developer",
    frontendDesc: "Specialized in crafting engaging, accessible, reactive, and high-performance client-side user interfaces.",
    backendTitle: "$ Backend Web Developer",
    backendDesc: "Developing server-side architecture, microservices, REST API integrations, and structured relational databases.",
    helpdeskTitle: "$: Helpdesk Operator & IT Support",
    helpdeskDesc: "Hardware maintenance, troubleshooting, and system upgrades across public sector administration. My biggest takeaway: users rarely read instructions. Putting into play the patience I am known for and developing a strong focus on real-world accessibility and usability: creating foolproof, friction-free interfaces so intuitive that anyone can navigate them effortlessly.",
    entrepreneurshipTitle: "$: Entrepreneurial Initiatives & In-House Projects",
    entrepreneurshipDesc: "Team-driven entrepreneurial phase developing in-house projects. While they did not reach the expected market traction, they provided invaluable growth in resilience, product vision alongside business logic, and the drive to master professional web engineering.",
    freeTimeTitle: "🧑‍🎨 In my free time:",
    videogames: "$ 👾 Play Videogames 🎲",
    contentCreator: "$ 🎥 Content Creator 🐒"
  },
  resume: {
    workTitle: "Work Experience",
    academicTitle: "Academic Education",
    present: "Present",
    technologiesUsed: "Technologies used: {techs}",
    jobs: {
      all4uLead: {
        job: "Tech Lead & FullStack Developer",
        description: "Technical leadership and architecture for the All4U monetization platform. Planning and executing the migration from a legacy system to a custom in-house solution, dev team coordination, cloud infrastructure, and anti-fraud/bot mitigation.",
        bullets: [
          "Led a team of up to 2 developers (task distribution, PR review, integrations) and server management.",
          "Migrated and refactored a third-party application (CodeCanyon) into custom Laravel modules. Also cleaned up close to 40% of duplicate files on S3 and decoupled integrations like FingerprintJS and Pusher to cut costs and improve performance.",
          "Maintained the third-party codebase via class extension, applying vendor updates without losing my own implementations —new payment gateways, listings and specific views the business logic required— or the fixes I caught before the vendor patched them in later releases.",
          "Designed a cascading content-moderation pipeline (NSFWjs → Rekognition → Hive Moderation, cutting costs and false positives) and an anti-fraud honeypot that detects AI bots/scrapers and credit-card-cycling users: serves them fake content, lowers their trust score, and flags them for manual review."
        ]
      },
      hoteligyCto: {
        job: "Tech Lead & FullStack Developer",
        description: "Technical leadership and architecture for the All4U monetization platform. Planning and executing the migration from a legacy system to a custom in-house solution, dev team coordination, cloud infrastructure, and anti-fraud/bot mitigation."
      },
      hoteligyDev: {
        job: "FullStack Web Developer",
        description: "Module development and decoupled integration of fleet tracking & mapping APIs (Here Maps, Traccar) for large-scale hotel ERP systems using PHP, jQuery, and Smarty.",
        bullets: [
          "Integrated Here Maps and Traccar into a GuestApp (mobile web and OpenKiosk hotel totems) for hotel fleet tracking, built initially for the Oceans by H10 hotels with a modular architecture later extended to other hotels and a new on-demand transfer module (an internal Uber-like service)."
        ]
      },
      gfticDev: {
        job: "FrontEnd & Web Developer",
        description: "Maintenance of Vue.js web apps and significant UI/UX improvements across hotel management platforms and ERPs built on CakePHP.",
        bullets: [
          "Optimized data analysis and visualization (bookings, billing and in-progress/available tickets) for a multi-business-model platform (from retail stores to hotels) built on CakePHP and Vue.js."
        ]
      },
      refineriaDev: {
        job: "FullStack Web Developer",
        description: "Web and CMS development using Laravel (AdminLTE), OctoberCMS, and WordPress. Responsive HTML newsletter authoring and autonomous backend problem-solving.",
        bullets: [
          "Delivered 20+ web apps/blogs, 30+ landing pages and 20+ newsletter layouts for clients across different sectors, coordinating with marketing and design teams.",
          "Highlight: interactive SVG map with nested navigation (country > province > branch location) and transition animations for Grupamar's delivery fleet site.",
          "Clients: Iberostar, Stil Hotels, Sentido Pula Suites Boutique Resort, Marina Port de Mallorca, Marina Palma Cuarentena, Varadero Ibiza."
        ]
      },
      boomeralingDev: {
        job: "FullStack Web Developer (Internship)",
        description: "Early professional experience building landing pages (HTML5/CSS3/JS) and customizing WordPress themes."
      }
    },
    academic: {
      alwaysLearning: {
        name: "Always learning, never unlearning 💪",
        description: "Architectural migrations, modernization and maintenance leveraging AI & agentic workflows. Continuous learning focused on bridging modern technologies with existing systems with flexibility."
      },
      daw: {
        name: "Higher Vocational Degree in Web Application Development (DAW)",
        description: "Specialization in MVC architecture and relational databases. Development and real-world deployment of a live tournament and event management platform."
      },
      smr: {
        name: "Vocational Degree in Microcomputer Systems and Networks (SMR)",
        description: "Core foundations in Linux/Windows servers and networking. The background behind my cloud infrastructure management (Hetzner, AWS, Cloudflare), payment gateways, and deployments."
      }
    },
    dates: {
      feb2024: "Feb. 2024",
      mar2023: "Mar. 2023",
      may2023: "May. 2023",
      jul2022: "Jul. 2022",
      jan2023: "Jan. 2023",
      jun2018: "Jun. 2018",
      nov2019: "Nov. 2019",
      oct2013: "Oct. 2013",
      nov2013: "Nov. 2013",
      sep2018: "Sep. 2018",
      jul2021: "Jul. 2021",
      sep2010: "Sep. 2010",
      jul2012: "Jul. 2012"
    }
  },
  knowledge: {
    title: "Tech Domains & Specialties",
    subtitle: "Technical Expertise & Impact Areas",
    searchPlaceholder: "$: Filter by technology, skill, or concept...",
    searchAriaLabel: "Search knowledge domains and technologies",
    clearFiltersAriaLabel: "Clear filters",
    quickTagsAriaLabel: "Quick technology filters",
    allFilter: "All",
    domainsCount: "{count} domain areas",
    domainsCountOne: "{count} domain area",
    filterByTech: "Filter by {tech}",
    emptyState: "$: No specialties found for the current filter.",
    resetFilters: "Reset filters",
    domains: {
      techLead: {
        role: "Tech Lead & Software Architecture",
        subtitle: "Technical Leadership & Migrations",
        badge: "Architecture & Leadership",
        description: "Designing and executing migration strategies from legacy codebases to custom in-house architectures. Coordinating engineering teams, aligning with stakeholders and product owners, and securing platforms against fraud, bots, and cyber threats.",
        competenciesTitle: "Core Competencies:",
        competencies: [
          "Software Architecture",
          "Dev Team Leadership",
          "Legacy Migration Strategies",
          "Anti-Fraud & Bot Mitigation",
          "Sprint Planning & Agile Methods",
          "Code Review & Best Practices"
        ],
        techsTitle: "Environments & Tooling:",
        techs: ["AWS", "Hetzner", "Node.js", "Docker", "Git", "CI/CD", "Scrum / Kanban"]
      },
      frontend: {
        role: "Frontend Engineering & Design Systems",
        subtitle: "Reactive Interfaces & Real-World A11y",
        badge: "Frontend & UI/UX",
        description: "Crafting accessible, reactive SPAs centered on friction-free usability. Deep expertise in Vue.js and React component architectures, handcrafted CSS, performance profiling, and resilient state management.",
        competenciesTitle: "Core Competencies:",
        competencies: [
          "Vue 3 (Composition API)",
          "React & SPA Ecosystem",
          "Web Accessibility (WCAG AAA)",
          "Handcrafted CSS3 / SCSS Layouts",
          "State Management (Pinia / Redux)",
          "Web Performance Optimization"
        ],
        techsTitle: "Technologies & Frameworks:",
        techs: ["Vue 3", "React", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3", "SCSS", "Pinia", "Vite"]
      },
      backend: {
        role: "Backend Engineering, APIs & Data Modeling",
        subtitle: "Server Logic & MVC Architecture",
        badge: "Backend & Data",
        description: "Developing robust services grounded in MVC architecture and decoupled REST API design. Relational SQL data modeling, complex business logic for event and monetization platforms, and payment gateway integrations.",
        competenciesTitle: "Core Competencies:",
        competencies: [
          "MVC Architecture",
          "Decoupled REST API Design",
          "Relational Data Modeling",
          "Payment Gateway Integration",
          "Monetization & Business Logic",
          "Unit Testing & Code Quality"
        ],
        techsTitle: "Technologies & Tooling:",
        techs: ["PHP", "Laravel", "CakePHP", "Node.js", "MySQL", "Express", "OctoberCMS", "Jest"]
      },
      devops: {
        role: "DevOps, Cloud Infrastructure & IT Support",
        subtitle: "Servers, Networking & Automation",
        badge: "Cloud & Systems",
        description: "Linux and Windows server administration, DNS management and edge security with Cloudflare, and cloud deployments (Hetzner, AWS). Low-level troubleshooting, legacy system modernization, and third-party API integration.",
        competenciesTitle: "Core Competencies:",
        competencies: [
          "Linux & Windows Server Admin",
          "Cloudflare (DNS, WAF & Security)",
          "Hetzner & AWS Infrastructure",
          "API Integration (HereMaps, Traccar)",
          "Hardware & IT Troubleshooting",
          "AI-Assisted Workflows & Agents"
        ],
        techsTitle: "Infrastructure & Tools:",
        techs: ["Linux / Bash", "Cloudflare", "Hetzner", "AWS", "HereMaps API", "Traccar API", "Apache / NGINX", "AI & Agents"]
      }
    }
  },
  portfolio: {
    title: "Portfolio",
    subtitle: "The highlights reel.",
    viewApp: "Amigaria - WebApp",
    viewLanding: "Amigaria - Landing",
    viewDemo: "Web Demo",
    viewRepo: "Code Repository",
    inProgress: "Work In Progress",
    amigariaTitle: "Amigaria WebApp",
    amigariaDesc: "Amigaria is an accessible web platform for social integration. Developed collaboratively during the EOI Frontend Course using Agile methodologies (Scrum/Kanban) and Git version control.",
    dummyPortfolioTitle: "Vue Dummyportfolio",
    dummyPortfolioDesc: "Simple Web App rendered in Vue 3 with Quasar components for responsive mobile and desktop design, connecting to REST APIs and dynamically listing data."
  },
  contact: {
    title: "Contact me",
    emailSubject: "Inquiry from your portfolio!",
    emailBody: "Hi Rommel,\n\nI would like to know more about...\n\nBest regards,\n"
  },
  footer: {
    rights: "Rommel Garcia Coronado"
  }
};
