export default {
  nav: {
    aboutMe: "Sobre mí",
    resume: "Trayectoria",
    knowledge: "Conocimientos",
    portfolio: "Portafolio",
    contact: "Contacto",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    switchLanguage: "Cambiar a inglés",
    currentLanguage: "ES",
    githubProfile: "Perfil de GitHub de Rommel",
    linktreeProfile: "Enlaces y redes en Linktree de Rommel",
    emailCtaAriaLabel: "Enviar un correo a Rommel",
    contentModeToggleAriaLabel: "Cambiar entre vista resumen y vista completa",
    contentModeSummary: "Vista resumen",
    contentModeFull: "Vista completa",
    accessibilityToggle: "Abrir panel de accesibilidad"
  },
  skipLink: "Saltar al contenido principal",
  a11y: {
    panelTitle: "Accesibilidad",
    closePanel: "Cerrar panel de accesibilidad",
    fontSizeLabel: "Tamaño de letra",
    fontSizeDecrease: "Reducir tamaño de letra",
    fontSizeIncrease: "Aumentar tamaño de letra",
    fontSizeReset: "Restablecer tamaño de letra",
    fontSizeCurrent: "{percent}%",
    reducedMotionLabel: "Reducir movimiento",
    reducedMotionDesc: "Detiene animaciones y transiciones no esenciales, incluida la demo de bienvenida.",
    highContrastLabel: "Alto contraste",
    highContrastDesc: "Tema alternativo con el mayor contraste posible, sólo disponible aquí."
  },
  wip: {
    title: "En Progreso",
    hint: "Haz clic para interactuar",
    scrollHint: "Volver arriba"
  },
  aboutMe: {
    name: "Rommel:",
    role: "Senior Web Developer and Project Mentor",
    quote: "Kanban, Scrum, KISS... la metodología es una herramienta, no una regla. Siempre debe ser flexible y adaptarse a las necesidades específicas del proyecto.",
    author: "Rommel García Coronado",
    experienceSummaryIntro: "Desarrollador Web con más de {academicYears} años de experiencia combinada: ",
    experienceSummaryHighlight: "{professionalYears}+ años en el sector profesional",
    experienceSummaryOutro: " y {learningYears} años de aprendizaje académico y proyectos personales.",
    viewFullResume: "Ver experiencia completa",
    educationTitle: "🧑‍🎓 Formación Profesional como Desarrollador de Aplicaciones Web 👨‍💻",
    fullstackTitle: "$: Desarrollador FullStack",
    fullstackDesc: "Experiencia en servidores Apache, Linux y despliegues. Actualmente enfocado en arquitecturas serverless y aplicaciones modernas en la nube.",
    frontendTitle: "$ Frontend Web Developer",
    frontendDesc: "Especializado en la creación de interfaces de usuario interactivas, accesibles, reactivas y de alto rendimiento.",
    backendTitle: "$ Backend Web Developer",
    backendDesc: "Desarrollo de lógica de servidor, microservicios, integración de APIs REST y bases de datos estructuradas.",
    helpdeskTitle: "$: Operador Helpdesk & Soporte TI",
    helpdeskDesc: "Mantenimiento, diagnóstico y actualización de equipos e infraestructuras en administraciones públicas. Mi mayor aprendizaje: entender que los usuarios raramente leen instrucciones. Poner en juego la paciencia que siempre me han destacado y desarrollando una fijación por la accesibilidad y usabilidad real: crear interfaces tan intuitivas, tolerantes a errores y claras que cualquier persona pueda usarlas sin fricción.",
    entrepreneurshipTitle: "$: Iniciativa de Emprendimiento & Proyectos Propios",
    entrepreneurshipDesc: "Etapa de emprendimiento en equipo desarrollando proyectos propios. Aunque no alcanzaron la tracción esperada, me aportaron un aprendizaje invaluable en resiliencia, visión de producto junto a su lógica de negocio y la convicción de profundizar al máximo en la ingeniería web profesional.",
    freeTimeTitle: "🧑‍🎨 En mi tiempo libre:",
    videogames: "$ 👾 Jugar Videojuegos 🎲",
    contentCreator: "$ 🎥 Creador de contenido 🐒"
  },
  resume: {
    workTitle: "Experiencia Laboral",
    academicTitle: "Formación Académica",
    present: "Actualidad",
    technologiesUsed: "Tecnologías utilizadas: {techs}",
    jobs: {
      all4uLead: {
        job: "Tech Lead & FullStack Developer",
        description: "Liderazgo técnico y arquitectura en la plataforma de monetización All4U. Planificación y ejecución de la migración desde un sistema legacy a una solución propia a medida, gestión del equipo de desarrollo, infraestructura y mitigación de fraude, bots y ciberataques.",
        bullets: [
          "Lideré equipo de hasta 2 desarrolladores (reparto de tareas, revisión de PRs, integraciones) y gestión de servidores.",
          "Migré y refactoricé una aplicación externa (CodeCanyon) en módulos propios de Laravel. Además, limpié cerca de un 40% de archivos duplicados en S3 y desacoplé integraciones como FingerprintJS y Pusher para optimizar costes y rendimiento.",
          "Mantuve el código de terceros bajo extensión de clases, aplicando las actualizaciones del proveedor sin perder mis propias implementaciones —nuevas pasarelas de pago, listados y vistas específicas que requería la lógica de negocio— ni las correcciones detectadas antes de que el proveedor las solucionara en versiones posteriores.",
          "Diseñé moderación de contenido en cascada (NSFWjs → Rekognition → Hive Moderation, reduciendo costes y falsos positivos) y un honeypot anti-fraude que detecta bots/scrapers de IA y tarjetas en rotación: sirve contenido falso, baja su score de confianza y los marca para revisión manual."
        ]
      },
      hoteligyCto: {
        job: "Tech Lead & FullStack Developer",
        description: "Liderazgo técnico y arquitectura en la plataforma de monetización All4U. Planificación y ejecución de la migración desde un sistema legacy a una solución propia a medida, gestión del equipo de desarrollo, infraestructura y mitigación de fraude, bots y ciberataques."
      },
      hoteligyDev: {
        job: "FullStack Web Developer",
        description: "Desarrollo de módulo e integración desacoplada de APIs de geolocalización y rastreo de flotas (Here Maps, Traccar) para ERP hotelero de gran escala en PHP, jQuery y Smarty.",
        bullets: [
          "Integré Here Maps y Traccar en una GuestApp (web móvil y tótems OpenKiosk) para seguimiento de flotas hoteleras, desarrollada inicialmente para Oceans by H10 con arquitectura modular que luego se extendió a otros hoteles y a un módulo de traslado bajo demanda (tipo Uber interno)."
        ]
      },
      gfticDev: {
        job: "FrontEnd & Web Developer",
        description: "Mantenimiento de la aplicación web en Vue.js y optimización de UI/UX en plataformas y ERPs para el sector hotelero basadas en CakePHP.",
        bullets: [
          "Optimicé el análisis y visualización de datos (reservas, facturación y tickets en curso/disponibles) de una plataforma multi-modelo de negocio (de tiendas a hoteles) sobre CakePHP y Vue.js."
        ]
      },
      refineriaDev: {
        job: "FullStack Web Developer",
        description: "Desarrollo de plataformas web y CMS con Laravel (AdminLTE), OctoberCMS y WordPress. Maquetación de newsletters responsive y resolución autónoma de incidencias en backend.",
        bullets: [
          "Entregué +20 webapps/blogs, +30 landing pages y +20 maquetaciones de newsletter para clientes diversos, coordinando con marketing y diseño.",
          "Destacado: mapa interactivo SVG con navegación anidada (país > provincia > sucursal) y animaciones de transición para la flota de reparto de Grupamar.",
          "Clientes: Iberostar, Stil Hotels, Sentido Pula Suites Boutique Resort, Marina Port de Mallorca, Marina Palma Cuarentena, Varadero Ibiza."
        ]
      },
      boomeralingDev: {
        job: "FullStack Web Developer (Prácticas)",
        description: "Primeros pasos profesionales en maquetación de landing pages (HTML5/CSS3/JS) y personalización de plantillas en WordPress."
      }
    },
    academic: {
      alwaysLearning: {
        name: "Siempre aprendiendo, nunca desaprendiendo 💪",
        description: "Migración, modernización y mantenimiento de arquitecturas asistidas por IA y agentes. Aprendizaje continuo enfocado en adaptar nuevas tecnologías con lo existente, aplicando siempre el enfoque más flexible y efectivo."
      },
      daw: {
        name: "FP Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
        description: "Especialización en arquitectura MVC y bases de datos relacionales. Desarrollo y testeo en entornos reales de una plataforma para gestión de torneos y eventos en vivo."
      },
      smr: {
        name: "FP Grado Medio en Sistemas Microinformáticos y Redes (SMR)",
        description: "Fundamentos en servidores Linux/Windows y redes. Bases que hoy me permiten administrar infraestructura cloud (Hetzner, AWS, Cloudflare), pasarelas de pago, despliegues y migraciones."
      }
    },
    dates: {
      feb2024: "Feb. 2024",
      mar2023: "Mar. 2023",
      may2023: "May. 2023",
      jul2022: "Jul. 2022",
      jan2023: "Ene. 2023",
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
    title: "Dominio Tecnológico",
    subtitle: "Conocimientos Técnicos & Especialidades",
    searchPlaceholder: "$: Filtrar por tecnología, habilidad o concepto...",
    searchAriaLabel: "Buscar en áreas de conocimiento y tecnologías",
    clearFiltersAriaLabel: "Limpiar filtros",
    quickTagsAriaLabel: "Filtros rápidos de tecnologías",
    allFilter: "Todos",
    domainsCount: "{count} áreas de dominio",
    domainsCountOne: "{count} área de dominio",
    filterByTech: "Filtrar por {tech}",
    emptyState: "$: No se encontraron especialidades para el filtro actual.",
    resetFilters: "Restablecer filtros",
    domains: {
      techLead: {
        role: "Tech Lead & Arquitectura de Software",
        subtitle: "Liderazgo Técnico & Migraciones",
        badge: "Arquitectura & Gestión",
        description: "Diseño y ejecución de planes de migración desde código legacy hacia arquitecturas a medida. Coordinación de equipos de desarrollo, comunicación fluida con stakeholders y propietarios de producto, y despliegue de soluciones seguras con mitigación de fraude, bots y ciberataques.",
        competenciesTitle: "Competencias Clave:",
        competencies: [
          "Arquitectura de Software",
          "Liderazgo de Equipos Dev",
          "Planes de Migración Legacy",
          "Mitigación Anti-Fraude & Bots",
          "Sprint Planning & Metodologías Ágiles",
          "Code Review & Buenas Prácticas"
        ],
        techsTitle: "Tecnologías & Entornos:",
        techs: ["AWS", "Hetzner", "Node.js", "Docker", "Git", "CI/CD", "Scrum / Kanban"]
      },
      frontend: {
        role: "Desarrollo Frontend & Sistemas de Diseño",
        subtitle: "Interfaces Reactivas & Accesibilidad Real",
        badge: "Frontend & UI/UX",
        description: "Creación de aplicaciones web SPA reactivas, accesibles y enfocadas en usabilidad real a prueba de fricción. Dominio profundo de sistemas de componentes en Vue.js y React, maquetación CSS artesanal, optimización de rendimiento y arquitecturas de estado fluidas.",
        competenciesTitle: "Competencias Clave:",
        competencies: [
          "Vue 3 (Composition API)",
          "React & Ecosistema SPA",
          "Accesibilidad Web (WCAG AAA)",
          "Maquetación CSS3 / SCSS Artesanal",
          "Gestión de Estado (Pinia / Redux)",
          "Optimización de Rendimiento Web"
        ],
        techsTitle: "Tecnologías & Herramientas:",
        techs: ["Vue 3", "React", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3", "SCSS", "Pinia", "Vite"]
      },
      backend: {
        role: "Ingeniería Backend, APIs & Modelado de Datos",
        subtitle: "Lógica de Servidor & Arquitectura MVC",
        badge: "Backend & Datos",
        description: "Desarrollo de servicios robustos basados en arquitectura MVC y diseño de APIs REST desacopladas. Modelado de bases de datos relacionales SQL, lógica de negocio compleja para plataformas de eventos y monetización, e integración de pasarelas de pago.",
        competenciesTitle: "Competencias Clave:",
        competencies: [
          "Arquitectura MVC",
          "Diseño de APIs REST Desacopladas",
          "Modelado Relacional de Datos",
          "Integración de Pasarelas de Pago",
          "Lógica de Monetización & Negocio",
          "Testing Unitario & Calidad"
        ],
        techsTitle: "Tecnologías & Frameworks:",
        techs: ["PHP", "Laravel", "CakePHP", "Node.js", "MySQL", "Express", "OctoberCMS", "Jest"]
      },
      devops: {
        role: "DevOps, Infraestructura & Soporte Técnico",
        subtitle: "Servidores, Redes & Automatización",
        badge: "Cloud & Sistemas",
        description: "Administración de servidores Linux y Windows, configuración de DNS y seguridad perimetral con Cloudflare, y despliegues en la nube (Hetzner, AWS). Resolución autónoma de problemas de bajo nivel y modernización e integración de APIs de terceros.",
        competenciesTitle: "Competencias Clave:",
        competencies: [
          "Administración Linux & Windows Server",
          "Cloudflare (DNS, WAF & Seguridad)",
          "Infraestructura Hetzner & AWS",
          "Integración de APIs (HereMaps, Traccar)",
          "Diagnóstico & Soporte Técnico",
          "Flujos Asistidos por IA & Agentes"
        ],
        techsTitle: "Infraestructura & Herramientas:",
        techs: ["Linux / Bash", "Cloudflare", "Hetzner", "AWS", "HereMaps API", "Traccar API", "Apache / NGINX", "IA & Agentes"]
      }
    }
  },
  portfolio: {
    title: "Portafolio",
    subtitle: "The highlights reel.",
    viewApp: "Amigaria - WebApp",
    viewLanding: "Amigaria - Landing",
    viewDemo: "Web Demo",
    viewRepo: "Repositorio",
    inProgress: "Work In Progress",
    amigariaTitle: "Amigaria WebApp",
    amigariaDesc: "Amigaria es una plataforma web accesible para la integración social. Desarrollada en equipo durante el curso de frontend en EOI, aplicando metodologías Agile (Scrum/Kanban) y control de versiones con Git.",
    dummyPortfolioTitle: "Vue Dummyportfolio",
    dummyPortfolioDesc: "Aplicación Web sencilla desarrollada en Vue 3 con componentes Quasar para diseño responsive móvil y escritorio, conectando a REST APIs y listando datos dinámicamente."
  },
  contact: {
    title: "Contact me",
    emailSubject: "Consulta desde tu portfolio!",
    emailBody: "Buenas Rommel,\n\nMe gustaría saber más sobre...\n\nSaludos,\n"
  },
  footer: {
    rights: "Rommel García Coronado"
  }
};
