export interface ProjectItem {
  id: string;
  name: string;
  shortTitle: string;
  tagline: string;
  category: 'Full-Stack' | 'Real-Time' | 'AI / ML' | 'E-Commerce' | 'Systems';
  year: string;
  stack: string[];
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  stampCode: string;
  stampAccent: string;
  progressRatio: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-Time' | 'Internship' | 'Leadership';
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  notes?: string;
}

export interface StampItem {
  id: string;
  code: string;
  label: string;
  sublabel: string;
  category: string;
  detail: string;
  highlighted?: boolean;
  rotation: number;
}

export const IDENTITY = {
  name: 'Yuvraj Singh',
  shortName: 'Yuvraj',
  role: 'Full Stack Engineer',
  location: 'Noida, Uttar Pradesh, India',
  email: 'thinkyuvraj@gmail.com',
  phone: '+91-9639677118',
  linkedin: 'https://www.linkedin.com/in/thinkyuvraj/',
  github: 'https://github.com/ThinkYuvraj',
  availability: 'Immediate Joiner · Full-Time & Select Freelance',
  summary:
    'Full Stack Engineer building production web platforms, real-time collaboration tools, and AI-powered search systems with React, TypeScript, Node.js, and PostgreSQL.',
  totalRepos: 35,
  coreSkillsCount: 16,
  liveDeploymentsCount: 6,
  cgpa: '7.33',
};

