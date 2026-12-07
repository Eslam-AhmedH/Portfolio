export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  context: string;
  period: string;
  badge: string;
  accent: 'blue' | 'violet' | 'cyan' | 'emerald';
  summary: string;
  highlights: string[];
  stack: string[];
  category: 'Backend & Full-Stack' | 'Distributed Systems';
  repoKeywords: string[];
  fallbackRepoUrl: string;
  architectureNodes: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TrainingItem {
  title: string;
  organization: string;
  acronym: string;
  period: string;
  description: string;
  appliedIn: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Eslam Ahmed Hamed',
  shortName: 'Eslam Ahmed',
  initials: 'EA',
  role: 'Software Engineer',
  headline: 'Backend & Full-Stack Software Engineer',
  subHeadline:
    'Specializing in ASP.NET Core (C#), Java/Spring Boot, Clean Architecture, and Distributed Systems.',
  location: 'Giza, Egypt',
  phone: '+20 112 423 6043',
  phoneHref: 'tel:+201124236043',
  email: 'islam.hamed.dev@gmail.com',
  emailHref: 'mailto:islam.hamed.dev@gmail.com',
  githubUsername: 'Eslam-AhmedH',
  githubUrl: 'https://github.com/Eslam-AhmedH',
  linkedinUrl: 'https://www.linkedin.com/in/eslam-ahmedh',
  availability: 'Open to Backend & Full-Stack Internships / Engineering Roles',
  summary:
    'Backend-focused Software Engineering student at Helwan University (expected 2027) specializing in ASP.NET Core (C#) and Java/Spring Boot. Built and shipped 4 full-stack and distributed systems including a real-time book-sharing platform, a Dockerized marketplace, and an Apache Spark search engine. Focused on designing scalable, maintainable, production-grade systems.',
  stats: [
    { value: '4+', label: 'Shipped Systems', detail: 'Full-Stack & Distributed' },
    { value: '2', label: 'Core Ecosystems', detail: '.NET Core & Spring Boot' },
    { value: '5', label: 'Database Engines', detail: 'SQL, NoSQL & Graph' },
    { value: '2027', label: 'B.Sc. Software Eng.', detail: 'Helwan University FCAI' },
  ],
  engineeringPillars: [
    {
      title: 'Clean & Modular Architecture',
      description:
        'Strict separation of domain, application, and infrastructure layers using Clean Architecture, Modular Monoliths, SOLID principles, and Design Patterns.',
    },
    {
      title: 'Real-Time & Distributed Systems',
      description:
        'Engineering live WebSocket communication with SignalR and distributed document indexing with Apache Spark, TF-IDF ranking, and cosine similarity.',
    },
    {
      title: 'Production-Ready Delivery',
      description:
        'Containerized deployments with Docker Compose, Swagger/OpenAPI contracts, and AOP-based cross-cutting logging & audit trails with zero business coupling.',
    },
  ],
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'bookcircle',
    title: 'BookCircle',
    subtitle: 'Real-Time Community Book-Sharing Platform',
    context: 'Full-Stack Project • DEPI Capstone',
    period: 'May 2026',
    badge: 'Clean Architecture • SignalR',
    accent: 'blue',
    summary:
      'A full-stack community book-sharing platform engineered with ASP.NET Core Clean Architecture, real-time SignalR messaging, Swagger-documented REST APIs, and a responsive React frontend.',
    highlights: [
      'Architected using ASP.NET Core Clean Architecture and Entity Framework Core, cleanly separating domain, application, and infrastructure layers for long-term maintainability.',
      'Engineered real-time messaging and instant exchange notifications via SignalR WebSockets for seamless communication between book owners and borrowers.',
      'Designed RESTful APIs documented with Swagger/OpenAPI and integrated a responsive React frontend for book discovery, lending requests, and user profiles.',
    ],
    stack: [
      'ASP.NET Core',
      'C#',
      'Entity Framework Core',
      'SignalR',
      'SQL Server',
      'React',
      'Swagger',
      'REST APIs',
    ],
    category: 'Backend & Full-Stack',
    repoKeywords: ['bookcircle', 'book-circle', 'book_circle', 'book'],
    fallbackRepoUrl: 'https://github.com/Eslam-AhmedH?tab=repositories',
    architectureNodes: ['React UI', 'REST + SignalR', 'ASP.NET Core (Clean Arch)', 'SQL Server'],
  },
  {
    id: 'yarncraft',
    title: 'Yarncraft',
    subtitle: 'Dockerized Handmade Marketplace',
    context: 'Helwan University • Team of 4 (Backend Lead)',
    period: '2024 – 2025',
    badge: 'Modular Monolith • Setup < 5 min',
    accent: 'violet',
    summary:
      'Led backend architecture of a modular monolith marketplace covering vendor onboarding, product customization, cart & order workflows, real-time inventory, and AOP observability.',
    highlights: [
      'Led backend architecture of a full-stack modular monolith marketplace (Spring Boot + React) covering vendor onboarding, product customization, cart & order management, and real-time inventory.',
      'Integrated AOP-based logging and audit trail across all service layers, improving observability with zero coupling to core business logic.',
      'Containerized the entire stack with Docker Compose, reducing environment setup time from hours to under 5 minutes.',
    ],
    stack: [
      'Spring Boot',
      'Java',
      'MySQL',
      'REST APIs',
      'React',
      'Docker',
      'Bootstrap',
    ],
    category: 'Backend & Full-Stack',
    repoKeywords: ['yarncraft', 'yarn-craft', 'yarn', 'marketplace'],
    fallbackRepoUrl: 'https://github.com/Eslam-AhmedH?tab=repositories',
    architectureNodes: ['React Client', 'Spring Boot + AOP', 'MySQL', 'Docker Compose'],
  },
  {
    id: 'distributed-search-engine',
    title: 'Distributed Search Engine',
    subtitle: 'Apache Spark Positional Index & Ranking Engine',
    context: 'Helwan University • Team of 3',
    period: '2024',
    badge: 'Apache Spark • TF-IDF & Cosine',
    accent: 'cyan',
    summary:
      'A distributed positional-index search engine built on Apache Spark supporting Boolean and phrase queries with real-time TF-IDF and cosine similarity relevance ranking.',
    highlights: [
      'Built a positional index search engine on Apache Spark capable of executing Boolean and exact phrase queries across large document corpora.',
      'Applied TF-IDF weighting and cosine similarity scoring to deliver relevance-ordered search results in real time.',
      'Exposed search and indexing workflows through a Spring Boot backend with a clean Bootstrap interface.',
    ],
    stack: ['Apache Spark', 'Spring Boot', 'Java', 'TF-IDF', 'Cosine Similarity', 'Bootstrap'],
    category: 'Distributed Systems',
    repoKeywords: ['search', 'spark', 'distributed', 'ir'],
    fallbackRepoUrl: 'https://github.com/Eslam-AhmedH?tab=repositories',
    architectureNodes: ['Document Corpus', 'Apache Spark Indexer', 'TF-IDF + Cosine', 'Spring Boot API'],
  },
  {
    id: 'invoice-ninja-clone',
    title: 'Invoice Ninja Clone',
    subtitle: 'Full-Featured Business Invoicing Platform',
    context: 'Personal Project • NTI Applied Project',
    period: '2024',
    badge: 'Laravel MVC • Billing Suite',
    accent: 'emerald',
    summary:
      'A full-featured invoicing web application built in Laravel featuring client and vendor management, project tracking, expense logging, payment workflows, and responsive UI.',
    highlights: [
      'Developed an end-to-end invoicing platform in Laravel following clean MVC architecture and relational schema design in MySQL.',
      'Implemented client & vendor management, project tracking, expense recording, and payment status workflows.',
      'Crafted a clean, responsive dashboard UI with Bootstrap for fast everyday financial operations.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'MVC', 'Bootstrap'],
    category: 'Backend & Full-Stack',
    repoKeywords: ['invoice', 'ninja'],
    fallbackRepoUrl: 'https://github.com/Eslam-AhmedH?tab=repositories',
    architectureNodes: ['Blade + Bootstrap', 'Laravel MVC', 'Eloquent ORM', 'MySQL'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & query languages',
    items: ['C#', 'Java', 'PHP', 'C++', 'JavaScript', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    subtitle: 'Frameworks, APIs & architectural patterns',
    items: [
      'ASP.NET Core',
      'Entity Framework Core',
      'Spring Boot',
      'Laravel',
      'SignalR',
      'RESTful APIs',
      'Modular Monolith',
      'AOP',
      'MVC',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, document & graph stores',
    items: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Neo4j'],
  },
  {
    id: 'distributed',
    title: 'Distributed Systems',
    subtitle: 'Large-scale indexing & information retrieval',
    items: ['Apache Spark', 'TF-IDF Ranking', 'Cosine Similarity', 'Positional Indexing'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern responsive web interfaces',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'devops',
    title: 'DevOps & Tooling',
    subtitle: 'Containers, API docs & IDEs',
    items: [
      'Docker',
      'Docker Compose',
      'Git',
      'GitHub',
      'Swagger / OpenAPI',
      'Postman',
      'Visual Studio',
      'JetBrains Rider',
      'IntelliJ IDEA',
    ],
  },
  {
    id: 'concepts',
    title: 'Software Engineering Concepts',
    subtitle: 'Foundations of maintainable systems',
    items: [
      'Clean Architecture',
      'OOP',
      'Design Patterns',
      'SOLID Principles',
      'Data Structures & Algorithms',
      'ACID',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Sc. in Software Engineering',
  institution: 'Helwan University — Faculty of Computers & Artificial Intelligence (FCAI)',
  location: 'Cairo, Egypt',
  period: 'Sep 2023 – Jun 2027',
  highlights: [
    'Focused on Software Engineering, Distributed Systems, Databases, and Enterprise Backend Development.',
    'Led backend engineering in university team projects (Yarncraft Marketplace, Distributed Search Engine).',
  ],
} as const;

export const TRAINING: TrainingItem[] = [
  {
    title: 'Full-Stack .NET Track',
    organization: 'Digital Egypt Pioneers Initiative',
    acronym: 'DEPI',
    period: 'Dec 2025 – Jun 2026',
    description:
      'Government-sponsored program covering ASP.NET Core, C#, Entity Framework Core, SQL Server, and enterprise web development practices.',
    appliedIn: 'Applied directly in BookCircle',
    tags: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'Clean Architecture'],
  },
  {
    title: 'Full-Stack PHP Training',
    organization: 'National Telecommunication Institute',
    acronym: 'NTI',
    period: 'Summer 2025',
    description:
      'Intensive hands-on training in Laravel, PHP, MySQL, and MVC architecture for production web applications.',
    appliedIn: 'Applied directly in Invoice Ninja Clone',
    tags: ['Laravel', 'PHP', 'MySQL', 'MVC'],
  },
];
