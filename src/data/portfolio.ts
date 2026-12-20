export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'blue' | 'purple' | 'emerald';
  items: SkillItem[];
}

export interface ExperienceProject {
  title: string;
  stack: string[];
  impact?: string;
  bullets: string[];
}

export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  projects?: ExperienceProject[];
  highlights?: string[];
}

export interface FeaturedProject {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  badge?: string;
  accent: 'cyan' | 'blue' | 'purple' | 'emerald';
  stack: string[];
  description: string;
  highlights: string[];
  architectureNote: string;
  screenshotLabel: string;
  /** Populate with live repository / demo URLs when available; omitted from UI if undefined */
  githubUrl?: string;
  demoUrl?: string;
}

export const personalInfo = {
  name: 'Aliza Asad',
  brandHandle: 'Aliza.Dev',
  title: 'Associate Software Engineer | Full-Stack MERN Developer',
  shortRole: 'Associate Software Engineer & Full-Stack MERN Developer',
  typedRoles: [
    'Associate Software Engineer',
    'Full-Stack MERN Developer',
    'Multi-Tenant SaaS Architect',
    'Enterprise API & Web3 Builder',
  ],
  tagline:
    'I build scalable web applications, intelligent digital solutions, and production-ready software experiences.',
  availabilityText: 'Open to Software Engineering Opportunities',
  location: 'Lahore, Pakistan',
  email: 'alizaasad445@gmail.com',
  phoneDisplay: '+92 327 1896513',
  phoneHref: '+923271896513',
  linkedinUrl: 'https://linkedin.com/in/aliza-asad-826598278/',
  /** Add your GitHub profile URL here when ready to expose the link across Hero & Footer */
  githubUrl: undefined as string | undefined,
  resumePath: '/Resume.pdf',
  resumeFilename: 'Aliza_Asad_Resume.pdf',
  portraitPath: '/picture.png',
  aboutParagraphs: [
    'Results-driven Software Engineer with 1+ year of industry experience building enterprise-grade web applications and reliable backend integrations. I specialize in the MERN stack and TypeScript, focusing on clean system architecture, data integrity, and measurable process automation.',
    'Currently serving as an Associate Software Engineer at InfoTech Group Private Limited in Lahore, I have engineered production systems spanning FBR e-invoicing via IRIS API standards, multi-tenant SaaS platforms with strict tenant isolation, end-to-end loan installment workflows, and membership portals serving 1,500+ organizations.',
    'I hold a BS in Computer Science from the University of Engineering and Technology (UET) Lahore (CGPA: 3.333 / 4.0), where I also designed and shipped a hybrid Ethereum/Solidity blockchain voting infrastructure supporting offline polling and tamper-proof on-chain tallying.',
  ],
  aboutHighlights: [
    { label: 'Industry Experience', value: '1+ Year', detail: 'Enterprise MERN & backend systems' },
    { label: 'Education', value: 'BS CS · UET Lahore', detail: 'Nov 2021 – May 2025 · CGPA 3.333 / 4.0' },
    { label: 'Core Focus', value: 'Scalable SaaS & APIs', detail: 'Multi-tenancy, RBAC & FBR IRIS' },
    { label: 'Web3 & Systems', value: 'Blockchain & OS', detail: 'Solidity smart contracts & C concurrency' },
  ],
  statsStrip: [
    { value: '1+ Yr', label: 'Industry Engineering Experience' },
    { value: '~70%', label: 'Manual FBR Invoice Work Reduced' },
    { value: '1,500+', label: 'PASHA Portal Members Served' },
    { value: '3.333', label: 'BS CS CGPA · UET Lahore' },
  ],
};

