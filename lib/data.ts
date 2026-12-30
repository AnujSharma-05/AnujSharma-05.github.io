// Central content store. Update facts here — every section renders from this file.

export const siteUrl = "https://anujsharma-05.github.io";

export const profile = {
  name: "Anuj Sharma",
  location: "Gandhinagar, Gujarat, India",
  tagline: {
    lead: "Engineering",
    emphasis: "past the happy path.",
  },
  eyebrow: "ANUJ SHARMA · AI ENGINEERING & BACKEND SYSTEMS",
  summary:
    "I build retrieval platforms, AI infrastructure, and backend workflows—with attention to failure modes, tenant boundaries, and what it takes for a useful idea to hold up in production.",
  metaLine: "B.Tech Computer Engineering · PDEU '27 · Gandhinagar, India",
  portrait: {
    src: "/anuj-anirveda.webp",
    alt: "Anuj Sharma teaching an AI automation workshop at Tesseract.",
    caption: "Tesseract · n8n AI automation workshop",
  },
  email: "anujsharma181005@gmail.com",
  proof: {
    metric: "10M+",
    copy: "oceanographic measurements explored across 4,000+ Argo floats.",
    detail: "Globe payload reduced from 33,000 raw points to 300.",
  },
  links: {
    github: { href: "https://github.com/AnujSharma-05" },
    linkedin: { href: "https://www.linkedin.com/in/anuj-sharma-17a124275/" },
    resume: { href: "/Anuj-Sharma-Resume.pdf" },
  },
};

export const about = {
  short: `I'm a Computer Engineering student at PDEU, drawn to the work between a useful idea and a system people can rely on. I've worked on retrieval and AI infrastructure, asynchronous backend services, and product workflows. I tend to start with where things fail — stale data, blocked requests, unclear state — and work outward from there.`,
  long: `That has meant working on AI infrastructure at Jio Cortex AI, an order-management platform at Bridge India Exports, and a vernacular voice-AI venture at TatvamAI. I also build smaller experiments to test ideas rather than leave them at the diagram stage.`,
};

export const pillars = [
  {
    title: "Retrieval",
    description:
      "Tenant boundaries, reliable ingestion, historical versions, and checks against unsupported answers.",
  },
  {
    title: "Backend systems",
    description:
      "Async APIs, state transitions, and event-driven workflows that remain predictable under load.",
  },
  {
    title: "Data products",
    description:
      "Tools that help people explore complex datasets without needing to write a query first.",
  },
];

export const experience = [
  {
    org: "Jio Platforms Limited",
    role: "AI Engineering Intern, Jio Cortex AI",
    location: "Mumbai, India",
    dates: "May 2026 – Jul 2026",
    summary:
      "Worked on AI platform infrastructure, focusing on decoupled retrieval APIs, non-blocking document processing, and category-aware routing to improve the architecture and behavior of retrieval workflows.",
    bullets: [
      "Proposed a decoupled API architecture across retrieval, identity, and application services.",
      "Diagnosed event-loop starvation caused by synchronous document processing inside asynchronous FastAPI routes, and offloaded blocking workloads using BackgroundTasks and asyncio.to_thread to restore API responsiveness.",
      "Engineered category-aware routing to focus retrieval; the approach was escalated for senior engineering evaluation.",
    ],
    stack: ["FastAPI", "AsyncIO", "REST APIs", "Retrieval"],
  },
  {
    org: "Bridge India Exports",
    role: "Software Developer Intern",
    location: "Remote",
    dates: "Nov 2025 – Jan 2026",
    summary:
      "Built and deployed a full-stack B2B order-management platform, combining workflow-driven order processing, role-aware authentication, real-time per-order chat, and a production Linux deployment.",
    bullets: [
      "Architected a production full-stack B2B order-management application, delivering 30+ REST and WebSocket endpoints for authentication, orders, quotations, and internal communication workflows.",
      "Engineered a 10-stage order state machine with deterministic transitions, dynamic pricing, and immutable timelines, with server-side stage validation triggering timeline entries and email notifications.",
      "Implemented JWT authentication, Google OAuth 2.0, and role-based access control (RBAC); built per-order WebSocket chat with concurrent users, JWT-validated rooms, message persistence, and reconnect handling.",
      "Deployed the platform on a Linux VPS using Nginx, Gunicorn/Uvicorn, and Systemd.",
    ],
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "React", "WebSockets", "Nginx"],
  },
  {
    org: "TatvamAI",
    role: "Co-Founder",
    location: "Gandhinagar, India",
    dates: "Mar 2025 – Dec 2025",
    summary:
      "Helped build the product and technical plan for a vernacular voice-AI platform, connecting contributor submissions with asynchronous validation, review, evaluation, and reward workflows.",
    bullets: [
      "Led technological development and planning for a hardware-and-software vernacular voice platform.",
      "Defined architecture across contributor workflows, data ingestion, storage, evaluation, and downstream AI processing.",
      "Translated the product vision into an MVP, designing the contributor-to-reward workflow and asynchronous evaluation architecture from upload through validation, review, and reward issuance.",
      "Presented the product and business model to industry and startup leaders; won 1st place among 90+ teams at PDEU's Nirmaan 1.0 Business Plan Competition.",
    ],
    stack: ["Product Architecture", "MVP Design", "Async Workflows"],
  },
];

