export type ProjectCategory = "all" | "fullstack-devops" | "ai-signal" | "systems";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  period: string;
  org: string;
  summary: string;
  architectureHighlights: string[];
  stack: string[];
  badge?: string;
  liveUrl?: string;
  repoUrl?: string;
  interactiveLab?:
    | "cafochino-arch"
    | "omerta-agents"
    | "jet-engine-rul"
    | "dastgah-spectrogram"
    | "social-commerce-parser";
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  track: "industry" | "research" | "teaching" | "leadership";
  bullets: string[];
}

export interface TechGroup {
  id: string;
  label: string;
  summary: string;
  items: string[];
}

export interface ReferenceItem {
  name: string;
  title: string;
  affiliation: string;
  contact?: string;
  linkedin?: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const PROFILE = {
  name: "Ali Taherzadeh",
  handle: "alithz.dev",
  roleRotator: [
    "Full-Stack & DevOps Team Lead",
    "AI Engineer (ML/RL, CV, NLP, Speech & Agents)",
    "Systems Architect & CS Teaching Assistant",
  ],
  headlineBio:
    "Computer Science undergraduate at Shahid Beheshti University bridging Clean Architecture backend engineering, Docker/Nginx cloud ownership, and applied AI across ML/RL, Computer Vision, NLP, Speech Processing, and Agentic RAG systems.",
  motto: "Comprehensiveness is the enemy of comprehensibility.",
  mottoAuthor: "Martin Fowler",
  location: "Tehran, Iran",
  email: "alithz.pro@gmail.com",
  phone: "+98 910 201 4128",
  github: "https://github.com/alithz-pro",
  linkedin: "https://www.linkedin.com/in/alithz",
  telegram: "https://t.me/alithz-pro",
  cvHref: `${BASE_PATH}/Ali_Taherzadeh_CV.pdf`,
  education: {
    university: "Shahid Beheshti University",
    degree: "B.Sc. in Computer Science",
    period: "Sep 2023 – Jun 2027 (Expected)",
    gpa: "17.80 / 20.00",
    highSchool: "Salam Iranzamin High School · GPA 19.73 / 20.00 (Top 5 of Cohort)",
    ielts: "IELTS Academic 7.5 (CEFR C1)",
    mft: "MFT Technical Software Engineering Program — C# (100/100), ASP.NET (100/100), SQL Server (90/100)",
  },
};

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: "cafochino",
    title: "Cafochino",
    subtitle: "Full-Stack Social Cafe-Discovery & AI Platform",
    category: "fullstack-devops",
    period: "May 2026 – Present",
    org: "Noavaran Hoosh Beheshti (SBU Science & Tech Park)",
    badge: "Production · Team Lead",
    liveUrl: "https://cafochino.com",
    interactiveLab: "cafochino-arch",
    summary:
      "Serving as Technical Team Lead, Full-Stack Developer, DevOps Owner, and AI Engineer for a live social cafe-discovery platform. Built production features with Django, React, and PostgreSQL while owning containerized deployment and applied RAG/recommendation workflows.",
    architectureHighlights: [
      "End-to-end Docker containerization, Nginx reverse-proxy routing, CI/CD pipelines, and Cloudflare DNS/CDN management.",
      "Engineered CookieBot (standalone FastAPI SSE assistant querying 1,381 live cafés with PyJWT verification and priority-failover LLMs) and Cafochino Describer (guardrailed PostgreSQL batch/HTTP brand rewriter backed by 183 tests).",
      "Technical leadership across architecture reviews, deployment discipline, and full-stack feature delivery.",
    ],
    stack: ["Django", "React", "PostgreSQL", "Docker", "Nginx", "CI/CD", "Cloudflare", "FastAPI", "LLM"],
  },
  {
    id: "omerta",
    title: "OMERTA",
    subtitle: "10-Seat Multi-Agent AI Mafia & Theory-of-Mind Research Testbed",
    category: "ai-signal",
    period: "2026 – Present",
    org: "SBU Computational Intelligence Project (Instructors: Dr. S. R. Kheradpisheh & M. Vazan)",
    badge: "Multi-Agent AI · ToM Testbed",
    interactiveLab: "omerta-agents",
    summary:
      "Developing a 10-seat Mafia game and research testbed for language-model agents reasoning under hidden information, pairing a playable bilingual (Persian/English) web demo for 0–4 human players with experiments on belief calibration and second-order Theory of Mind.",
    architectureHighlights: [
      "Deterministic finite-state engine with allowlisted PrivateGameView projections, SQLite replay, and live WebSocket seat/spectator synchronization.",
      "Pydantic v2 agent turn pipeline modeling private inner reasoning, bounded suspicion updates, contradiction detection, voting affinity, and Top-K second-order Theory of Mind.",
    ],
    stack: ["Multi-Agent AI", "Theory of Mind", "FastAPI", "Next.js", "WebSockets", "Pydantic v2", "SQLite", "LLMs"],
  },
  {
    id: "picko",
    title: "Picko",
    subtitle: "Agentic E-Commerce & MCP Shopping Mission Orchestrator (v0.3.1)",
    category: "ai-signal",
    period: "Dec 2026 – Present",
    org: "Personal Agentic AI Product (v0.3.1 Implemented)",
    badge: "Agentic AI · MCP · v0.3.1",
    summary:
      "Building an unbiased, mission-driven agentic shopping assistant for Persian e-commerce. Orchestrates multi-source product research, inflation-aware price diagnostics, multi-store cart optimization, and OTP-gated checkout preparation via Model Context Protocol (MCP) adapters and LLMs.",
    architectureHighlights: [
      "Stateful LangGraph Supervisor Graph with AsyncPostgresSaver checkpoints and parallel fan-out across Persian review media (Zoomit, Digiato, Mobile.ir), price/macro feeds (Torob, Digikala, TGJU), BNPL (Technolife), and used markets (Divar).",
      "Anti-lock-in FastMCP / uvx Adapter Layer with Redis TTL caching, circuit breakers, deterministic Python Universal Cart Optimizer, AES-256-GCM session vault, and OTP & CheckoutMandate human gates.",
      "Verified full-stack monorepo (FastAPI + RTL Next.js App Router + OpenAPI TypeScript contract sync) backed by 233 API tests (30 golden eval scenarios, strict mypy/ruff) and 85 Vitest web tests.",
    ],
    stack: ["LangGraph", "MCP", "FastMCP", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Next.js", "LLMs"],
  },
  {
    id: "jet-engine-hospital",
    title: "Jet Engine Hospital",
    subtitle: "Predictive Maintenance & Early-Warning ML System",
    category: "ai-signal",
    period: "2025 – 2026",
    org: "Independent ML Engineering · NASA C-MAPSS",
    badge: "Conformal Prediction",
    repoUrl: "https://github.com/alithz-pro/Jet-Engine-Hospital",
    interactiveLab: "jet-engine-rul",
    summary:
      "Multi-task early-warning predictive maintenance system trained on NASA's C-MAPSS turbofan engine degradation dataset, unifying Remaining Useful Life (RUL) regression, failure-horizon classification, and unsupervised anomaly detection.",
    architectureHighlights: [
      "Strictly causal, leakage-free feature engineering pipeline preserving temporal integrity across fleet cycles.",
      "Calibrated Conformal Prediction intervals producing an auditable operational decision policy: CONTINUE / INSPECT / STOP.",
      "Interactive diagnostic telemetry dashboard served via Streamlit for rapid maintenance triage.",
    ],
    stack: ["Python", "scikit-learn", "Multi-Task ML", "Conformal Prediction", "Anomaly Detection", "Streamlit"],
  },
  {
    id: "github-duplicate-issue-finder",
    title: "GitHub Duplicate Issue Finder",
    subtitle: "NLP Semantic Search, BM25 & Hybrid RRF CLI",
    category: "ai-signal",
    period: "Dec 2026",
    org: "Open-Source NLP / IR Tooling",
    badge: "NLP · Hybrid Retrieval",
    repoUrl: "https://github.com/alithz-pro/github-duplicate-issue-finder",
    summary:
      "Built a Python 3.13 CLI retrieving duplicate earlier bug reports from local GitHub issue snapshots using lexical BM25, a quantized CPU ONNX sentence encoder (BGE-small-en-v1.5-onnx-Q), and Hybrid Reciprocal Rank Fusion (RRF) with strict temporal cutoff replay.",
    architectureHighlights: [
      "Offline-capable CPU semantic pipeline embedding issue titles and bodies with BGE-small (~66 MB ONNX) alongside BM25 and Hybrid RRF fusion.",
      "Benchmarked on 32,828 VS Code issues (GitBugs corpus, held-out duplicate queries): semantic search reached 0.3539 MRR at 128.6 ms median warm latency (vs. 0.3334 MRR / 1,505.3 ms BM25; 0.3499 MRR Hybrid RRF; Recall@5 2/6).",
    ],
    stack: ["Python", "NLP", "ONNX Runtime", "BGE-small", "BM25", "Hybrid RRF", "uv", "pytest", "ruff"],
  },
  {
    id: "dastgah-music-ai",
    title: "Iranian Classical Dastgah AI",
    subtitle: "Audio Signal Processing & Acoustic Classification Research",
    category: "ai-signal",
    period: "2026 – Present",
    org: "Cyberspace Research Institute, SBU (Supervisor: Dr. Shima Tabibian)",
    badge: "Journal Manuscript in Prep",
    interactiveLab: "dastgah-spectrogram",
    summary:
      "Ongoing signal processing and machine learning research at Shahid Beheshti University's Cyberspace Research Institute focused on automatic recognition of Iranian classical music Dastgahs directly from recorded audio.",
    architectureHighlights: [
      "Acoustic feature extraction pipeline capturing microtonal pitch contours, spectral envelopes, and modal interval distributions.",
      "Supervised classification benchmarking and rigorous evaluation across recorded classical performances.",
      "Co-authoring ongoing 2026 journal manuscript: 'Automatic Recognition of Iranian Classical Music Dastgahs from Recorded Audio'.",
    ],
    stack: ["Signal Processing", "PyTorch", "Audio ML", "Spectral Analysis", "Python", "MATLAB"],
  },
  {
    id: "social-commerce-mvp",
    title: "Social-Commerce Storefront Builder",
    subtitle: "LLM-Powered Catalog Extractor & Marketplace MVP",
    category: "fullstack-devops",
    period: "Jan 2026 – Mar 2026",
    org: "Noavaran Hoosh Beheshti (SBU Science & Tech Park)",
    badge: "AI-Driven MVP",
    interactiveLab: "social-commerce-parser",
    summary:
      "API- and LLM-driven storefront builder and marketplace aggregator that transforms unstructured Instagram pages and Telegram channels into structured online storefronts in minutes.",
    architectureHighlights: [
      "Automated LLM extraction pipeline normalizing unstructured social posts (prices, variants, descriptions) alongside manual inventory.",
      "Multi-tenant storefront provisioning paired with unified marketplace aggregation in Django, React, and PostgreSQL.",
    ],
    stack: ["Django", "React", "PostgreSQL", "LLM APIs", "REST API"],
  },
  {
    id: "clean-arch-platforms",
    title: "Clean Architecture & DDD Suite",
    subtitle: "Travel Agency Platform, Online Shop & Rahkaar-JobBoard",
    category: "fullstack-devops",
    period: "2025",
    org: "Production & Academic Engineering",
    badge: "Clean Architecture · DDD",
    repoUrl: "https://github.com/alithz-pro/AlibabaClone-Backend",
    summary:
      "Three full-stack web platforms demonstrating strict separation of concerns, Domain-Driven Design (DDD), JWT authentication, and polyglot backend fluency across ASP.NET Core, Django, and FastAPI.",
    architectureHighlights: [
      "Travel Agency Management (AlibabaClone): ASP.NET Core, EF Core, SQL Server, React, TypeScript, Zustand, JWT, and Tailwind CSS.",
      "Online Shop Platform: Django REST API + React following Clean Architecture and DDD principles.",
      "Rahkaar-JobBoard: FastAPI backend + PostgreSQL relational schema + React frontend + Telegram Bot integration.",
    ],
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "FastAPI", "Django", "React", "TypeScript", "Zustand", "JWT"],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: "YouTube-Clone Desktop",
    stack: "Java · JavaFX · PostgreSQL · OOP",
    year: "2024",
    award: "2nd Place Project Award (SBU)",
    repoUrl: "https://github.com/alithz-pro/Youtube-Clone",
    note: "Full-featured desktop media client backed by PostgreSQL relational storage.",
  },
  {
    title: "Tetris-Clone CLI",
    stack: "C++ · Terminal UI",
    year: "2023",
    award: "2nd Place Project Award (SBU)",
    repoUrl: "https://github.com/alithz-pro/Tetris-Clone",
    note: "Real-time terminal Tetris engine awarded 2nd Place among all course projects.",
  },
  {
    title: "Reddit-Clone CLI",
    stack: "Java · OOP",
    year: "2024",
    repoUrl: "https://github.com/alithz-pro/Reddit-Clone_CLI",
    note: "Modular command-line discussion platform applying clean object-oriented design.",
  },
  {
    title: "Rubik Search",
    stack: "Python · HTML · Heuristic & Genetic Search",
    year: "2026",
    repoUrl: "https://github.com/alithz-pro/Rubik-Search",
    note: "SBU AI coursework exploring uninformed, informed heuristic, local, and Genetic Algorithm search on the Rubik's Cube.",
  },
  {
    title: "Simple Online Shop Web API",
    stack: "C# · .NET · Code-First EF · Swagger",
    year: "2022",
    repoUrl: "https://github.com/alithz-pro/OnlineShop-DotNet",
    note: "Repository, Factory, Unit of Work, and DDD patterns with OpenAPI documentation.",
  },
  {
    title: "2048 Console Engine",
    stack: "C++ · Terminal UI",
    year: "2023",
    repoUrl: "https://github.com/alithz-pro/2048",
    note: "Customizable command-line 2048 puzzle built as a first-semester Basic Programming mini project.",
  },
];

