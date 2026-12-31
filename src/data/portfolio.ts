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
  category: 'Maintained copy' | 'Full-stack' | 'Applied AI';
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
  role: 'Backend & Full-Stack Developer',
  subRole: 'Distributed Systems • APIs • Applied AI',
  location: 'India',
  status: 'Final-year B.Tech CSE • Open to Backend and Full-Stack Roles',
  email: 'akanshtiwary2k05@gmail.com',
  github: 'https://github.com/AkanshtTiwary',
  linkedin: 'https://www.linkedin.com/in/akansh-tiwary2526',
  headline: 'Building APIs and the apps that use them.',
  heroIntro:
    'I’m a final-year CSE student at Lovely Professional University. My projects include a budget trip planner and a speaking coach that measures pace and pauses.',
  about: {
    lead: 'How I approach backend work',
    paragraphs: [
      'I like tracing a request from the browser to the database. In FreakyTravellers, that means following a budget from a search form through the planning API to a saved trip.',
      'I’m looking for backend and full-stack roles where I can work on APIs, data models and asynchronous jobs.',
    ],
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    category: 'Backend',
    description: 'REST APIs, microservices, API gateways, RBAC, and database models.',
    items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB', 'Redis', 'RabbitMQ', 'JWT & RBAC'],
    linkedProjects: [
      { title: 'ServiQ', slug: 'serviq' },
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
    description: 'Measuring speech delivery and generating written feedback.',
    items: ['Anthropic Claude', 'Deepgram Nova-2'],
    linkedProjects: [
      { title: '1MinSpeaker', slug: '1minspeaker' },
    ],
  },
  {
    id: 'devops',
    category: 'DevOps',
    description: 'Local environments, source control and deployment tools.',
    items: ['Docker', 'Git & GitHub', 'Postman', 'Vercel', 'C++ / C'],
    linkedProjects: [
      { title: 'FreakyTravellers', slug: 'freakytravellers' },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    "slug": "freakytravellers",
    "title": "FreakyTravellers · Budget trip planner",
    "subtitle": "Compare fare estimates, request a budget-based itinerary and save plans for later.",
    "category": "Full-stack",
    "timeline": "Project notes",
    "featured": true,
    "repoUrl": "https://github.com/AkanshtTiwary/FreakyTravellers",
    "summary": "Compare fare estimates, request a budget-based itinerary and save plans for later.",
    "problem": "Transport costs can change how much a traveller has left for meals and accommodation.",
    "solution": "The Next.js form sends trip details to Express. The planner allocates spending across categories and can request itinerary suggestions from an external provider.",
    "contribution": "I work on the trip planning flow. The railway parser adapts AniCrad’s indian-rail-api.",
    "stack": [
      "Next.js",
      "Express",
      "MongoDB",
      "Razorpay"
    ],
    "highlights": [
      "POST /api/travel/plan accepts a source, destination and budget.",
      "Saved trip history requires a signed-in user.",
      "The payment controller has separate order creation and verification handlers."
    ],
    "diagram": {
      "title": "Request flow",
      "nodes": [
        {
          "id": "step0",
          "label": "Search",
          "sublabel": "Trip details",
          "layer": "client"
        },
        {
          "id": "step1",
          "label": "Express",
          "sublabel": "Validate inputs",
          "layer": "gateway"
        },
        {
          "id": "step2",
          "label": "Planner",
          "sublabel": "Allocate budget",
          "layer": "service"
        },
        {
          "id": "step3",
          "label": "MongoDB",
          "sublabel": "Save a plan",
          "layer": "data"
        }
      ],
      "edges": [
        {
          "label": "Validate inputs",
          "from": "step0",
          "to": "step1"
        },
        {
          "label": "Allocate budget",
          "from": "step1",
          "to": "step2"
        },
        {
          "label": "Save a plan",
          "from": "step2",
          "to": "step3"
        }
      ]
    },
    "deepDive": [
      {
        "title": "Implementation details",
        "points": [
          "POST /api/travel/plan accepts a source, destination and budget.",
          "Saved trip history requires a signed-in user.",
          "The payment controller has separate order creation and verification handlers."
        ]
      }
    ],
    "outcomes": [
      "The main API is in server/. Several experimental services still return placeholder responses.",
      "The hosted demo is paused. See the repository for local setup."
    ],
    "screenshots": [
      {
        "src": "/freaky-hero.jpg",
        "alt": "Trip budget input form",
        "caption": "Search by origin, destination, budget and travel dates"
      },
      {
        "src": "/freaky-features.png",
        "alt": "Budget and transport feature cards",
        "caption": "The trip planner’s feature overview"
      }
    ]
  },
  {
    "slug": "1minspeaker",
    "title": "1MinSpeaker · English speaking coach",
    "subtitle": "Record a response and review pace, pauses and filler words alongside written feedback.",
    "category": "Applied AI",
    "timeline": "Project notes",
    "featured": true,
    "repoUrl": "https://github.com/AkanshtTiwary/1MinSpeaker",
    "summary": "Record a response and review pace, pauses and filler words alongside written feedback.",
    "problem": "Learners need to know where they paused and how often they repeated phrases.",
    "solution": "FastAPI accepts audio. Deepgram supplies word timings, Python calculates delivery metrics and Claude generates feedback.",
    "contribution": "I separated timing calculations from written feedback so I can test the metrics on fixed transcripts.",
    "stack": [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Deepgram",
      "Claude"
    ],
    "highlights": [
      "The metrics module handles empty transcripts, repeated phrases and pauses.",
      "The API stores attempts so a learner can revisit a recording’s feedback."
    ],
    "diagram": {
      "title": "Request flow",
      "nodes": [
        {
          "id": "step0",
          "label": "Browser",
          "sublabel": "Audio response",
          "layer": "client"
        },
        {
          "id": "step1",
          "label": "FastAPI",
          "sublabel": "Receive audio",
          "layer": "gateway"
        },
        {
          "id": "step2",
          "label": "Deepgram",
          "sublabel": "Transcribe",
          "layer": "ai"
        },
        {
          "id": "step3",
          "label": "Python",
          "sublabel": "Measure pace",
          "layer": "service"
        },
        {
          "id": "step4",
          "label": "Claude",
          "sublabel": "Draft feedback",
          "layer": "ai"
        },
        {
          "id": "step5",
          "label": "SQLite",
          "sublabel": "Save attempt",
          "layer": "data"
        }
      ],
      "edges": [
        {
          "label": "Receive audio",
          "from": "step0",
          "to": "step1"
        },
        {
          "label": "Transcribe",
          "from": "step1",
          "to": "step2"
        },
        {
          "label": "Measure pace",
          "from": "step2",
          "to": "step3"
        },
        {
          "label": "Draft feedback",
          "from": "step3",
          "to": "step4"
        },
        {
          "label": "Save attempt",
          "from": "step4",
          "to": "step5"
        }
      ]
    },
    "deepDive": [
      {
        "title": "Implementation details",
        "points": [
          "The metrics module handles empty transcripts, repeated phrases and pauses.",
          "The API stores attempts so a learner can revisit a recording’s feedback."
        ]
      }
    ],
    "outcomes": [
      "Mock mode supplies sample responses without provider keys. Live feedback requires provider access."
    ]
  },
  {
    "slug": "serviq",
    "title": "ServiQ · Local services marketplace",
    "subtitle": "Created by AryanCodeWizard. I maintain a copy and document how its TypeScript services work together.",
    "category": "Maintained copy",
    "timeline": "Project notes",
    "featured": true,
    "repoUrl": "https://github.com/AkanshtTiwary/ServiQ-Local-Services-Marketplace",
    "summary": "Created by AryanCodeWizard. I maintain a copy and document how its TypeScript services work together.",
    "problem": "A customer needs to verify their email while the application handles delivery separately.",
    "solution": "The authentication service stores a short-lived code in Redis and publishes a message. A separate consumer sends the email.",
    "contribution": "My changes cover setup guides, environment templates, build cleanup and configuration safeguards. AryanCodeWizard authored the marketplace.",
    "stack": [
      "TypeScript",
      "Express",
      "RabbitMQ",
      "Redis",
      "MongoDB",
      "React"
    ],
    "highlights": [
      "The gateway also routes authenticated profile and booking requests.",
      "The mail consumer acknowledges the queued message after sending."
    ],
    "diagram": {
      "title": "Request flow",
      "nodes": [
        {
          "id": "step0",
          "label": "Gateway",
          "sublabel": "Request a code",
          "layer": "gateway"
        },
        {
          "id": "step1",
          "label": "Auth",
          "sublabel": "Cache code in Redis",
          "layer": "service"
        },
        {
          "id": "step2",
          "label": "RabbitMQ",
          "sublabel": "Queue message",
          "layer": "queue"
        },
        {
          "id": "step3",
          "label": "Mail",
          "sublabel": "Send email",
          "layer": "service"
        }
      ],
      "edges": [
        {
          "label": "Cache code in Redis",
          "from": "step0",
          "to": "step1"
        },
        {
          "label": "Queue message",
          "from": "step1",
          "to": "step2"
        },
        {
          "label": "Send email",
          "from": "step2",
          "to": "step3"
        }
      ]
    },
    "deepDive": [
      {
        "title": "Implementation details",
        "points": [
          "The gateway also routes authenticated profile and booking requests.",
          "The mail consumer acknowledges the queued message after sending."
        ]
      }
    ],
    "outcomes": [
      "The local setup needs MongoDB, Redis, RabbitMQ and a development mailbox."
    ]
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
    title: 'Algorithm practice',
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
