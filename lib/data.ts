// Central content store. Update facts here — every section renders from this file.

export const siteUrl = "https://anujsharma-05.github.io";

export const profile = {
  name: "Anuj Sharma",
  location: "Gandhinagar, Gujarat, India",
  tagline: {
    lead: "I like the part",
    emphasis: "where the system has to work.",
  },
  eyebrow: "ANUJ SHARMA · COMPUTER ENGINEERING, PDEU",
  summary:
    "I'm a Computer Engineering student at PDEU. I build backend systems and retrieval workflows, and care about what happens after the happy path.",
  metaLine: "B.Tech Computer Engineering · Gandhinagar, India",
  email: "anujsharma181005@gmail.com",
  proof: {
    metric: "10M+",
    copy: "oceanographic measurements explored through FloatChat.",
    detail: "A 99% smaller point payload made the globe view practical to use.",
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
  tagline: string;
  problem: string;
  approach: string[];
  outcome: string[];
  stack: string[];
  flow?: string;
  flowLabel?: string;
  links: { github?: { href: string }; demo?: { href: string } };
};

export const projects: Project[] = [
  {
    slug: "heterobudget",
    title: "HeteroBudget",
    tagline:
      "A resumable experiment pipeline for testing weight tying in graph neural networks under heterophily.",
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
    slug: "katrag",
    title: "KatRAG",
    tagline:
      "Fault-Tolerant Multi-Tenant Retrieval Platform — a retrieval platform built around reliable ingestion, historical versioning, tenant-scoped search, and grounded answer generation.",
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
    flow: "Client / API → Auth + Tenant Scope → Ingestion API → PostgreSQL Outbox → Event Worker → Embeddings / Milvus → Retrieval + Grounding Checks → Answer",
    flowLabel: "Conceptual high-level flow",
    links: {
      github: { href: "https://github.com/AnujSharma-05/KatRAG" },
    },
  },
  {
    slug: "floatchat",
    title: "FloatChat",
    tagline:
      "Smart India Hackathon 2025 — a natural-language interface for exploring millions of oceanographic measurements from thousands of Argo floats.",
    problem:
      "Scientific datasets can be large and difficult to explore without domain knowledge, query-writing skills, or specialized tools. Sending too many raw data points to an interactive globe can also make the frontend slow or unwieldy.",
    approach: [
      "FastAPI backend exposing the data workflows.",
      "CrewAI-based agentic pipeline with prompt-engineered Google Gemini calls to translate natural-language intent into supported exploration workflows.",
      "ChromaDB and PostgreSQL as part of the retrieval and data architecture.",
      "A reduced point set delivered for globe rendering rather than shipping the full raw payload.",
    ],
    outcome: [
      "Natural-language access to 10M+ oceanographic measurements from 4,000+ Argo floats.",
      "Globe-render payload cut from 33,000 raw points to 300 — roughly a 99% reduction — for smoother frontend interaction.",
      "Built for Smart India Hackathon 2025.",
    ],
    stack: ["FastAPI", "CrewAI", "ChromaDB", "Google Gemini", "PostgreSQL"],
    flow: "Natural-language question → Agentic orchestration → Data / retrieval workflow → Relevant oceanographic results → Globe / chart visualization",
    flowLabel: "Simplified explanatory flow",
    links: {
      github: { href: "https://github.com/VedeshP/float_chat_sih25" },
      demo: { href: "https://www.youtube.com/watch?v=jDuAMCDSW6E" },
    },
  },
];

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
  { label: "Projects", href: "/#projects" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Skills", href: "/#skills" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/#contact" },
];