export const EXPERIENCE_TRACKS: ExperienceItem[] = [
  {
    id: "cafochino-lead",
    role: "Technical Team Lead, Full-Stack, DevOps & AI Engineer",
    org: "Cafochino · Noavaran Hoosh Beheshti (Senior Lead: Dr. Saeed Reza Kheradpisheh)",
    period: "May 2026 – Present",
    track: "industry",
    bullets: [
      "Worked under senior technical leadership of Dr. Saeed Reza Kheradpisheh (CEO & SBU Assoc. Prof.), leading production Django + React + PostgreSQL engineering.",
      "Owned Docker, Nginx reverse proxy, CI/CD, Linux servers, and Cloudflare DNS/CDN.",
      "Built CookieBot (FastAPI live café assistant) and Cafochino Describer (guardrailed LLM pipeline), plus RAG/recommender workflows.",
    ],
  },
  {
    id: "music-ai-researcher",
    role: "Audio Signal Processing & Music AI Researcher",
    org: "Cyberspace Research Institute, SBU",
    period: "2026 – Present",
    track: "research",
    bullets: [
      "Collaborating with Dr. Shima Tabibian on ML pipelines for Iranian classical Dastgah recognition.",
      "Co-authoring an ongoing 2026 journal manuscript on acoustic feature extraction and evaluation.",
    ],
  },
  {
    id: "ai-systems-researcher",
    role: "AI Systems Researcher — RAG, Chatbots & Recommenders",
    org: "Noavaran Hoosh Beheshti (SBU Tech Park)",
    period: "2026 – Present",
    track: "research",
    bullets: [
      "Conducting applied research on modern RAG architectures, vector retrieval, and next-gen recommender systems.",
      "Mentoring junior engineers and interns as Technical Mentor (Oct 2026 – Present) via code reviews and architecture guidance.",
    ],
  },
  {
    id: "sbu-ta",
    role: "University Teaching Assistant (6 Appointments)",
    org: "Faculty of Computer Science & Engineering, SBU",
    period: "Sep 2024 – Jul 2026",
    track: "teaching",
    bullets: [
      "Basics of Theory of Computation & Data Structures and Algorithms (Dr. Ali Katanforoush).",
      "Fundamentals of Computer Systems (Dr. Shima Tabibian) & Basics of Logic and Set Theory (Dr. Hadi Farahani).",
      "Basic Programming in C++ & Advanced Programming in Java (Dr. Saeed Reza Kheradpisheh).",
    ],
  },
  {
    id: "pardazeh-graphics",
    role: "General Council, Graphics Lead & Editor-in-Chief",
    org: "CS Student Association, SBU · Pardazeh Magazine",
    period: "Jul 2024 – Jul 2026",
    track: "leadership",
    bullets: [
      "Editor-in-Chief of Pardazeh Student Magazine (Issue #18 + 2–3 special issues) and Graphics Team Lead.",
      "Designed visual branding, event posters, and podcast covers; organized a 30-attendee Scrum course.",
      "Awarded SBU Certificate of Appreciation for leadership across graphics, magazine, and scientific activities.",
    ],
  },
];