export type Project = {
  slug: string;
  title: string;
  context: string;
  tagline: string;
  highlight: string;
  problem: string;
  approach: string[];
  outcome: string[];
  stack: string[];
  featured?: boolean;
  flow?: string;
  flowLabel?: string;
  links: {
    github?: { href: string };
    demo?: { href: string };
    screenshots?: { label: string; href: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "vendly",
    title: "Vendly",
    context: "Individual project · Real-time auctions",
    tagline:
      "A multi-tenant auction platform that separates everyday management from live bidding.",
    highlight:
      "Conditional MongoDB writes accept a bid only if it still exceeds the current high bid.",
    problem:
      "Live auctions need to preserve a consistent highest bid while submissions arrive concurrently and the closing time approaches.",
    approach: [
      "Kept auction setup and management in REST endpoints, with Socket.IO rooms for live auction events and private user notifications.",
      "Used a conditional MongoDB findOneAndUpdate so a bid succeeds only while the item is live and the amount exceeds the current high bid.",
      "Added anti-sniping extensions, bidder cooldowns, authenticated rooms, reconnect synchronization, and controlled auction state transitions.",
    ],
    outcome: [
      "Atomic conditional updates avoid a separate read-check-write window for the highest-bid state.",
      "Late bids can extend the close time; server-managed states cover draft, scheduled, live, ended, and cancelled auctions.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    featured: true,
    flow:
      "REST auction management → authenticated Socket.IO rooms → conditional bid update → room-scoped state broadcast",
    flowLabel: "Live bid path",
    links: {
      github: {
        href: "https://github.com/AnujSharma-05/Vendly-Auction_Hosting_Platform",
      },
    },
  },
  {
    slug: "katrag",
    title: "KatRAG",
    context: "Retrieval infrastructure · Multi-tenant systems",
    tagline:
      "A retrieval platform built around reliable ingestion, historical context, tenant-scoped search, and grounded answers.",
    highlight:
      "Tenant isolation is enforced in authorization and vector search, not left to the interface.",
    problem:
      "A serious retrieval system must do more than find similar text. It needs to process updates reliably, preserve historical context, keep tenants isolated, and avoid returning confident-sounding answers that are not supported by the retrieved evidence.",
    approach: [
      "Transactional outbox and idempotent workers to make ingestion resilient to retries and partial failures.",
      "Append-only temporal versions so historical questions can be answered against the data valid at a requested point in time.",
      "Tenant scope enforced at authorization and vector search, not only in the UI — JWT-scoped authorization and Milvus scalar-filtered search, tested for zero cross-tenant leakage.",
      "Calibrated confidence gating and an NLI grounding check as guardrails against unsupported answers.",
    ],
    outcome: [
      "Fault-tolerant, multi-tenant retrieval architecture with event-driven ingestion.",
      "Tests designed to verify zero cross-tenant leakage.",
      "A confidence gate and grounding check that block unsupported answers before they reach the user.",
    ],
    stack: ["Go", "Python", "Kafka / Redpanda", "PostgreSQL", "Milvus", "OpenTelemetry", "Docker", "Kubernetes"],
    featured: true,
    flow: "Client / API → Auth + Tenant Scope → Ingestion API → PostgreSQL Outbox → Event Worker → Embeddings / Milvus → Retrieval + Grounding Checks → Answer",
    flowLabel: "Conceptual high-level flow",
    links: {
      github: { href: "https://github.com/AnujSharma-05/KatRAG" },
    },
  },
  {
    slug: "aquasphere",
    title: "AquaSphere",
    context: "FloatChat · Smart India Hackathon 2025 · Team contribution",
    tagline:
      "A conversational way to explore Argo float data through natural-language queries, maps, and charts.",
    highlight:
      "Reduced the globe payload from 33,000 raw points to 300 for smoother rendering.",
    problem:
      "Scientific datasets can be large and difficult to explore without domain knowledge, query-writing skills, or specialized tools. Sending too many raw data points to an interactive globe can also make the frontend slow or unwieldy.",
    approach: [
      "Contributed to AI/ML development and data-analysis algorithms on a team project.",
      "Integrated FastAPI workflows with CrewAI and Google Gemini to route natural-language requests into supported exploration tasks.",
      "Used ChromaDB and PostgreSQL within the retrieval and data architecture.",
      "Prepared a reduced point set for globe rendering instead of sending the full raw payload.",
    ],
    outcome: [
      "Explores 10M+ oceanographic measurements from 4,000+ Argo floats.",
      "Reduced globe-render data from 33,000 raw points to 300, roughly 99% fewer points.",
      "The documented contribution is AI/ML development and data-analysis algorithms; this was a team project.",
    ],
    stack: ["FastAPI", "CrewAI", "ChromaDB", "Google Gemini", "PostgreSQL"],
    flow: "Natural-language question → Agentic orchestration → Data / retrieval workflow → Relevant oceanographic results → Globe / chart visualization",
    flowLabel: "Simplified explanatory flow",
    featured: true,
    links: {
      github: { href: "https://github.com/VedeshP/float_chat_sih25" },
      demo: { href: "https://www.youtube.com/watch?v=jDuAMCDSW6E" },
    },
  },
  {
    slug: "medverify",
    title: "MedVerify",
    context: "IoT · Computer vision · Embedded systems",
    tagline:
      "An intelligent pill box that checks medication removal and alerts patients or caregivers to irregularities.",
    highlight:
      "It verifies pill removal from a compartment; it does not claim to confirm that medication was swallowed.",
    problem:
      "A reminder alone cannot tell whether the scheduled pills were removed in the expected quantity or from the correct compartment.",
    approach: [
      "Connected ESP32 hardware and a camera to a Flask medication workflow.",
      "Used calibrated reference images and image-area analysis to estimate pill counts, then checked for a stable scene across multiple readings.",
      "Handled missed windows, partial or excess removal, incorrect compartments, and camera or sheet displacement with device alerts and caregiver notifications.",
    ],
    outcome: [
      "Patient and caregiver workflows include bilingual notifications, medication schedules, dose history, and remote alerts.",
      "The documented automated test suite covers vision and medication workflows with 265 tests.",
      "The system observes removal from the pill box, not ingestion.",
    ],
    stack: ["Python", "Flask", "OpenCV", "ESP32", "Arduino", "C++"],
    links: {
      github: { href: "https://github.com/AnujSharma-05/Medvfy" },
    },
  },
  {
    slug: "green-hydrogen",
    title: "Green Hydrogen Feasibility Analyzer",
    context: "Team project · Hackout'25 winner",
    tagline:
      "A geospatial decision-support tool for evaluating green-hydrogen production sites across India.",
    highlight:
      "Ranks candidate locations across renewable power, market access, logistics, and local opportunity—with adjustable weights.",
    problem:
      "Choosing a production site means weighing renewable energy, industrial demand, transport links, and local incentives together rather than looking at a single map layer.",
    approach: [
      "Built a grid-based location scoring workflow with configurable weights for power proximity, market access, logistics, and opportunity.",
      "Used Haversine distance calculations and geographic data to score and rank candidate locations.",
      "Added AI-generated explanations and a Leaflet dashboard backed by Flask APIs and GeoJSON.",
    ],
    outcome: [
      "Returns high-scoring candidate cells and explains the factors behind each location's score.",
      "The team won Hackout'25.",
    ],
    stack: ["Python", "Flask", "NumPy", "SciPy", "Scikit-learn", "CrewAI", "Google Gemini", "React", "Leaflet"],
    flow: "Geospatial inputs → Weighted scoring → Candidate locations → AI-assisted explanation → Leaflet map",
    flowLabel: "Location evaluation",
    links: {
      github: {
        href: "https://github.com/AnujSharma-05/Placement-Ke-Pyaase-Hackout25",
      },
      screenshots: [
        {
          label: "Landing page",
          href: "https://github.com/AnujSharma-05/Placement-Ke-Pyaase-Hackout25/blob/main/landing_page.jpg",
        },
        {
          label: "Dashboard",
          href: "https://github.com/AnujSharma-05/Placement-Ke-Pyaase-Hackout25/blob/main/dashboard.jpg",
        },
      ],
    },
  },
  {
    slug: "heterobudget",
    title: "HeteroBudget",
    context: "Graph learning · Reproducible experiments",
    tagline:
      "A resumable experiment pipeline for testing weight tying in graph neural networks under heterophily.",
    highlight:
      "In preliminary runs, weight tying saved parameters but slightly lowered test scores; the result is reported with its limits.",
    problem:
      "Weight sharing can reduce model size, but its effect on graph learning depends on the dataset and model depth. A useful comparison needs repeatable runs and honest reporting when results are mixed.",
    approach: [
      "Built a config-driven, resumable pipeline for MLP, GCN, GraphSAGE, and tied or untied residual GCN models.",
      "Used validation-based model selection and ran 12 preliminary depth-4 experiments across Roman-Empire, Amazon-Ratings, and Minesweeper.",
      "Kept the initial comparison to one split and one seed per dataset, and recorded that limitation with the results.",
    ],
    outcome: [
      "Weight tying saved 12,480 parameters but slightly lowered test scores on all three preliminary runs.",
      "On Minesweeper, ROC-AUC was 0.906 tied versus 0.907 untied; generated raw-log tables, a parameter-performance plot, and a limitations report.",
    ],
    stack: ["Python", "PyTorch", "PyTorch Geometric"],
    links: {
      github: { href: "https://github.com/AnujSharma-05/Heterobudget" },
    },
  },
  {
    slug: "cyber-threat-monitor",
    title: "Global Cyber Threat Monitor",
    context: "Individual project · Threat intelligence",
    tagline:
      "A 3D globe that turns a public cyber-threat feed into geographically enriched, browser-updated activity.",
    highlight:
      "Attack origins are based on SANS ISC data; displayed destinations are simulated, not identified victims.",
    problem:
      "Threat feeds are difficult to interpret as raw IP addresses, while a map needs clear provenance and honest distinctions between observed and simulated data.",
    approach: [
      "Polled the SANS Internet Storm Center feed every 60 seconds and enriched attacking IP addresses with GeoIP coordinates.",
      "Broadcast refreshed updates to connected clients through Socket.IO.",
      "Rendered attack origins and animated vectors on an interactive Globe.gl visualization.",
    ],
    outcome: [
      "Combines scheduled data collection, location enrichment, and browser-facing WebSocket updates.",
      "Destination vectors are illustrative and do not represent actual identified victims.",
    ],
    stack: ["React", "Node.js", "Express", "Socket.IO", "GeoIP-Lite", "Globe.gl", "Three.js"],
    links: {
      github: { href: "https://github.com/AnujSharma-05/CyberThreatMap" },
      screenshots: [
        {
          label: "Threat map screenshot",
          href: "https://github.com/AnujSharma-05/CyberThreatMap/blob/main/screenshot.png",
        },
      ],
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const achievements = [
  {
    title: "Hackout'25 — Winner",
    org: "DA-IICT",
    description:
      "Built a data-driven platform for green-hydrogen infrastructure site optimization; won 1st place among ~100 campus-finalist teams, after an online elimination of 600+ registered teams.",
  },
  {
    title: "PDEU Nirmaan 1.0 — Winner",
    org: "Business Plan Competition",
    description:
      "1st place among 90+ teams with TatvamAI, presenting the product and business model to industry and startup leaders.",
  },
  {
    title: "Smart India Hackathon",
    org: "University-level shortlist",
    description:
      "University-level shortlisted for three consecutive years, in a field of 280+ teams.",
  },
  {
    title: "Workshop Instructor, Tesseract 2026",
    org: "n8n · AI automation",
    description:
      "Taught no-code AI automation with n8n, covering workflow nodes, connectors, webhooks, and practical AI-service orchestration.",
  },
  {
    title: "Technical Leadership",
    org: "PDEU",
    description:
      "Led MERN workshops for 100+ developers; contributed to the Anirveda PDEU website and to BREACH'25, The Fintech Hackathon (500+ participants).",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "SQL", "C++", "JavaScript", "Go"],
  },
  {
    group: "Frameworks & Async Systems",
    items: ["FastAPI", "Flask", "Node.js", "Express.js", "React.js", "REST APIs", "WebSockets", "AsyncIO"],
  },
  {
    group: "AI, Retrieval & Agentic Systems",
    items: [
      "Retrieval-Augmented Generation",
      "LangChain",
      "LangGraph",
      "Prompt Engineering",
      "NLI Grounding Checks",
      "Confidence Gating",
      "Agentic Pipelines (CrewAI)",
      "Vector Search",
    ],
  },
  {
    group: "Databases & Vector Stores",
    items: ["PostgreSQL", "MongoDB", "MySQL", "ChromaDB", "Milvus"],
  },
  {
    group: "Infrastructure & Security",
    items: [
      "JWT",
      "Google OAuth 2.0",
      "RBAC",
      "AWS",
      "Linux",
      "Nginx",
      "Gunicorn",
      "Docker",
      "Kubernetes",
      "Git",
      "OpenTelemetry",
      "Kafka / Redpanda",
    ],
  },
  {
    group: "Core CS & Engineering",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Complexity Analysis",
      "System Design",
      "Distributed Systems",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const education = {
  institution: "Pandit Deendayal Energy University (PDEU)",
  degree: "B.Tech in Computer Engineering",
  dates: "2023 – 2027",
  location: "Gandhinagar, Gujarat, India",
  cgpa: "9.29",
  description:
    "B.Tech in Computer Engineering at Pandit Deendayal Energy University, with a focus on building strong foundations in software engineering, computer science, and AI systems.",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Skills", href: "/#skills" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/#contact" },
];