export const PROFILE_STAMPS: StampItem[] = [
  {
    id: 'react',
    code: 'REACT',
    label: 'REACT / NEXT',
    sublabel: 'PRIMARY UI',
    category: 'Frontend',
    detail: 'Production SPAs, SSR apps, TanStack Query caching, and accessible component systems.',
    rotation: -6,
  },
  {
    id: 'ts',
    code: 'TS',
    label: 'TYPESCRIPT',
    sublabel: 'STRICT MODE',
    category: 'Language',
    detail: 'End-to-end type safety across React clients, Express APIs, and 50+ level browser games.',
    rotation: 4,
  },
  {
    id: 'node',
    code: 'NODE',
    label: 'NODE / EXPRESS',
    sublabel: 'REST & AUTH',
    category: 'Backend',
    detail: 'REST APIs, JWT/RBAC layers, secure file pipelines, and BFF architectures.',
    rotation: -3,
  },
  {
    id: 'pg',
    code: 'PSQL',
    label: 'POSTGRESQL',
    sublabel: 'PRISMA / SQL',
    category: 'Database',
    detail: 'Relational modeling, full-text + trigram fuzzy search, and Supabase deployments.',
    rotation: 7,
  },
  {
    id: 'mongo',
    code: 'MDB',
    label: 'MONGODB',
    sublabel: 'DEV PATH',
    category: 'Database',
    detail: 'MongoDB Developer Path certified (Jul 2025). Document schemas for real-time apps.',
    rotation: -5,
  },
  {
    id: 'redis',
    code: 'RDS',
    label: 'REDIS',
    sublabel: 'CACHE LAYER',
    category: 'Performance',
    detail: 'Query result caching and fast fuzzy lead-search acceleration.',
    rotation: 3,
  },
  {
    id: 'socket',
    code: 'WS',
    label: 'SOCKET.IO',
    sublabel: 'REAL-TIME',
    category: 'Real-Time',
    detail: 'Bi-directional live boards, task state sync, and real-time chat backends.',
    rotation: -4,
  },
  {
    id: 'aws',
    code: 'AWS',
    label: 'AWS / DOCKER',
    sublabel: 'CLOUD & CI/CD',
    category: 'Infrastructure',
    detail: 'AWS Academy Cloud Foundations (Jan 2025), containerized builds, Render & Vercel.',
    rotation: 5,
  },
  {
    id: 'tailwind',
    code: 'TW',
    label: 'TAILWIND CSS',
    sublabel: 'UI SYSTEMS',
    category: 'Styling',
    detail: 'Responsive mobile-first layouts and bespoke design systems.',
    rotation: -2,
  },
  {
    id: 'wp',
    code: 'WP',
    label: 'WORDPRESS',
    sublabel: 'WOOCOMMERCE',
    category: 'Client Web',
    detail: 'Production client storefronts including Bee Natural Farms (beenaturalfarm.in).',
    rotation: 6,
  },
  {
    id: 'amity',
    code: 'CSE',
    label: "AMITY '26",
    sublabel: 'B.TECH 7.33',
    category: 'Education',
    detail: 'B.Tech in Computer Science & Engineering, Amity University Noida (2022–Jul 2026).',
    rotation: -4,
  },
  {
    id: 'marketinglu',
    code: 'WORK',
    label: 'MARKETINGLU',
    sublabel: 'SEP 2025–NOW',
    category: 'Current Role',
    detail: 'Full Stack Engineer owning the job portal, blogs CMS (/admin), and mobile UX.',
    highlighted: true,
    rotation: -7,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'marketinglu',
    role: 'Full Stack Engineer',
    company: 'Marketinglu',
    location: 'Delhi / Hybrid',
    period: 'Sep 2025 – Present',
    type: 'Full-Time',
    bullets: [
      'Engineered and maintained the production job portal and custom blogs CMS (/admin) in a full-stack TypeScript environment.',
      'Resolved mobile layout regressions and shipped responsive production fixes directly to main.',
    ],
  },
  {
    id: 'smartbridge',
    role: 'MERN Stack Developer Intern',
    company: 'SmartBridge – SmartInternz',
    location: 'Remote',
    period: 'May 2025 – Jul 2025',
    type: 'Internship',
    bullets: [
      'Owned the backend of a real-time chat application end-to-end using Node.js, Express, and MongoDB paired with a React client shipped to production.',
      'Closed authentication and data-access gaps with hardened auth middleware and scoped storage layers.',
    ],
  },
  {
    id: 'jabsz',
    role: 'Web Developer Intern (Part-time)',
    company: 'Jabsz Gaming Studios LLP',
    location: 'Gurgaon',
    period: 'May 2025 – Jul 2025',
    type: 'Internship',
    bullets: [
      'Built a browser-based game in TypeScript covering core gameplay UI and state transitions across 50+ levels with Godot Engine integration.',
      'Eliminated frame and request bottlenecks through targeted backend and API optimization.',
    ],
  },
  {
    id: 'algodev',
    role: 'Co-Lead & Open Source Contributor',
    company: 'AlgoDev Amity · GirlScript Summer of Code',
    location: 'Noida',
    period: '2024 – 2025',
    type: 'Leadership',
    bullets: [
      'Co-led technical sessions and peer engineering initiatives at AlgoDev Amity.',
      'Contributed across collaborative open-source repositories during GirlScript Summer of Code.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'amity',
    institution: 'Amity University, Noida',
    degree: 'B.Tech — Computer Science and Engineering',
    period: '2022 – July 2026',
    score: 'CGPA: 7.33 / 10',
    notes: 'Co-Lead, AlgoDev Amity · GirlScript Summer of Code',
  },
  {
    id: 'dps-12',
    institution: 'Delhi Public School, Meerut',
    degree: 'Senior Secondary (Class XII)',
    period: '2022',
    score: '84.20%',
  },
  {
    id: 'dps-10',
    institution: 'Delhi Public School, Meerut',
    degree: 'Secondary School (Class X)',
    period: '2020',
    score: '73.40%',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'mongodb',
    title: 'MongoDB Developer Path',
    issuer: 'MongoDB',
    date: 'July 2025',
  },
  {
    id: 'aws',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'January 2025',
  },
  {
    id: 'nptel',
    title: 'Design Thinking: A Primer',
    issuer: 'NPTEL · IIT Madras',
    date: 'Jan–Feb 2024',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drivesphere',
    name: 'DriveSphere',
    shortTitle: 'DRIVESPHERE',
    tagline: 'Unified multi-account Google Drive storage platform',
    category: 'Full-Stack',
    year: '2026',
    stack: ['React', 'TypeScript', 'Express.js', 'PostgreSQL'],
    summary:
      'Unified cloud file management dashboard connecting multiple Google Drive accounts behind authenticated access, secure upload pipelines, and resilient keep-alive backend orchestration.',
    highlights: [
      'Multi-account Google Drive indexing and unified file explorer.',
      'Authenticated upload/management REST APIs backed by PostgreSQL.',
      'Engineered retry & keep-alive resilience for cloud cold-starts.',
    ],
    liveUrl: 'https://drivesphere-qcfu.onrender.com',
    repoUrl: 'https://github.com/ThinkYuvraj/DriveSphere',
    stampCode: '№ 01 · STORAGE',
    stampAccent: '#3B66D6',
    progressRatio: 0.94,
  },
  {
    id: 'team-task-manager',
    name: 'Team Task Manager',
    shortTitle: 'TASK BOARD',
    tagline: 'Real-time Jira-style collaboration board for teams',
    category: 'Real-Time',
    year: '2026',
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.io', 'TanStack Query'],
    summary:
      'Real-time task orchestration platform with live status boards, analytics dashboards, priority tracking, and optimistic TanStack Query caching—built while leading a 5-person team and used by 8 internship teams.',
    highlights: [
      'Instant board synchronization across clients via Socket.io.',
      'TanStack Query cache invalidation for snappy task transitions.',
      'Adopted by 8 active teams during internship cohorts.',
    ],
    liveUrl: 'https://team-task-manager-ten-umber.vercel.app',
    repoUrl: 'https://github.com/ThinkYuvraj/TeamTaskManager',
    stampCode: '№ 02 · REALTIME',
    stampAccent: '#D95B43',
    progressRatio: 0.96,
  },
  {
    id: 'farmers-mill',
    name: 'Farmers Mill',
    shortTitle: 'FARMERS MILL',
    tagline: 'Full-stack e-commerce storefront & inventory console',
    category: 'E-Commerce',
    year: '2026',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js'],
    summary:
      'End-to-end e-commerce platform featuring product catalog browsing, shopping cart and checkout flows, REST APIs, and an administrative inventory and order management console.',
    highlights: [
      'Dedicated admin console for SKU inventory and order fulfillment.',
      'Clean TypeScript frontend paired with Express REST endpoints.',
      'Deployed live on Render for client evaluation.',
    ],
    liveUrl: 'https://farmmills.onrender.com/',
    stampCode: '№ 03 · COMMERCE',
    stampAccent: '#2D8A68',
    progressRatio: 0.88,
  },
  {
    id: 'leadgen',
    name: 'LeadGenPlatform',
    shortTitle: 'LEAD ENGINE',
    tagline: 'PostgreSQL trigram fuzzy-search B2B lead panel cached in Redis',
    category: 'Systems',
    year: '2026',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Prisma', 'PostgreSQL', 'Redis'],
    summary:
      'High-speed lead intelligence panel with global fuzzy search powered by PostgreSQL full-text + pg_trgm indexing, Redis caching, JWT auth, and dedicated Lead Detail and Admin views.',
    highlights: [
      'Sub-second global search combining PostgreSQL trigram & full-text search.',
      'Redis cache layer offloading repetitive filter queries.',
      'Modular Node/Express BFF over Prisma and Supabase PostgreSQL.',
    ],
    stampCode: '№ 04 · SEARCH',
    stampAccent: '#C98A1B',
    progressRatio: 0.9,
  },
  {
    id: 'verilens',
    name: 'VeriLens (CMCMF)',
    shortTitle: 'VERILENS AI',
    tagline: 'Multimodal misinformation detection across text and imagery',
    category: 'AI / ML',
    year: '2026',
    stack: ['TypeScript', 'React', 'Python / PyTorch', 'Vercel', 'Render'],
    summary:
      'Multimodal AI interface analyzing paired text claims and visual evidence using a Cross-Modal Consistency Modeling Framework (CMCMF) with clean inspection workflows.',
    highlights: [
      'Joint text + image analysis pipeline with confidence inspection.',
      'Decoupled TypeScript frontend on Vercel and inference backend on Render.',
    ],
    liveUrl: 'https://verilens-multimodal-ai.vercel.app',
    stampCode: '№ 05 · AI / ML',
    stampAccent: '#6B4CE6',
    progressRatio: 0.82,
  },
  {
    id: 'beenatural',
    name: 'Bee Natural Farms',
    shortTitle: 'BEE NATURAL',
    tagline: 'Production WordPress & WooCommerce brand storefront',
    category: 'E-Commerce',
    year: '2026',
    stack: ['WordPress', 'WooCommerce', 'Custom CSS', 'SEO'],
    summary:
      'Live commercial storefront crafted for Bee Natural Farms with streamlined product discovery, WooCommerce checkout, and responsive mobile merchandising.',
    highlights: [
      'Production client deployment serving real customer orders.',
      'Mobile-optimized catalog and checkout experience.',
    ],
    liveUrl: 'https://www.beenaturalfarm.in/',
    stampCode: '№ 06 · CLIENT',
    stampAccent: '#B8652B',
    progressRatio: 0.92,
  },
];

export const SECONDARY_REPOS = [
  {
    name: 'HireIn — AI Recruitment Platform',
    stack: 'React · TypeScript · Node.js · PostgreSQL · RAG',
    note: 'Resume case study featuring RBAC, batch resume screening (100/batch), and embedding-based RAG candidate search.',
  },
  {
    name: 'LinuxMetricsDashboard',
    stack: 'TypeScript · /proc · System Telemetry',
    note: 'Real-time Linux server metrics (CPU, memory, disk, network, processes) with watchdog alerts.',
  },
  {
    name: 'CreatorRosterDashboard',
    stack: 'React · Node.js · Tailwind · TanStack Query',
    note: 'Admin roster tracking creator followers, engagement rates, and campaign activity.',
    url: 'https://github.com/ThinkYuvraj/CreatorRosterDashboard',
  },
  {
    name: 'GoogleBusinessProfileScraperExtension',
    stack: 'JavaScript · Chrome Extension API',
    note: 'Browser extension extracting structured local business profile leads.',
    url: 'https://github.com/ThinkYuvraj/GoogleBusinessProfileScraperExtension',
  },
];

export const DOMAIN_PROFICIENCY = [
  { label: 'REACT', fullLabel: 'React / Next.js / TypeScript', score: 94, highlight: true },
  { label: 'NODE', fullLabel: 'Node.js / Express REST APIs', score: 90, highlight: false },
  { label: 'PSQL', fullLabel: 'PostgreSQL / Prisma / Supabase', score: 86, highlight: false },
  { label: 'MONGO', fullLabel: 'MongoDB / Mongoose', score: 84, highlight: false },
  { label: 'REALTIME', fullLabel: 'Socket.io / Redis Caching', score: 82, highlight: false },
  { label: 'CLOUD', fullLabel: 'AWS / Docker / CI-CD', score: 78, highlight: false },
];

export const GITHUB_BADGES = ['Quickdraw', 'Pull Shark ×2', 'YOLO'];
