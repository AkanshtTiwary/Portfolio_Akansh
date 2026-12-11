export interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'gateway' | 'service' | 'queue' | 'data' | 'ai';
}

export interface DiagramEdge {
  from: string;
  to: string;
  label: string;
}

export interface CaseStudySection {
  title: string;
  points: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Distributed Systems' | 'Financial Backend' | 'AI & Microservices' | 'Full-Stack & AI';
  timeline: string;
  featured: boolean;
  repoUrl: string;
  liveUrl?: string;
  screenshots?: ProjectScreenshot[];
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  highlights: string[];
  diagram: {
    title: string;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  deepDive: CaseStudySection[];
  outcomes: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
  linkedProjects: { title: string; slug: string }[];
}

export interface TimelineItem {
  id: string;
  kind: 'education' | 'leadership' | 'milestone';
  title: string;
  organization: string;
  location?: string;
  period: string;
  details: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyNote?: string;
}

export interface SupportingProject {
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROFILE = {
  name: 'Akansh Tiwary',
  wordmark: 'AKANSH.TIWARY',
  role: 'Backend, Full-Stack & AI Engineer',
  subRole: 'Distributed Systems • APIs • Applied AI',
  location: 'India',
  status: 'Final-year B.Tech CSE • Open to Backend, Full-Stack & AI Roles',
  email: 'akanshtiwary2k05@gmail.com',
  github: 'https://github.com/AkanshtTiwary',
  linkedin: 'https://www.linkedin.com/in/akansh-tiwary2526',
  headline: 'Engineering reliable backends & AI systems.',
  heroIntro:
    'Final-year CS engineer building microservices, ACID financial ledgers, and grounded LLM systems that solve real problems.',
  about: {
    lead: 'Build systems that hold up in production.',
    paragraphs: [
      'I focus on the engineering layer where correctness matters most: microservice isolation over RabbitMQ (ServiQ), atomic double-entry transactions in MongoDB (Backend Ledger), and hybrid deterministic + LLM pipelines (1MinSpeaker).',
      'Currently exploring multi-agent orchestration with LangChain & LangGraph while interviewing for Backend, Full-Stack, and AI Engineering roles.',
    ],
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    category: 'Backend',
    description: 'REST APIs, microservices, API gateways, RBAC, and ACID data modeling.',
    items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB', 'Redis', 'RabbitMQ', 'BullMQ', 'JWT & RBAC'],
    linkedProjects: [
      { title: 'ServiQ', slug: 'serviq' },
      { title: 'Backend Ledger', slug: 'backend-ledger' },
      { title: '1MinSpeaker', slug: '1minspeaker' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Type-safe React interfaces connected cleanly to backend APIs.',
    items: ['TypeScript', 'JavaScript', 'React.js', 'Tailwind CSS', 'HTML5 / CSS3'],
    linkedProjects: [
      { title: 'ServiQ', slug: 'serviq' },
      { title: 'FreakyTravellers', slug: 'freakytravellers' },
    ],
  },
  {
    id: 'ai',
    category: 'AI',
    description: 'Deterministic evaluation paired with structured LLM and agentic workflows.',
    items: ['LangChain', 'Multi-Agent Systems', 'Multi-LLM Orchestration', 'LangGraph (familiar)', 'Anthropic Claude', 'Deepgram Nova-2'],
    linkedProjects: [
      { title: '1MinSpeaker', slug: '1minspeaker' },
      { title: 'ServiQ', slug: 'serviq' },
    ],
  },
  {
    id: 'devops',
    category: 'DevOps',
    description: 'Containerized services, CI/CD pipelines, and core systems fundamentals.',
    items: ['Docker', 'Jenkins', 'Git & GitHub', 'Postman', 'Vercel / Netlify', 'C++ / C'],
    linkedProjects: [
      { title: 'ServiQ', slug: 'serviq' },
      { title: 'FreakyTravellers', slug: 'freakytravellers' },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'serviq',
    title: 'ServiQ — Local Services Marketplace',
    subtitle: 'Event-driven 9-microservice platform with API Gateway, RBAC, and real-time sentiment analysis',
    category: 'Distributed Systems',
    timeline: "Dec' 2026",
    featured: true,
    repoUrl: 'https://github.com/AkanshtTiwary/ServiQ-Local-Services-Marketplace',
    summary:
      'On-demand local services marketplace architected as 9 independently deployable microservices backed by 3 isolated MongoDB databases and RabbitMQ asynchronous messaging.',
    problem:
      'Monolithic marketplace backends quickly tangle customer bookings, worker dispatch, notifications, and admin moderation—creating single points of failure and tight coupling across teams.',
    solution:
      'Decomposed the platform into 9 isolated TypeScript/Node.js microservices behind a centralized API Gateway, communicating asynchronously via RabbitMQ and enforcing strict Database-per-Service boundaries.',
    contribution:
      'Architected the 9-service topology, centralized API Gateway, 80+ RBAC-protected REST endpoints, RabbitMQ event flows, and the LangChain review sentiment pipeline.',
    stack: [
      'TypeScript',
      'Node.js',
      'Express.js',
      'React.js',
      'MongoDB',
      'RabbitMQ',
      'JWT & RBAC',
      'LangChain',
      'Nodemailer',
      'Docker',
    ],
    highlights: [
      '9 independently deployable microservices across 3 isolated MongoDB databases',
      '80+ RESTful API endpoints with TypeScript, JWT, and 3-role RBAC (Customer, Worker, Admin)',
      'RabbitMQ event-driven coordination for booking state changes and email notifications',
      'LangChain sentiment analysis pipeline flagging negative reviews in real time for admins',
    ],
    diagram: {
      title: 'ServiQ Microservice & Event-Driven Topology',
      nodes: [
        { id: 'client', label: 'React Client', sublabel: 'Customer / Worker / Admin', layer: 'client' },
        { id: 'gateway', label: 'API Gateway', sublabel: 'JWT Auth + Routing', layer: 'gateway' },
        { id: 'services', label: '9 Microservices', sublabel: '80+ TypeScript REST Endpoints', layer: 'service' },
        { id: 'mq', label: 'RabbitMQ Bus', sublabel: 'Booking & Notification Events', layer: 'queue' },
        { id: 'db', label: '3 Isolated MongoDBs', sublabel: 'Database-per-Service', layer: 'data' },
        { id: 'ai', label: 'LangChain Pipeline', sublabel: 'Real-Time Review Sentiment', layer: 'ai' },
      ],
      edges: [
        { from: 'client', to: 'gateway', label: 'HTTPS / JWT' },
        { from: 'gateway', to: 'services', label: 'RBAC Routing' },
        { from: 'services', to: 'db', label: 'Isolated Reads/Writes' },
        { from: 'services', to: 'mq', label: 'Publish Events' },
        { from: 'mq', to: 'ai', label: 'Review Stream' },
      ],
    },
    deepDive: [
      {
        title: 'API Architecture & Centralized Gateway',
        points: [
          'Designed a centralized API Gateway to handle JWT verification, request routing, and cross-service orchestration across 9 microservices.',
          'Implemented 80+ TypeScript RESTful endpoints with Role-Based Access Control (RBAC) separating Customer, Worker, and Administrator capabilities.',
        ],
      },
      {
        title: 'Data Isolation & Event-Driven Messaging',
        points: [
          'Applied the Database-per-Service pattern across 3 isolated MongoDB databases so services never reach directly into another domain’s collections.',
          'Used RabbitMQ for asynchronous booking events, notification triggers (Nodemailer), and decoupled inter-service state updates.',
        ],
      },
      {
        title: 'Applied AI — Review Sentiment Pipeline',
        points: [
          'Integrated a LangChain-based sentiment analysis pipeline to evaluate incoming service reviews and flag negative feedback for administrators in real time.',
          'Containerized services with Docker to keep local development and deployment environments consistent across all 9 modules.',
        ],
      },
    ],
    outcomes: [
      'Clean service isolation across 9 deployable units with zero direct cross-database coupling.',
      'Unified entry point reducing client complexity across 80+ domain endpoints.',
    ],
  },
  {
    slug: 'backend-ledger',
    title: 'Backend Ledger — Double-Entry Accounting API',
    subtitle: 'ACID-compliant financial transfer engine with idempotency keys and derived ledger balances',
    category: 'Financial Backend',
    timeline: "Dec' 2026",
    featured: true,
    repoUrl: 'https://github.com/AkanshtTiwary/Backend-Ledger',
    summary:
      'A double-entry accounting REST API where every transfer atomically records paired debit and credit entries inside MongoDB transactions and enforces idempotent retries.',
    problem:
      'Naive balance updates (incrementing/decrementing a number field) risk race conditions, partial writes on crash, and duplicate debits when clients retry timed-out requests.',
    solution:
      'Implemented an immutable double-entry ledger where balances are computed from ledger history via MongoDB aggregation pipelines, transfers commit atomically inside ACID transactions, and unique idempotency keys prevent duplicate postings.',
    contribution:
      'Designed the ledger data model, atomic transaction flow, aggregation-based balance checks, idempotency middleware, and JWT auth with token revocation.',
    stack: ['Node.js', 'Express.js', 'JavaScript', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Nodemailer'],
    highlights: [
      'Double-entry model: every transfer writes an equal debit and credit entry atomically',
      'MongoDB ACID transactions commit ledger entries and transfer status together',
      'Idempotency key enforcement returns recorded results on retry without double-charging',
      'Balances derived directly from ledger history via MongoDB aggregation pipeline',
    ],
    diagram: {
      title: 'Atomic Idempotent Transfer Lifecycle',
      nodes: [
        { id: 'req', label: 'POST /transfers', sublabel: 'JWT + Idempotency-Key', layer: 'client' },
        { id: 'idem', label: 'Idempotency Check', sublabel: 'Return cached result if seen', layer: 'gateway' },
        { id: 'agg', label: 'Balance Aggregation', sublabel: 'Sum credits − debits', layer: 'service' },
        { id: 'tx', label: 'MongoDB Transaction', sublabel: 'Debit + Credit + Status', layer: 'data' },
      ],
      edges: [
        { from: 'req', to: 'idem', label: 'Verify Key' },
        { from: 'idem', to: 'agg', label: 'New Key' },
        { from: 'agg', to: 'tx', label: 'Sufficient Funds' },
      ],
    },
    deepDive: [
      {
        title: 'Double-Entry Consistency & ACID Transactions',
        points: [
          'Every transfer creates two linked ledger entries—a debit on the sender account and an equal credit on the recipient account—inside a single MongoDB transaction.',
          'Transfer status transitions and ledger writes succeed or roll back together, eliminating half-completed transfers.',
        ],
      },
      {
        title: 'Derived Balances & Idempotent Retries',
        points: [
          'Account balances are never stored as mutable counters; instead, a MongoDB aggregation pipeline computes available funds from verified ledger entries before any transfer proceeds.',
          'Each transfer request carries a unique idempotency key; retrying a completed request returns the original recorded response without posting a second debit.',
        ],
      },
      {
        title: 'Authentication & System Authorization',
        points: [
          'Built 8 REST endpoints covering user auth, account management, and transfers with bcrypt password hashing and JWT authentication.',
          'Implemented explicit token revocation on logout and dedicated system-user authorization for initial account funding.',
        ],
      },
    ],
    outcomes: [
      'Zero double-debit risk under network retries via deterministic idempotency key handling.',
      'Full audit trail by construction—every rupee/unit is traceable to paired debit/credit records.',
    ],
  },
  {
    slug: '1minspeaker',
    title: '1MinSpeaker — AI English Speaking Coach',
    subtitle: 'FastAPI + Deepgram Nova-2 + Claude pipeline combining deterministic speech metrics with structured LLM coaching',
    category: 'AI & Microservices',
    timeline: '2026',
    featured: true,
    repoUrl: 'https://github.com/AkanshtTiwary/1MinSpeaker',
    summary:
      'An IELTS-style speaking practice app that records 60–120s audio, transcribes with Deepgram Nova-2, computes deterministic delivery metrics in Python, and generates strict-JSON coaching via Anthropic Claude.',
    problem:
      'Purely LLM-based speaking coaches hallucinate pacing or filler-word counts because language models cannot accurately measure audio timing from raw text alone.',
    solution:
      'Separated measurement from coaching: Deepgram Nova-2 preserves word timestamps and filler words, Python computes deterministic WPM and filler metrics, and Claude produces strict JSON feedback.',
    contribution:
      'Built the FastAPI backend, SQLAlchemy/SQLite persistence, Deepgram integration, deterministic metric engine, and Claude structured-output prompt pipeline.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Deepgram Nova-2', 'Anthropic Claude'],
    highlights: [
      'Browser audio capture -> FastAPI upload -> Deepgram Nova-2 word-timestamp transcription',
      'Deterministic Python delivery metrics (WPM, filler words, duration) before LLM call',
      'Strict JSON coaching feedback via Anthropic Claude API persisted in SQLite',
    ],
    diagram: {
      title: 'Hybrid Deterministic + LLM Coaching Pipeline',
      nodes: [
        { id: 'audio', label: 'Browser Audio', sublabel: '60–120s Capture', layer: 'client' },
        { id: 'api', label: 'FastAPI Backend', sublabel: 'Upload & Orchestration', layer: 'gateway' },
        { id: 'dg', label: 'Deepgram Nova-2', sublabel: 'Timestamps + Fillers', layer: 'ai' },
        { id: 'py', label: 'Python Metrics', sublabel: 'WPM & Pauses', layer: 'service' },
        { id: 'claude', label: 'Anthropic Claude', sublabel: 'Strict JSON Feedback', layer: 'ai' },
        { id: 'sqlite', label: 'SQLite', sublabel: 'Attempt History', layer: 'data' },
      ],
      edges: [
        { from: 'audio', to: 'api', label: 'Audio' },
        { from: 'api', to: 'dg', label: 'Transcribe' },
        { from: 'dg', to: 'py', label: 'Words' },
        { from: 'py', to: 'claude', label: 'Metrics' },
        { from: 'claude', to: 'sqlite', label: 'Save' },
      ],
    },
    deepDive: [
      {
        title: 'AI Pipeline & Deterministic Grounding',
        points: [
          'Deepgram Nova-2 retains filler words and exact word-level timestamps so Python computes speaking rate (WPM) and filler density deterministically before calling Claude.',
          'Enforced strict JSON coaching responses from Claude for predictable rubric rendering.',
        ],
      },
    ],
    outcomes: [
      'Eliminated LLM metric hallucination by grounding coaching feedback in deterministic Python calculations.',
    ],
  },
  {
    slug: 'freakytravellers',
    title: 'FreakyTravellers — AI Budget Trip Planner',
    subtitle: 'Microservices-based travel & budget optimizer with API Gateway, Auth/OTP, AI itinerary generation, and live Vercel deployment',
    category: 'AI & Microservices',
    timeline: '2025',
    featured: false,
    repoUrl: 'https://github.com/AkanshtTiwary/FreakyTravellers',
    liveUrl: 'https://freaky-travellers.vercel.app',
    screenshots: [
      {
        src: '/freaky-hero.jpg',
        alt: 'FreakyTravellers live trip planner hero and search interface',
        caption: 'Live Hero & Trip Search (From, To, Budget, Travelers, Days) — freaky-travellers.vercel.app',
      },
      {
        src: '/freaky-features.png',
        alt: 'FreakyTravellers budget optimization and transport features grid',
        caption: 'Budget Optimization, Cheapest Transport & Smart Suggestions UI',
      },
    ],
    summary:
      'Refactored from a monolith into a Dockerized microservices travel platform combining an API Gateway, Auth Service (JWT, OTP, Google OAuth), AI-powered Travel Service, and Train Service.',
    problem:
      'Planning multi-day trips on a strict budget requires balancing transport costs, stay options, and itineraries—and monolithic backends make transport/auth scaling harder.',
    solution:
      'Split the platform into dedicated microservices behind an API Gateway (Port 5000): Auth Service (JWT + OTP + Google OAuth), Travel Service (AI itinerary & budget allocation), and Train Service.',
    contribution:
      'Architected the microservices refactor, API Gateway routing, Auth/OTP/OAuth flows, AI itinerary & budget optimizer, Docker Compose setup, and live Vercel frontend.',
    stack: ['JavaScript', 'React', 'Node.js', 'Express', 'Microservices', 'JWT & Google OAuth', 'Docker', 'Vercel'],
    highlights: [
      'API Gateway (Port 5000) with health monitoring, service discovery, and request routing',
      'Auth Service with JWT, OTP verification, Google OAuth, and password reset',
      'AI-powered Travel Service for budget allocation, itinerary generation & Train Service search',
      'Deployed live on Vercel with Tier-1 city budget optimization and transport matching',
    ],
    diagram: {
      title: 'FreakyTravellers Microservices Architecture',
      nodes: [
        { id: 'client', label: 'React Client', sublabel: 'Budget Search & 25+ Cities', layer: 'client' },
        { id: 'gw', label: 'API Gateway', sublabel: 'Port 5000 • Routing & Health', layer: 'gateway' },
        { id: 'auth', label: 'Auth Service', sublabel: 'Port 5001 • JWT, OTP & OAuth', layer: 'service' },
        { id: 'travel', label: 'Travel + AI Service', sublabel: 'Port 5002 • Itinerary & Budget', layer: 'ai' },
        { id: 'train', label: 'Train Service', sublabel: 'Port 5003 • Transport Search', layer: 'service' },
      ],
      edges: [
        { from: 'client', to: 'gw', label: 'HTTPS' },
        { from: 'gw', to: 'auth', label: 'Verify JWT/OAuth' },
        { from: 'gw', to: 'travel', label: 'Optimize Budget' },
        { from: 'gw', to: 'train', label: 'Transport Query' },
      ],
    },
    deepDive: [
      {
        title: 'Monolith-to-Microservices Refactor',
        points: [
          'Separated client-facing routing into a central API Gateway (Port 5000) with service discovery and health monitoring.',
          'Isolated Auth (Port 5001), Travel & AI planning (Port 5002), and Train search (Port 5003) with Docker Compose orchestration.',
        ],
      },
      {
        title: 'Budget Optimization & Auth Flows',
        points: [
          'Implemented JWT authentication, OTP verification, and Google OAuth in the Auth Service.',
          'Built budget-first itinerary generation that allocates transport and trip costs without rejecting tight-budget queries.',
        ],
      },
    ],
    outcomes: [
      'Deployed live at freaky-travellers.vercel.app with interactive trip search across 25 destinations.',
      'Documented full microservices topology and Docker environment configuration in MICROSERVICES.md.',
    ],
  },
  {
    slug: 'edvora',
    title: 'Edvora — Full-Stack EdTech Platform',
    subtitle: 'Course creation, consumption, ratings, and an integrated AI-powered virtual teacher',
    category: 'Full-Stack & AI',
    timeline: '2025',
    featured: true,
    repoUrl: 'https://github.com/AkanshtTiwary/Edvora',
    liveUrl: 'https://edvora-beryl.vercel.app',
    summary:
      'A full-stack EdTech platform combining a React/Tailwind frontend, Node.js/Express backend, and MongoDB database to support instructors, students, course ratings, and an AI virtual teacher.',
    problem:
      'Learners on self-paced course platforms often get stuck between video lessons without immediate clarification, while instructors need structured tools to publish and manage modules.',
    solution:
      'Built separate Student and Instructor workflows backed by Express REST APIs and MongoDB, paired with an AI-powered virtual teacher to assist learners in context.',
    contribution:
      'Implemented full-stack React views, Express/MongoDB backend routes, role-separated authentication, and the deployed production build on Vercel.',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'AI Virtual Teacher', 'Vercel'],
    highlights: [
      'Role-based Student & Instructor flows with seeded demo accounts',
      'Full course creation, media consumption, and rating workflows',
      'Integrated AI-powered virtual teacher for interactive student support',
      'Live production deployment accessible on Vercel',
    ],
    diagram: {
      title: 'Edvora Full-Stack Architecture',
      nodes: [
        { id: 'ui', label: 'React + Tailwind UI', sublabel: 'Student & Instructor Portals', layer: 'client' },
        { id: 'api', label: 'Express REST API', sublabel: 'Auth, Courses, Ratings', layer: 'service' },
        { id: 'db', label: 'MongoDB', sublabel: 'Users, Courses, Progress', layer: 'data' },
        { id: 'vt', label: 'AI Virtual Teacher', sublabel: 'In-Context Q&A Support', layer: 'ai' },
      ],
      edges: [
        { from: 'ui', to: 'api', label: 'REST / JSON' },
        { from: 'api', to: 'db', label: 'Mongoose ODM' },
        { from: 'ui', to: 'vt', label: 'Student Queries' },
      ],
    },
    deepDive: [
      {
        title: 'Full-Stack Architecture & Role Workflows',
        points: [
          'Separated Instructor course-authoring capabilities from Student consumption and rating flows.',
          'Documented database schema and live demo credentials in the repository so reviewers can test both roles immediately.',
        ],
      },
    ],
    outcomes: [
      'Deployed live on Vercel with working Instructor and Student demo flows.',
    ],
  },
];

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    title: 'RAG PDF Question-Answering Chatbot',
    description:
      'Retrieval-Augmented Generation chatbot for querying uploaded PDF documents with grounded context retrieval.',
    stack: ['JavaScript', 'RAG', 'Generative AI'],
    repoUrl: 'https://github.com/AkanshtTiwary/RAG-Based-Mini-PDF-Question-Answering-Chatbot',
  },
  {
    title: '1MinSpeaker — AI Speaking Coach',
    description:
      'FastAPI + Deepgram Nova-2 + Anthropic Claude coaching pipeline combining deterministic Python speech metrics with strict JSON feedback.',
    stack: ['Python', 'FastAPI', 'Deepgram', 'Claude'],
    repoUrl: 'https://github.com/AkanshtTiwary/1MinSpeaker',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'lpu',
    kind: 'education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    period: "Aug' 2023 – Present",
    details: [
      'Current CGPA: 7.54 — Final-year undergraduate specializing in backend systems, databases, and applied AI.',
    ],
  },
  {
    id: 'hackwithvertos',
    kind: 'leadership',
    title: 'Event Lead — HackWithVertos (36-Hour Hackathon)',
    organization: 'Lovely Professional University',
    period: '2025',
    details: [
      'Led end-to-end planning, coordination, and execution of a 36-hour hackathon hosting 700+ active developers.',
      'Managed logistics, mentor/judging coordination, and participant experience under real-time event constraints.',
    ],
  },
  {
    id: 'leetcode',
    kind: 'milestone',
    title: '200+ Algorithmic Problems Solved',
    organization: 'LeetCode & NeetCode (C++)',
    period: 'Ongoing',
    details: [
      'Consistent practice across trees, graphs, dynamic programming, sliding window, and concurrency-friendly data structures.',
    ],
  },
  {
    id: 'schooling',
    kind: 'education',
    title: 'Intermediate (XII, PCM — 75.2%) & Matriculation (X — 90.04%)',
    organization: 'GGPS Public School, Bokaro & Ramkrishna Vivekananda Vidyamandir, Deoghar',
    period: "2019 – May' 2022",
    details: [
      'Completed secondary and higher secondary education in Jharkhand with Physics, Chemistry, and Mathematics.',
    ],
  },
];

export const LANGUAGES: { name: string; level?: string }[] = [
  { name: 'English' },
  { name: 'Hindi' },
  { name: 'German', level: 'A2' },
];

export const CERTIFICATES: Certificate[] = [
  {
    title: 'Cloud Computing (Elite — 12-Week Course)',
    issuer: 'NPTEL — IIT Kharagpur',
    date: 'Jul–Oct 2025',
    credentialId: 'NPTEL25CS107S1358700348',
    verifyNote: 'Consolidated Score: 60%',
  },
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle University',
    date: 'May 2026 – May 2028',
    credentialId: '328046136OCI25DCFA',
  },
  {
    title: 'ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM',
    issuer: 'Infosys Springboard',
    date: 'Sep 2025',
    verifyNote: 'Verified via Infosys OnWingspan',
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    date: 'Sep 2024',
  },
];