export const portalDirectories = [
  {
    code: '01. Background',
    title: 'About Me',
    description: 'Engineering philosophy, industry track record, UET Lahore foundation, and core system strengths.',
    to: '/about',
    icon: 'user',
  },
  {
    code: '02. Stack',
    title: 'Technical Skills',
    description: 'Frontend, Backend, Databases, Blockchain, Developer Tools, and architectural Core Concepts.',
    to: '/skills',
    icon: 'cpu',
  },
  {
    code: '03. Industry',
    title: 'Work Experience',
    description: 'Production enterprise platforms at InfoTech Group: FBR IRIS, WASL, PASHA Portal & MemberWyze.',
    to: '/experience',
    icon: 'briefcase',
  },
  {
    code: '04. Engineering',
    title: 'Featured Projects',
    description: 'NextGen Blockchain Voting, Digital Bazar C++ OOP, OS Simulator, Weather, TODO & Food Delivery.',
    to: '/projects',
    icon: 'rocket',
  },
  {
    code: '05. Academic',
    title: 'Education',
    description: 'Bachelor of Science in Computer Science at University of Engineering and Technology (UET), Lahore.',
    to: '/education',
    icon: 'graduation',
  },
  {
    code: '06. Connect',
    title: 'Get In Touch',
    description: 'Direct email, phone, LinkedIn, and accessible inquiry composer for engineering opportunities.',
    to: '/contact',
    icon: 'mail',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern component interfaces, type-safe UI engineering & responsive styling',
    accent: 'cyan',
    items: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'JavaScript (ES6+)', iconKey: 'js' },
      { name: 'TypeScript', iconKey: 'ts' },
      { name: 'HTML5', iconKey: 'html' },
      { name: 'CSS3', iconKey: 'css' },
      { name: 'TailwindCSS', iconKey: 'tailwind' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'RESTful service design, authentication, integrations & server automation',
    accent: 'blue',
    items: [
      { name: 'Node.js', iconKey: 'node' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'RESTful APIs', iconKey: 'api' },
      { name: 'Python', iconKey: 'python' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational & document data modeling, audit trails & multi-tenant schemas',
    accent: 'emerald',
    items: [
      { name: 'MongoDB', iconKey: 'mongo' },
      { name: 'SQL Server', iconKey: 'sql' },
      { name: 'Database Design & Management', iconKey: 'schema' },
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    subtitle: 'Decentralized smart contracts and Web3 frontend integration',
    accent: 'purple',
    items: [
      { name: 'Ethereum', iconKey: 'ethereum' },
      { name: 'Solidity Smart Contracts', iconKey: 'solidity' },
      { name: 'Web3.js', iconKey: 'web3' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, API verification, design prototyping & package workflows',
    accent: 'cyan',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Figma', iconKey: 'figma' },
      { name: 'Canva', iconKey: 'canva' },
      { name: 'MongoDB Compass', iconKey: 'compass' },
      { name: 'npm', iconKey: 'npm' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    subtitle: 'Foundational computer science and enterprise software architecture',
    accent: 'purple',
    items: [
      { name: 'Multi-tenant Architecture', iconKey: 'tenant' },
      { name: 'OOP', iconKey: 'oop' },
      { name: 'Data Structures & Algorithms', iconKey: 'dsa' },
      { name: 'Agile / Scrum', iconKey: 'agile' },
    ],
  },
];

export const experienceTimeline: ExperienceRole[] = [
  {
    id: 'infotech-ase',
    role: 'Associate Software Engineer',
    company: 'InfoTech Group Private Limited',
    period: 'Sep 2025 – Present',
    location: 'Lahore, Pakistan',
    type: 'Full-Time · Production Systems',
    summary:
      'Engineering enterprise-grade full-stack applications, multi-tenant SaaS architecture, and compliance-critical backend API integrations.',
    projects: [
      {
        title: 'FBR Integration',
        stack: ['Node.js', 'Express.js', 'REST API', 'SQL Server'],
        impact: '~70% reduction in manual processing',
        bullets: [
          'Engineered FBR e-invoicing integration via IRIS API standards — automating tax invoice generation and real-time submission, reducing manual processing by ~70%.',
          'Built error-handling and retry logic with SQL Server audit trail, ensuring zero data loss and reliable tax compliance.',
        ],
      },
      {
        title: 'WASL – Loan Installment System',
        stack: ['MERN Stack', 'JWT', 'PDF Generation', 'Payments API'],
        impact: 'End-to-end KYC, RBAC & bulk Excel onboarding',
        bullets: [
          'Built end-to-end loan platform for FoodPanda riders, Yango drivers, and retail customers — covering OTP signup, CNIC verification, KYC, and loan agreement lifecycle.',
          'Implemented installment calculator and dynamic PDF generation for agreements and payment slips.',
          'Engineered Admin Panel with loan approval workflow, RBAC, 3 agreement templates, and bulk client upload via Excel.',
        ],
      },
      {
        title: 'PASHA Membership Portal',
        stack: ['React.js', 'Node.js', 'MongoDB'],
        impact: '1,500+ member organizations',
        bullets: [
          'Developed membership registration, renewal workflows, and a searchable member directory for 1,500+ Pakistan software industry members.',
          'Integrated automated email notifications for renewal deadlines and application status updates, reducing manual administrative overhead.',
        ],
      },
      {
        title: 'MemberWyze – Multi-Tenant SaaS',
        stack: ['MERN Stack', 'Multi-Tenancy', 'RBAC'],
        impact: 'Zero cross-tenant data leakage',
        bullets: [
          'Architected multi-tenant platform with full data isolation, dynamic RBAC, and configurable onboarding flows serving multiple client organizations.',
          'Designed tenant-aware MongoDB schema ensuring zero cross-tenant data leakage with customizable roles and membership forms per tenant.',
        ],
      },
    ],
  },
  {
    id: 'infotech-intern',
    role: 'MERN Stack Development Intern',
    company: 'InfoTech Group Private Limited',
    period: 'Jul 2024 – Aug 2024',
    location: 'Lahore, Pakistan',
    type: 'Internship · Agile Engineering',
    summary:
      'Contributed directly to live production MERN codebases while collaborating in sprint cycles and engineering reviews.',
    highlights: [
      'Developed full-stack features and RESTful APIs on live production projects using the MERN stack within an agile team.',
      'Participated in code reviews, debugging, and testing cycles; managed version control via Git/GitHub using sprint methodologies.',
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'nextgen-voting',
    slug: 'nextgen-blockchain-voting',
    category: 'Blockchain & Civic Tech',
    title: 'NextGen Blockchain Voting Platform',
    subtitle: 'Hybrid Offline-Capable & On-Chain Election Infrastructure',
    badge: 'Flagship Project · 90% Integrity Gain',
    accent: 'purple',
    stack: ['Python', 'React.js', 'MongoDB', 'Ethereum', 'Solidity', 'Web3.js'],
    description:
      'Hybrid blockchain voting platform designed for the Pakistan Election Commission, pairing offline vote casting at polling stations with secure on-chain aggregation and real-time constituency reporting.',
    highlights: [
      'Designed and shipped a hybrid blockchain voting platform enabling offline vote casting at polling stations with secure on-chain aggregation.',
      'Implemented Solidity smart contracts for tamper-proof result storage, improving election result integrity and transparency by 90%.',
      'Built a Web3.0 React.js frontend for real-time result display and constituency-level (Halka) reporting.',
    ],
    architectureNote:
      'Polling Station Client -> Local MongoDB Buffer -> Python Aggregation Bridge -> Ethereum Solidity Contract -> Web3.js React Dashboard',
    screenshotLabel: 'Halka Constituency Tally & Smart Contract Ledger View',
  },
  {
    id: 'digital-bazar',
    slug: 'digital-bazar-marketplace',
    category: 'Systems & OOP Design',
    title: 'Digital Bazar – Marketplace Application',
    subtitle: 'Buy, Sell & Rent Commerce Engine in Modern C++',
    badge: 'OOP Design Patterns',
    accent: 'blue',
    stack: ['C++', 'OOP'],
    description:
      'Full-featured digital marketplace supporting buying, selling, and renting workflows, structured with object-oriented design patterns for extensibility and code reuse.',
    highlights: [
      'Engineered buy, sell, and rent transaction flows with clean separation of listing, inventory, and user roles.',
      'Applied object-oriented programming principles and design patterns for long-term maintainability and code reuse.',
    ],
    architectureNote: 'Polymorphic Listing Hierarchy · Encapsulated Transaction State · Modular C++ Services',
    screenshotLabel: 'Marketplace Listing & Transaction Workflow Preview',
  },
  {
    id: 'os-simulator',
    slug: 'operating-system-simulator',
    category: 'Operating Systems & Concurrency',
    title: 'Operating System Simulator',
    subtitle: 'Concurrent Multithreaded Kernel Task Scheduler on Ubuntu',
    badge: '15 Process Types · Deadlock Safe',
    accent: 'emerald',
    stack: ['C', 'Ubuntu'],
    description:
      'Low-level concurrent operating system simulator modeling execution across 15 distinct process types with POSIX multithreading, mutex synchronization, and deadlock prevention.',
    highlights: [
      'Simulated concurrent OS task execution across 15 process types on Ubuntu.',
      'Implemented multithreading, mutex locks, and deadlock prevention strategies to protect shared system resources.',
    ],
    architectureNote: 'POSIX Threads (pthreads) · Mutex Resource Locking · Deadlock Prevention Scheduler',
    screenshotLabel: 'Process Queue, Thread Locks & Execution Console',
  },
  {
    id: 'weather-app',
    slug: 'weather-application',
    category: 'Frontend API Integration',
    title: 'Weather Application',
    subtitle: 'Real-Time Meteorological Dashboard via OpenWeatherMap',
    accent: 'cyan',
    stack: ['React.js', 'JavaScript', 'OpenWeatherMap API'],
    description:
      'Real-time weather application consuming OpenWeatherMap API to surface current atmospheric conditions and multi-day forecasts with location-driven UI updates.',
    highlights: [
      'Integrated live OpenWeatherMap API endpoints for current weather metrics and forecast data.',
      'Delivered dynamic UI updates responding cleanly to searched and selected locations.',
    ],
    architectureNote: 'React State Management -> Async OpenWeatherMap Fetch -> Dynamic Forecast Cards',
    screenshotLabel: 'Live Conditions & Multi-Day Forecast Interface',
  },
  {
    id: 'todo-app',
    slug: 'fullstack-todo-application',
    category: 'Full-Stack Web App',
    title: 'Full-Stack TODO Application',
    subtitle: 'Authenticated Task Management with Persistent Storage',
    accent: 'blue',
    stack: ['Node.js', 'MongoDB'],
    description:
      'Full-stack task management application supporting authenticated user sessions, full CRUD task workflows, and persistent document storage in MongoDB.',
    highlights: [
      'Built complete Create, Read, Update, and Delete task workflows backed by MongoDB.',
      'Implemented user authentication for isolated, persistent personal task workspaces.',
    ],
    architectureNote: 'Auth Middleware -> Node.js REST Endpoints -> MongoDB Persistent Collections',
    screenshotLabel: 'Authenticated Task Workspace & Status Board',
  },
  {
    id: 'food-delivery',
    slug: 'food-delivery-application',
    category: 'MERN E-Commerce',
    title: 'Food Delivery Application',
    subtitle: 'End-to-End Restaurant Ordering & Tracking Platform',
    accent: 'purple',
    stack: ['MERN Stack'],
    description:
      'Full-stack food ordering platform featuring restaurant discovery listings, interactive cart management, and live order tracking built with MongoDB, Express, React, and Node.js.',
    highlights: [
      'Implemented browsable restaurant and menu listings with responsive cart state management.',
      'Built order placement and status tracking workflows across the MERN stack.',
    ],
    architectureNote: 'React Menu & Cart UI -> Express Order API -> MongoDB Order & Restaurant Models',
    screenshotLabel: 'Restaurant Discovery, Cart Drawer & Order Tracker',
  },
];

export const educationInfo = {
  institution: 'University of Engineering and Technology (UET), Lahore',
  shortName: 'UET Lahore',
  degree: 'Bachelor of Science in Computer Science (BS CS)',
  period: 'November 2021 – May 2025',
  location: 'Lahore, Pakistan',
  cgpa: '3.333 / 4.0',
  focusAreas: [
    'Object-Oriented Programming & Design Patterns',
    'Data Structures & Algorithms',
    'Operating Systems & Concurrent Programming',
    'Database Design & Management',
    'Web Engineering & Blockchain Systems',
  ],
};