export const TECH_MATRIX: TechGroup[] = [
  {
    id: "languages",
    label: "Languages",
    summary: "Typed systems, backend services, and numerical ML computing.",
    items: ["C#", "Python", "TypeScript", "JavaScript", "C++", "Java", "SQL"],
  },
  {
    id: "backend-arch",
    label: "Backend & Architecture",
    summary: "Clean Architecture, Domain-Driven Design, and production APIs.",
    items: [
      "ASP.NET Core",
      "Entity Framework Core",
      "Django",
      "FastAPI",
      "React",
      "Next.js",
      "Zustand",
      "Tailwind CSS",
      "Clean Architecture",
      "DDD",
      "Repository / Unit of Work",
      "JWT & Swagger",
    ],
  },
  {
    id: "ai-signal",
    label: "AI, ML & Signal Processing",
    summary: "From multi-agent workflows and RAG retrieval to acoustic feature extraction.",
    items: [
      "Multi-Agent AI Systems",
      "Agentic Workflows",
      "LangGraph",
      "MCP (Model Context Protocol)",
      "RAG & Vector DBs",
      "pgvector",
      "LLM Integration",
      "BM25 & Hybrid Retrieval (RRF)",
      "ONNX Runtime",
      "Recommender Systems",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Conformal Prediction",
      "OpenCV",
      "Computer Vision & NLP",
      "Audio Signal Processing",
      "MATLAB",
    ],
  },
  {
    id: "devops-infra",
    label: "DevOps, Cloud & Data",
    summary: "Self-owned production pipelines, reverse proxies, and edge routing.",
    items: [
      "Docker",
      "Nginx",
      "GitHub Actions CI/CD",
      "Linux Server Admin",
      "Cloudflare DNS/CDN",
      "PostgreSQL",
      "SQL Server",
      "SQLite",
    ],
  },
  {
    id: "design-media",
    label: "Design & Editorial",
    summary: "Print, motion graphics, and UI craft informing frontend engineering.",
    items: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "After Effects",
      "Premiere Pro",
      "InDesign",
      "3D WebGL / Shaders",
    ],
  },
];

