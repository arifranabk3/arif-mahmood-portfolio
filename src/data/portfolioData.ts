export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  category: 'Full-Stack Web App' | 'SaaS Platform' | 'Enterprise ERP' | 'Developer Tool';
  status: 'Live' | 'Development' | 'Planned';
  description: string;
  challenge: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics?: { label: string; value: string }[];
  featured: boolean;
}

export interface ClientWebsite {
  name: string;
  url: string;
  category: 'Business & Corporate' | 'E-commerce' | 'Healthcare & Services' | 'Tech & Recruitment';
  description: string;
  role: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  isCurrent?: boolean;
  responsibilities: string[];
  achievements?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  years: string;
}

export interface SkillCategory {
  category: string;
  tagline: string;
  skills: { name: string; highlight?: boolean }[];
}

export const PERSONAL_INFO = {
  name: 'Arif Mahmood',
  roleTitle: 'AI-Assisted Full-Stack Developer / Vibe Coder | WordPress & Shopify Specialist | UI/UX Engineer',
  shortBio:
    'AI-Assisted Full-Stack Developer / Vibe Coder and WordPress & Shopify specialist with 13+ years of experience delivering custom themes/plugins, Shopify storefronts, PHP, Laravel, React, Next.js, Linux VPS infrastructure, and 90+ PageSpeed digital solutions.',
  professionalSummary:
    'AI-Assisted Full-Stack Developer / Vibe Coder and WordPress & Shopify specialist with 13+ years of experience in web development, custom theme and plugin development, Shopify e-commerce, PHP, Laravel, React, Next.js, and UI/UX design. Proven ability to architect scalable web applications, integrate REST APIs and GraphQL, optimize Core Web Vitals, and manage Linux VPS server infrastructure. Proficient in AI-assisted development and vibe coding using Claude Code and Antigravity AI Editor, with a track record of reducing page load times by 40%, increasing mobile traffic by 50%, and consistently achieving 90+ Google PageSpeed scores.',
  location: 'Islamabad, Pakistan',
  email: 'arifranabk@gmail.com',
  phone: '+92 300 4936838',
  experienceYears: '13+',
  languages: 'English (Professional) · Urdu (Native)',
  workAuthorization: 'Available for remote work, freelance, and full-time positions worldwide',
  availability: 'Immediate',
  education: {
    degree: 'Bachelor of Arts (BA)',
    institution: 'Punjab University, Lahore',
    years: '2011–2013',
  },
  educationHistory: [
    {
      degree: 'Bachelor of Arts (BA)',
      institution: 'Punjab University · Lahore, Pakistan',
      years: '2011 – 2013',
    },
    {
      degree: 'DAE – Diploma of Associate Engineer (Electronics)',
      institution: 'KPBTE · Peshawar',
      years: '2007 – 2010',
    },
    {
      degree: 'Matriculation (SSC) – Computer Science',
      institution: 'BISE · Sargodha',
      years: '2005 – 2006',
    },
  ] as EducationItem[],
  cvFileName: 'Arif-Mahmood-CV.pdf',
  cvPath: '/Arif-Mahmood-CV.pdf',
  avatarUrl: '/nav-avatar.jpg',
  heroImageUrl: '/hero-portrait.jpg',
  aboutImageUrl: '/about-portrait.jpg',
  cardImageUrl: '/arif-mahmood.jpg',
  github: 'https://github.com/arifranabk3',
  linkedin: 'https://www.linkedin.com/in/arif-mahmood-3b3968200/',
  headline: 'Building Digital Products That Solve Real Business Problems.',
  supportingText:
    "I'm Arif Mahmood, an AI-Assisted Full-Stack Developer / Vibe Coder with 13+ years of experience building scalable web applications, Shopify & custom WordPress solutions, Linux VPS infrastructure, and modern digital experiences.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'autoverse',
    slug: 'autoverse',
    number: '01',
    title: 'AUTOVERSE',
    tagline: 'Premium Automotive Marketplace Platform',
    category: 'Full-Stack Web App',
    status: 'Live',
    description:
      'A multi-tier automotive marketplace engineering platform that connects verified automotive dealerships and private buyers with interactive inventory search, real-time lead negotiation, and dealership management tools.',
    challenge:
      'Dealerships struggle with fragmented listing tools, sluggish search on large inventory catalogs, and disjointed buyer lead tracking.',
    solution:
      'Engineered an end-to-end full-stack marketplace featuring dynamic facet filters, multi-role authentication (Buyer, Dealer, Admin), vehicle inquiry tracking, and high-performance server-rendered vehicle catalogs.',
    architecture: [
      'Next.js App Router 14 with TypeScript & Tailwind CSS',
      'Node.js & Express RESTful API with route isolation',
      'MongoDB Atlas cluster with optimized compound indices for faceted queries',
      'JWT authentication with HTTP-only cookie persistence and role middleware',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Vehicle marketplace directory with multi-criteria filtering',
      'Advanced vehicle search (Make, Model, Year, Price, Mileage, Fuel)',
      'Vehicle detail views with high-definition galleries and spec breakdown',
      'Buyer inquiry and favorite vehicle saved lists',
      'Dealer vehicle submission and inventory management dashboard',
      'Admin moderation panel with vehicle status approval workflows',
      'Role-based access control protecting buyer and dealer portals',
    ],
    liveUrl: 'https://autoverse-lilac.vercel.app/',
    githubUrl: 'https://github.com/arifranabk3/autoverse-marketplace',
    metrics: [
      { label: 'Platform Status', value: 'Live & Operational' },
      { label: 'Role Types', value: 'Buyer / Dealer / Admin' },
      { label: 'App Routes', value: '25+ Pre-rendered' },
    ],
    featured: true,
  },
  {
    id: 'sellzy',
    slug: 'sellzy',
    number: '02',
    title: 'SELLZY',
    tagline: 'Multi-Tenant E-Commerce SaaS Platform',
    category: 'SaaS Platform',
    status: 'Development',
    description:
      'Enterprise multi-tenant digital commerce infrastructure engineered for high-volume merchants, featuring complete tenant workspace isolation, custom domain resolution, product catalogs, and order orchestration.',
    challenge:
      'Managing multiple storefronts often results in database crossover risks, complex domain routing, and performance degradation during peak inventory loads.',
    solution:
      'Designed a multi-tenant architecture enforcing strict data isolation at the ORM layer, paired with Next.js sub-domain routing and modular store administrative tools.',
    architecture: [
      'Multi-tenant schema segregation with tenant validation middleware',
      'Next.js 14 App Router with dynamic tenant rewrite rules',
      'Express & TypeScript backend API with centralized error boundaries',
      'MongoDB Atlas with shard-friendly tenant compound indexes',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Multi-store architecture with tenant isolation',
      'Merchant workspace creation and custom storefront configuration',
      'Product catalog management with SKU variants and inventory tracking',
      'Customer database and order fulfillment processing',
      'Storefront rendering engine with responsive product cards',
      'Marketing campaigns and communication workflow integration',
    ],
    githubUrl: 'https://github.com/arifranabk3/sellzy-saas-platform',
    metrics: [
      { label: 'Architecture', value: 'Multi-Tenant' },
      { label: 'Status', value: 'Active Development' },
      { label: 'Data Model', value: 'Strict Isolation' },
    ],
    featured: true,
  },
  {
    id: 'talentflow',
    slug: 'talentflow',
    number: '03',
    title: 'TALENTFLOW',
    tagline: 'Recruitment & Applicant Tracking System (ATS)',
    category: 'Enterprise ERP',
    status: 'Development',
    description:
      'An enterprise ATS built to streamline high-velocity hiring pipelines for talent acquisition teams, featuring visual Kanban applicant stages, candidate profile indexing, and centralized interview scheduling.',
    challenge:
      'Recruiting teams waste hours toggling between messy spreadsheets, lost email threads, and fragmented resume repositories.',
    solution:
      'Architected a dedicated corporate recruitment SaaS with role-governed workspaces (Candidate, Recruiter, Admin), real-time applicant stage transitions, and comprehensive audit logs.',
    architecture: [
      'Next.js 14 App Router with centralized Edge RouteGuard & RBAC engine',
      'Deep Teal corporate enterprise SaaS design system with light-first dashboards',
      'Express.js backend with Mongoose models for Jobs, Applications, and Audit Logs',
      'Token rotation and resilient preview session management',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Candidate and recruiter dual-authentication system with password recovery',
      'Corporate company workspace management and verified profiles',
      'Job requisition creator with compensation, skills, and status controls',
      'Public job directory with search and structured candidate application flow',
      'Interactive recruiter pipeline with status tracking (Applied, Screening, Interview, Offered, Hired)',
      'Candidate resume association and application history',
      'Enterprise admin panel for user moderation and platform governance',
    ],
    liveUrl: 'https://talentflow-ats-chi.vercel.app/',
    githubUrl: 'https://github.com/arifranabk3/talentflow-ats',
    metrics: [
      { label: 'Status', value: 'Under Active Dev' },
      { label: 'Identities', value: 'Candidate / Recruiter / Admin' },
      { label: 'Core Workspaces', value: '3 Dedicated Portals' },
    ],
    featured: true,
  },
  {
    id: 'ai-software',
    slug: 'ai-software',
    number: '04',
    title: 'AISOFTWARE',
    tagline: 'Autonomous Systems & AI Engineering Publication',
    category: 'Developer Tool',
    status: 'Live',
    description:
      'An independent engineering editorial publication and architectural platform documenting sovereign multi-agent architectures, zero-marginal-cost local inference, and cryptographic governance for production software systems.',
    challenge:
      'Deploying autonomous AI agents into production introduces unpredictable quota cascades, context window overflows, prompt injection vulnerabilities, and lack of verifiable auditability.',
    solution:
      'Engineered an architectural platform and comprehensive technical field guide series implementing token bucket rate limiters, RFC 9106 Argon2id authentication, cryptographic Merkle tree audit logging, sliding-window token buffers, and human-in-the-loop multi-signature quorum gates.',
    architecture: [
      'Next.js 14 App Router with TypeScript, Tailwind CSS & React Server Components',
      'Distributed token bucket rate limiting with Redis Lua scripts and BullMQ queues',
      'Cryptographic Merkle tree verification with deterministic root hash anchoring',
      'Dual-LLM quarantine pipelines and strict schema boundary validation for tool-calling agents',
      'Multi-signature quorum approval state machines with deterministic TTL expiration',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Redis', 'BullMQ', 'Fastify', 'Node.js'],
    features: [
      '9 peer-reviewed technical architecture field guides exceeding 1,400 words each',
      'Original architectural SVGs detailing multi-agent memory and cluster consensus',
      'Distributed rate limiting and token bucket algorithms for agent swarms',
      'RFC 9106 Argon2id memory-hard credential hashing and GPU brute-force defense',
      'Cryptographic Merkle trees for tamper-evident audit trails and inclusion proofs',
      'MicroVM sandboxing (Firecracker & gVisor) defense-in-depth isolation',
      'Dual-LLM quarantine pipelines for prompt injection mitigation',
      'Human-in-the-loop (HITL) multi-signature quorum gates with TTL expiration',
      'State machine replication and Raft consensus algorithms for multi-agent clusters',
    ],
    liveUrl: 'https://ai-software-theta.vercel.app/',
    githubUrl: 'https://github.com/arifranabk3/AiSoftware',
    metrics: [
      { label: 'Platform Status', value: 'Live & Operational' },
      { label: 'Field Guides', value: '9 In-Depth Field Guides' },
      { label: 'Focus Area', value: 'Autonomous Systems & AI' },
      { label: 'Core Stack', value: 'Next.js 14 / TypeScript / Redis' },
    ],
    featured: true,
  },
  {
    id: 'contentsphere',
    slug: 'contentsphere',
    number: '05',
    title: 'CONTENTSPHERE',
    tagline: 'Headless CMS & Content API Platform',
    category: 'Developer Tool',
    status: 'Planned',
    description:
      'A modern headless content management system giving editorial teams full control over dynamic content types, custom taxonomies, and multi-channel publishing via high-performance REST APIs.',
    challenge:
      'Monolithic CMS setups bind frontend presentation tightly to backend databases, preventing flexible omnichannel delivery.',
    solution:
      'Planned modular headless CMS combining PHP/Laravel content engine with Next.js decoupled frontend delivery.',
    architecture: [
      'Laravel & PHP core REST API backend with granular permission models',
      'Next.js decoupled frontend for content preview and administration',
      'MySQL database with flexible EAV and JSON schema support',
    ],
    techStack: ['Laravel', 'PHP', 'Next.js', 'React', 'MySQL', 'REST APIs'],
    features: [
      'Dynamic content type builder with custom schema fields',
      'Rich media library with automatic asset optimization',
      'Publishing state workflows (Draft, Review, Scheduled, Published)',
      'Decoupled RESTful API endpoints with API key access controls',
      'Automated technical SEO metadata and OpenGraph tag generator',
    ],
    metrics: [
      { label: 'Stage', value: 'Planned Roadmap' },
      { label: 'Core Stack', value: 'Laravel + Next.js' },
    ],
    featured: false,
  },
  {
    id: 'clientflow',
    slug: 'clientflow',
    number: '06',
    title: 'CLIENTFLOW',
    tagline: 'CRM & Sales Automation Engine',
    category: 'SaaS Platform',
    status: 'Planned',
    description:
      'Customer relationship management platform engineered to automate lead acquisition, deal velocity tracking, customer communication history, and team follow-up cadences.',
    challenge:
      'Small and mid-size agencies struggle to maintain consistent follow-ups and monitor revenue pipelines across distributed sales reps.',
    solution:
      'A lightweight yet powerful CRM focusing on interactive deal pipelines, contact activity timelines, and automated follow-up reminders.',
    architecture: [
      'Next.js 14 App Router for rapid, reactive sales dashboard interactions',
      'Express.js & Node.js micro-services for webhook and communication queues',
      'MongoDB database supporting schema-free customer interaction logs',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Lead and contact directory with customer timeline logging',
      'Visual sales deal pipeline with stage progress tracking',
      'Task management and scheduled follow-up triggers',
      'Customer communication histories and direct messaging records',
      'Pipeline velocity and sales conversion rate analytics',
    ],
    metrics: [
      { label: 'Stage', value: 'Planned Roadmap' },
      { label: 'Target', value: 'Sales & Client Teams' },
    ],
    featured: false,
  },
  {
    id: 'worksync',
    slug: 'worksync',
    number: '07',
    title: 'WORKSYNC',
    tagline: 'Project Management & Team Collaboration Platform',
    category: 'Full-Stack Web App',
    status: 'Planned',
    description:
      'Collaboration software designed for cross-functional engineering and design squads to manage sprint cycles, task dependencies, milestone delivery, and team capacity.',
    challenge:
      'Distributed teams suffer from context-switching between sprint trackers, roadmaps, and chat applications.',
    solution:
      'Unified project workspaces pairing Kanban boards with sprint roadmaps, calendar overlays, and team workload balancing.',
    architecture: [
      'Next.js 14 frontend with drag-and-drop Kanban state management',
      'Node.js & Express API with optimistic update support',
      'MongoDB database storing flexible task dependency graphs',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Multi-team workspaces and customizable project boards',
      'Interactive Kanban boards with card tagging and priority badges',
      'Milestone roadmaps and calendar milestone views',
      'Team task assignment and sprint workload visibility',
      'Activity audit trails and real-time collaboration threads',
    ],
    metrics: [
      { label: 'Stage', value: 'Planned Roadmap' },
      { label: 'Use Case', value: 'Agile Teams' },
    ],
    featured: false,
  },
  {
    id: 'stockpilot',
    slug: 'stockpilot',
    number: '08',
    title: 'STOCKPILOT',
    tagline: 'Inventory & Warehouse ERP System',
    category: 'Enterprise ERP',
    status: 'Planned',
    description:
      'Operational ERP software managing real-time stock levels across multi-site warehouses, purchase requisition flows, supplier relationships, and inventory valuation ledgers.',
    challenge:
      'Inventory discrepancies and untracked warehouse transfers cause expensive stockouts and accounting inaccuracies.',
    solution:
      'Robust double-entry stock ledger paired with barcode scanning support and automated reorder threshold triggers.',
    architecture: [
      'PHP / Laravel backend executing transactional inventory ledgers',
      'MySQL database with strict foreign keys and audit history',
      'Next.js & React frontend for responsive warehouse floor access',
    ],
    techStack: ['Laravel', 'PHP', 'React', 'Next.js', 'MySQL', 'Tailwind CSS'],
    features: [
      'SKU and barcode catalog with multi-variant management',
      'Multi-warehouse tracking with bin location mapping',
      'Double-entry stock movement ledger for verified audits',
      'Purchase order creation and supplier directory',
      'Inter-warehouse transfer management with receipt confirmation',
      'FIFO / Weighted Average inventory valuation reporting',
    ],
    metrics: [
      { label: 'Stage', value: 'Planned Roadmap' },
      { label: 'Domain', value: 'Supply Chain & ERP' },
    ],
    featured: false,
  },
  {
    id: 'seoaudit-pro',
    slug: 'seoaudit-pro',
    number: '09',
    title: 'SEOAUDIT PRO',
    tagline: 'Technical SEO Audit & Health SaaS',
    category: 'Developer Tool',
    status: 'Planned',
    description:
      'Automated technical crawler that inspects website infrastructure for broken links, canonical defects, Core Web Vitals issues, robots directives, and missing schema markup.',
    challenge:
      'Manual technical website audits take dozens of hours and frequently miss edge-case indexing and crawler blocks.',
    solution:
      'High-concurrency crawler inspecting HTTP status codes, heading hierarchies, meta tags, and internal link equity distributions.',
    architecture: [
      'Node.js crawler engine parsing HTML trees with headless DOM analysis',
      'Next.js 14 dashboard rendering interactive audit scores and issue trees',
      'MongoDB database caching historical audit reports for progress tracking',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Full-site automated crawler with depth and rate controls',
      'Broken link detection (404, 500) and redirect chain inspection',
      'Metadata and title tag length, uniqueness, and duplication audits',
      'Heading hierarchy (H1-H6) validation and keyword distribution',
      'Robots.txt, XML sitemap, and canonical link compliance checks',
      'Comprehensive exportable PDF and CSV technical SEO health reports',
    ],
    metrics: [
      { label: 'Stage', value: 'Planned Roadmap' },
      { label: 'Focus', value: 'Technical SEO Engine' },
    ],
    featured: false,
  },
  {
    id: 'katika',
    slug: 'katika',
    number: '10',
    title: 'KATIKA',
    tagline: 'Diaspora Business Directory, Marketplace & No-Code Site Builder',
    category: 'SaaS Platform',
    status: 'Live',
    description:
      'Laravel-based Black-owned business directory and multi-service marketplace built for the African diaspora, unifying AI-powered business discovery, geo-filtered neighbourhood listings, e-commerce, appointment scheduling, and Website Dreamer — a no-code website builder for small business owners.',
    challenge:
      'Independent diaspora business owners lacked a unified platform combining hyper-local discoverability, digital storefronts, booking workflows, and an accessible website creation tool without high technical overhead.',
    solution:
      'Engineered a full-stack Laravel marketplace featuring AI-assisted business search, zip-code and neighbourhood geo-filtering, integrated booking and commerce modules, and the Website Dreamer no-code storefront builder.',
    architecture: [
      'PHP / Laravel MVC architecture with modular marketplace, directory, and booking engines',
      'AI-powered business search and geo-filtered indexing by neighbourhood and zip code',
      'Website Dreamer no-code drag-and-drop site builder for small business owners',
      'MySQL relational schema with integrated payment gateway and appointment scheduling',
    ],
    techStack: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'AI Search'],
    features: [
      'AI-powered business search across curated diaspora business categories',
      'Geo-filtered directory listings by neighbourhood, city, and zip code',
      'Integrated multi-vendor e-commerce marketplace and checkout system',
      'Built-in service appointment scheduling for local merchants',
      'Website Dreamer no-code website builder tailored for small business owners',
    ],
    liveUrl: 'https://katika.us',
    metrics: [
      { label: 'Platform Status', value: 'Live & Operational' },
      { label: 'Core Stack', value: 'Laravel / PHP / MySQL' },
      { label: 'Key Module', value: 'Website Dreamer Builder' },
    ],
    featured: false,
  },
];

export const CLIENT_WEBSITES: ClientWebsite[] = [
  // Business & Corporate
  {
    name: 'Actlion Solutions',
    url: 'https://actlionsolutions.com',
    category: 'Business & Corporate',
    description: 'US-based IT delivery consultancy, network infrastructure deployment, and enterprise project advisory services.',
    role: 'PHP / Laravel Full-Stack Development, Custom UI/UX & Performance Optimization',
  },
  {
    name: 'OVEX IT Solutions',
    url: 'https://ovexsol.com',
    category: 'Business & Corporate',
    description: 'Corporate technology solutions and IT consulting corporate presence.',
    role: 'WordPress Theme Development & Performance Optimization',
  },
  {
    name: 'Mumtaz Metal Care',
    url: 'https://mumtazmetalcare.com',
    category: 'Business & Corporate',
    description: 'Industrial metal finishing, surface treatment and manufacturing services catalog.',
    role: 'Full-Stack Web Development & Responsive Design',
  },
  {
    name: 'KB FM',
    url: 'https://kb-fm.co.uk',
    category: 'Business & Corporate',
    description: 'UK-based facilities management, commercial cleaning and maintenance solutions.',
    role: 'WordPress Architecture & Custom Content Design',
  },
  {
    name: 'Suisse Associates',
    url: 'https://suisseassociates.com',
    category: 'Business & Corporate',
    description: 'Boutique corporate advisory, business consultancy and asset management.',
    role: 'UI/UX Design & Front-End Development',
  },
  {
    name: 'Sanadad',
    url: 'https://sanadad.ae',
    category: 'Business & Corporate',
    description: 'UAE-based enterprise corporate services and government document clearance.',
    role: 'Responsive Web Application & Performance Tuning',
  },

  // E-commerce
  {
    name: 'No Limit Logos',
    url: 'https://nolimitlogos.com',
    category: 'E-commerce',
    description: 'Custom digital branding, logo design storefront and creative service packages.',
    role: 'E-commerce Storefront & Custom WordPress Development',
  },
  {
    name: 'Minor Hakwik Store',
    url: 'https://minorhawikstore.com',
    category: 'E-commerce',
    description: 'Online consumer retail shop featuring curated product collections.',
    role: 'WooCommerce Integration & Checkout Flow Optimization',
  },
  {
    name: 'Katika',
    url: 'https://katika.us',
    category: 'E-commerce',
    description: 'Laravel-based Black-owned business directory and marketplace with AI business search, geo-filtered listings, appointment scheduling, and the Website Dreamer no-code builder.',
    role: 'Laravel Full-Stack Development, AI Search, Marketplace & No-Code Website Builder',
  },

  // Healthcare, Security & Professional Services
  {
    name: 'Citiguard Security',
    url: 'https://citiguardsecurity.com',
    category: 'Healthcare & Services',
    description: 'Commercial and residential physical security, patrol and surveillance solutions.',
    role: 'Enterprise Web Development & Lead Generation UI',
  },
  {
    name: 'Moral Tel Secure',
    url: 'https://moraltelsecure.com',
    category: 'Healthcare & Services',
    description: 'Cybersecurity, telecommunications and network defense solutions.',
    role: 'UI/UX Layout & Technical Website Implementation',
  },

  // Technology & Recruitment
  {
    name: 'Global Tech Coverage',
    url: 'https://globaltechcoverage.com',
    category: 'Tech & Recruitment',
    description: 'Technology publication and industry news portal covering global innovations.',
    role: 'CMS Architecture & Editorial Layout Engineering',
  },
  {
    name: 'Buddy Jobz',
    url: 'https://buddyjobz.com',
    category: 'Tech & Recruitment',
    description: 'Job board and recruitment platform connecting candidates with regional employers.',
    role: 'Job Portal Development & Search Interface',
  },
  {
    name: 'Fratres',
    url: 'https://fratres.net',
    category: 'Tech & Recruitment',
    description: 'Global talent recruitment network and career advice resource platform.',
    role: 'Full-Stack Development & Candidate Pipeline Layouts',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'November 2020 – October 2026',
    role: 'Senior Full-Stack Developer',
    company: 'Zam Solutions',
    location: 'Islamabad, Pakistan',
    isCurrent: false,
    responsibilities: [
      'Architected and delivered 20+ custom WordPress themes and plugins from scratch using PHP, hooks/filters, REST API, and CPT architecture — reducing client time-to-launch by an average of 30%.',
      'Integrated AI-assisted WordPress development workflows using Claude Code and Antigravity AI Editor to accelerate plugin scaffolding, debugging, and code review — cutting feature delivery time by up to 25%.',
      'Developed and deployed Shopify e-commerce storefronts using Liquid, Shopify CLI, Theme App Extensions, and Storefront API, increasing client online revenue through optimized checkout flows and CRO.',
      'Engineered headless CMS solutions combining Next.js front-ends with WordPress REST API back-ends, achieving sub-1s Time to First Byte (TTFB) on high-traffic, content-heavy platforms.',
      'Designed and built Laravel-based web applications with custom RESTful APIs, authentication systems, and third-party CRM and payment gateway integrations.',
      'Configured and managed Linux VPS infrastructure on Ubuntu and CentOS (Apache, Nginx, cPanel/WHM, SSL, DNS) supporting 15+ live production environments with 99.9% uptime SLA.',
      'Optimized Core Web Vitals (LCP, CLS, INP) and implemented Technical SEO best practices — schema markup, canonical tags, XML sitemaps, and structured data — consistently achieving 90+ Google PageSpeed scores.',
      'Translated Figma UI/UX prototypes into WCAG 2.1-compliant, pixel-perfect, responsive front-end interfaces using React, Tailwind CSS, and CSS3, reducing design-to-development revision cycles by 50%.',
      'Led Git version control workflows, CI/CD pipeline management, and staging-to-production deployments for 10+ concurrent client projects with zero critical production outages.',
      'Collaborated with cross-functional teams including designers, project managers, and clients to gather requirements, define technical specifications, and deliver projects on time and within budget.',
    ],
    achievements: [
      'Delivered 20+ custom WordPress builds, reducing client time-to-launch by 30% and cutting delivery time 25% with AI workflows.',
      'Maintained 99.9% uptime SLA across 15+ Linux VPS production environments and 10+ concurrent CI/CD client pipelines.',
      'Consistently achieved 90+ Google PageSpeed scores and sub-1s TTFB on headless Next.js + WordPress platforms.',
      'Reduced UI/UX design-to-development revision cycles by 50% with WCAG 2.1 React & Tailwind implementations.',
    ],
  },
  {
    period: 'August 2019 – October 2020',
    role: 'UI/UX Designer & Front-End Developer',
    company: 'Spearhead Technology',
    location: 'Islamabad, Pakistan',
    responsibilities: [
      'Redesigned 8+ client websites in Adobe Photoshop and converted designs into fully responsive HTML5, CSS3, and Bootstrap front-ends, improving user engagement and session duration.',
      'Built reusable UI component libraries that reduced front-end development time by 35% across repeat project types.',
      'Ensured cross-browser compatibility and mobile responsiveness across all client deliverables using industry-standard front-end development practices.',
    ],
  },
  {
    period: 'October 2018 – July 2019',
    role: 'Web Designer & Front-End Developer',
    company: 'Irtifa Group (Wizkon)',
    location: 'Islamabad, Pakistan',
    responsibilities: [
      'Developed responsive, cross-browser-compatible front-end components for multiple client websites, maintaining visual consistency and brand alignment.',
      'Collaborated with back-end development and design teams to integrate HTML/CSS layouts into CMS environments, streamlining the design-to-development handoff process.',
    ],
  },
  {
    period: 'April 2017 – September 2018',
    role: 'Web Designer & Front-End Developer',
    company: 'Global Technology Coverage',
    location: 'Rawalpindi, Pakistan',
    responsibilities: [
      'Increased mobile traffic by 50% by implementing fully responsive, mobile-first web designs — directly improving organic search rankings and user acquisition.',
      'Reduced average website load times by 40% through front-end performance optimization including image compression, CSS/JS minification, and elimination of render-blocking resources.',
    ],
  },
  {
    period: 'May 2013 – March 2017',
    role: 'Junior Web Designer & Front-End Developer',
    company: 'Zam Software Solutions',
    location: 'Islamabad, Pakistan',
    responsibilities: [
      'Designed and developed 50+ website layouts across diverse industry verticals, building a comprehensive skill set in HTML, CSS, responsive design, and client communication.',
      'Advanced from junior designer to full project ownership, independently managing client briefs, design iterations, and production-ready deliverables.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Full-Stack Development & Languages',
    tagline: 'End-to-end web architectures, server-side frameworks, relational/NoSQL data, and reactive client applications.',
    skills: [
      { name: 'PHP', highlight: true },
      { name: 'JavaScript (ES6+)', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Laravel', highlight: true },
      { name: 'React.js', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
      { name: 'MySQL', highlight: true },
      { name: 'MongoDB', highlight: true },
      { name: 'HTML5 / CSS3' },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Bootstrap' },
      { name: 'Python (basic)' },
    ],
  },
  {
    category: 'WordPress, Shopify & Headless CMS',
    tagline: 'Custom theme and plugin engineering, Shopify Liquid storefronts, modern web builders, and decoupled CMS.',
    skills: [
      { name: 'WordPress', highlight: true },
      { name: 'Custom Themes', highlight: true },
      { name: 'Custom Plugins', highlight: true },
      { name: 'Full Site Editing (FSE)' },
      { name: 'Gutenberg' },
      { name: 'Hooks & Filters' },
      { name: 'Custom Post Types (CPT)' },
      { name: 'WooCommerce', highlight: true },
      { name: 'Shopify', highlight: true },
      { name: 'Liquid Templates', highlight: true },
      { name: 'Shopify CLI' },
      { name: 'Theme App Extensions' },
      { name: 'Sections Everywhere' },
      { name: 'Storefront API' },
      { name: 'GraphQL Admin API' },
      { name: 'Shopify Plus' },
      { name: 'Headless CMS', highlight: true },
      { name: 'Webflow' },
      { name: 'Wix' },
    ],
  },
  {
    category: 'DevOps, Server & Version Control',
    tagline: 'Linux VPS infrastructure management, containerized deployments, CI/CD pipelines, and Git workflows.',
    skills: [
      { name: 'Linux VPS (Ubuntu/CentOS)', highlight: true },
      { name: 'Nginx / Apache', highlight: true },
      { name: 'cPanel / WHM' },
      { name: 'Docker', highlight: true },
      { name: 'CI/CD Pipelines', highlight: true },
      { name: 'SSH / SSL / TLS' },
      { name: 'DNS Management' },
      { name: 'Server Optimization' },
      { name: 'Git / GitHub', highlight: true },
      { name: 'GitLab / Bitbucket' },
      { name: 'Code Review & Branching Strategy' },
    ],
  },
  {
    category: 'APIs, Integrations & AI Tooling',
    tagline: 'RESTful & GraphQL API orchestration, payment/CRM webhooks, and AI-augmented development velocity.',
    skills: [
      { name: 'RESTful APIs', highlight: true },
      { name: 'GraphQL', highlight: true },
      { name: 'Webhooks', highlight: true },
      { name: 'Third-Party API Integration' },
      { name: 'Payment Gateways', highlight: true },
      { name: 'CRM Integration' },
      { name: 'Claude Code', highlight: true },
      { name: 'Antigravity AI Editor', highlight: true },
      { name: 'AI-Assisted Coding', highlight: true },
      { name: 'Vibe Coding', highlight: true },
      { name: 'Prompt Engineering' },
    ],
  },
  {
    category: 'Performance & Technical SEO',
    tagline: 'Core Web Vitals optimization, 90+ PageSpeed engineering, structured data, and asset delivery tuning.',
    skills: [
      { name: 'Core Web Vitals (LCP, CLS, INP)', highlight: true },
      { name: 'Google PageSpeed (90+)', highlight: true },
      { name: 'Technical SEO', highlight: true },
      { name: 'On-Page SEO' },
      { name: 'Schema Markup' },
      { name: 'XML Sitemaps & Canonical Tags' },
      { name: 'Code Splitting & Caching' },
      { name: 'Asset Optimization' },
      { name: 'Mobile-First Development' },
    ],
  },
  {
    category: 'UI/UX, Design & Accessibility',
    tagline: 'User-centric prototyping, responsive design systems, and WCAG 2.1 accessibility compliance.',
    skills: [
      { name: 'Figma', highlight: true },
      { name: 'WCAG 2.1 Accessibility', highlight: true },
      { name: 'Responsive Web Design', highlight: true },
      { name: 'Adobe Photoshop' },
      { name: 'Adobe Illustrator' },
      { name: 'Cross-Browser Compatibility' },
      { name: 'Agile Development' },
    ],
  },
];

export const SERVICES = [
  {
    title: 'Full-Stack Web Applications',
    description:
      'Custom web applications engineered with Next.js, React, Node.js, PHP, and Laravel. Scalable architectures built for performance, security, and long-term maintainability.',
    tags: ['Next.js', 'React', 'Node.js', 'Laravel', 'TypeScript'],
  },
  {
    title: 'Custom WordPress & Plugin Engineering',
    description:
      'High-performance bespoke WordPress themes and plugins built from scratch using hooks/filters, CPT, FSE, Gutenberg, and REST APIs without bloated page builders.',
    tags: ['WordPress', 'PHP', 'Custom Plugins', 'WooCommerce', 'FSE / Gutenberg'],
  },
  {
    title: 'Shopify E-Commerce & Storefronts',
    description:
      'Conversion-focused Shopify and Shopify Plus storefronts built with Liquid templates, Shopify CLI, Theme App Extensions, Sections Everywhere, and Storefront/GraphQL APIs.',
    tags: ['Shopify', 'Liquid', 'Shopify CLI', 'Storefront API', 'CRO'],
  },
  {
    title: 'Headless CMS & API Architecture',
    description:
      'Decoupled publishing platforms connecting WordPress, Laravel, and third-party CRM/payment systems with lightning-fast Next.js interfaces via REST and GraphQL for sub-1s TTFB.',
    tags: ['Headless CMS', 'GraphQL', 'REST APIs', 'Webhooks', 'Payment Gateways'],
  },
  {
    title: 'Linux VPS Infrastructure & DevOps',
    description:
      'End-to-end Ubuntu/CentOS VPS provisioning, Nginx/Apache tuning, cPanel/WHM, Docker, SSL/DNS, and Git CI/CD pipelines maintaining 99.9% uptime SLAs.',
    tags: ['Linux VPS', 'Nginx / Apache', 'Docker', 'CI/CD', '99.9% Uptime'],
  },
  {
    title: 'Website Performance & Technical SEO',
    description:
      'Comprehensive Core Web Vitals (LCP, CLS, INP) optimization, schema markup, canonical tags, code splitting, and asset tuning consistently achieving 90+ Google PageSpeed scores.',
    tags: ['Core Web Vitals', '90+ PageSpeed', 'Technical SEO', 'Schema Markup'],
  },
  {
    title: 'UI/UX Design to Production Code',
    description:
      'Transforming Figma, Photoshop, and Illustrator prototypes into WCAG 2.1-compliant, pixel-perfect, cross-browser responsive interfaces in React and Tailwind CSS.',
    tags: ['Figma', 'WCAG 2.1', 'Tailwind CSS', 'Responsive', 'UI/UX'],
  },
  {
    title: 'AI-Assisted Rapid Engineering',
    description:
      'Leveraging Claude Code, Antigravity AI Editor, and structured prompt engineering to accelerate plugin scaffolding, code review, and feature delivery by up to 25%.',
    tags: ['Claude Code', 'Antigravity AI Editor', 'AI Workflows', 'Prompt Engineering'],
  },
];