export const VISUAL_CRAFT_ARTIFACTS = [
  {
    id: "pardazeh-18",
    title: "Pardazeh Issue #18",
    role: "Editor-in-Chief & Art Direction",
    medium: "InDesign · Illustrator",
    year: "2025",
    accent: "#38bdf8",
    summary: "Editorial layout, typography system, and cover direction for SBU CS Student Association's flagship magazine.",
  },
  {
    id: "freshman-special",
    title: "Freshman Orientation Issue",
    role: "Editorial & Visual Lead",
    medium: "InDesign · Photoshop",
    year: "2024",
    accent: "#818cf8",
    summary: "Curated handbook introducing incoming Computer Science students to labs, coursework, and technical tracks.",
  },
  {
    id: "scrum-cohort",
    title: "Agile & Scrum Workshop",
    role: "Organizer & Identity Design",
    medium: "Illustrator · Event Ops",
    year: "Dec 2025",
    accent: "#c084fc",
    summary: "30-attendee certified Scrum workshop—syllabus coordination, speaker sourcing, and promotional visual suite.",
  },
  {
    id: "cs-podcast",
    title: "CS Association Podcast",
    role: "Ideation & Cover Art",
    medium: "Photoshop · After Effects",
    year: "2024–2025",
    accent: "#22c55e",
    summary: "Episode visual identity, motion bumpers, and acoustic waveform motif design.",
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: "Dr. Saeed Reza Kheradpisheh",
    title: "Associate Professor, Dept. of Computer Science",
    affiliation: "Shahid Beheshti University & CEO at Noavaran Hoosh Beheshti",
    contact: "s_kheradpisheh@sbu.ac.ir",
  },
  {
    name: "Dr. Shima Tabibian",
    title: "Associate Professor, Cyberspace Research Institute",
    affiliation: "Shahid Beheshti University (Research Supervisor)",
    contact: "sh_tabibian@sbu.ac.ir",
  },
  {
    name: "Dr. Masoud Hajarian",
    title: "Associate Professor, Dept. of Applied Mathematics",
    affiliation: "Shahid Beheshti University",
    contact: "m_hajarian@sbu.ac.ir",
  },
  {
    name: "Eng. Ali Mohammad Bahmanyar",
    title: "Senior Software Architect & Master Trainer",
    affiliation: "Tehran Institute of Technology (MFT ICT)",
    contact: "bahmanyar.a.m@gmail.com",
    linkedin: "https://www.linkedin.com/in/ali-mohammad-bahmanyar-614570119/",
  },
];
