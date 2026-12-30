I went through all five repositories, including their README documentation, architecture descriptions, feature breakdowns, technology stacks, and available project screenshots.

One important distinction: I've separated **actual engineering contributions and defensible technical features from marketing-style claims** in the READMEs. This matters because these descriptions will appear on your resume and portfolio, and you should be able to defend every bullet in an interview.

Below is the curated version.

# **1. AquaSphere — AI-Powered Ocean Data Explorer**

Smart India Hackathon 2025 Winner

Team Project

Repository owner: VedeshP

**GitHub:** [VedeshP/float_chat_sih25](https://github.com/VedeshP/float_chat_sih25?utm_source=chatgpt.com)

**Project overview**

AquaSphere is a conversational AI platform for exploring oceanographic data collected through the global Argo float network. It combines natural-language querying, multi-agent AI orchestration, semantic search, and interactive 3D visualization to make complex oceanographic datasets more accessible.

[NASA SVS | ARGO Float Animation #2](https://images.openai.com/static-rsc-4/0TlL4wPzUWQXKoRD_uz8S1CVGVxK1qXqx5bF2McjJvtgImmpibpn7eFlpHa-euSJx0aJ6GgjCd_4jjgUWdIrao5B0C_ioeTmHO6P6CG-OLcrYJw9yZJQuHJcU12ko-23al5j6oPpGPNaprBTs2GYAXDzJUIfQpzTBooB21fJrDA?purpose=inline)

[Data visualisation — argopy 1.4.0 documentation](https://images.openai.com/static-rsc-4/sr0LftsW5fcWAQqZo1FQJRxxZI9fQZy5a9NO1hSBtqej8OA5d0uqxZe8tzsQNqEjETfDpn9e3U3UdRGEcMBmexPtB24zzbjQb5oxjPHzYpYD_PxjW5vbyCN-xn2iYMG0GZqEGO_19kLlcS97fAUfjH2yPJTlfVtVthsiph1KHZQ?purpose=inline)

[The World's Oceanographic Data, at Your Fingertips | WIRED](https://images.openai.com/static-rsc-4/ffWi1xfkCKSAkfbvrqdAIQ4gpEnerrFZzZOYDttaIkSi2wgvjSwyD5iBR6fB51Ism3dvGpTrSL6kOjF1WuiIQWfJP7MkAMipik0VilhWtj40xp3IwYGKyINDsQFpuERyIi2F5MV9lmC12De8k8Rqfr-Vgc3VfwtFAjV0eprQ0ck?purpose=inline)

12

**Resume-ready pointers**

- Contributed to AI/ML development and data-analysis algorithms for an AI-powered oceanographic data exploration platform, enabling natural-language interaction with Argo float datasets.
- Worked on integrating multi-agent AI workflows using CrewAI and Google Gemini to process user queries, coordinate data analysis, and generate contextual visualizations.
- Developed data exploration capabilities combining semantic vector search, PostgreSQL-backed storage, and interactive 3D visualization of oceanographic measurements and float trajectories.

**Technology stack**

| Category        | Technologies                             |
| --------------- | ---------------------------------------- |
| Frontend        | React 19, TypeScript, Vite, Tailwind CSS |
| Backend         | Python, FastAPI                          |
| AI/LLM          | CrewAI, Google Gemini                    |
| Databases       | PostgreSQL, ChromaDB                     |
| Data processing | Pandas, NumPy                            |
| Visualization   | React Globe.GL, Chart.js                 |
| Infrastructure  | Docker                                   |

**Your documented contribution:** AI/ML development and data-analysis algorithms. The repository identifies you as a team contributor, so I would retain that distinction rather than claim sole ownership of the complete platform.

**Portfolio description**

AquaSphere — Making oceanographic research accessible through conversational AI, semantic search, and immersive 3D exploration of global Argo float data.

# **2. Global Cyber Threat Monitor (3D)**

Individual Project

**GitHub:** [AnujSharma-05/CyberThreatMap](https://github.com/AnujSharma-05/CyberThreatMap?utm_source=chatgpt.com)

**Project overview**

A real-time-style global cyber threat visualization system that collects threat intelligence from the SANS Internet Storm Center (ISC), enriches attacking IP addresses with geographical information, and visualizes threat activity through an interactive 3D globe.

[世界中のサイバー攻撃の様子を3Dマップでリアルタイム表示、カスペルスキーの「サイバーマップ」が日本語含む10カ国語に対応 - INTERNET Watch](https://images.openai.com/static-rsc-4/nc_IYbaaAunoJj1a-fKRLPrlFvQUaHZIR-CP8l-lCGN52vE8r_K5TIuI3Dc9pawsoGTaOAczvNPla6c7Apn78ly7I-D4KiNUeNAkyOiOgJ8rf3mUBW41YogBHAlcb9H1Eei0RsxLzlwYGJSEDZrP3gFtl5RoaAs9ZQp2nRLFJFw?purpose=inline)

[internet.watch.impress.co.jp](https://internet.watch.impress.co.jp/docs/news/1135605.html?utm_source=chatgpt.com)

**Resume-ready pointers**

- Built a cyber threat intelligence visualization platform integrating the SANS Internet Storm Center (ISC) threat feed to monitor and visualize global attacking IP addresses.
- Implemented a backend producer-consumer pipeline using Node.js, Express, and scheduled API polling to collect, enrich, and broadcast threat intelligence through Socket.IO.
- Integrated GeoIP-based geolocation and Globe.gl (Three.js/WebGL) to render geographical attack origins, animated threat vectors, and heuristic attack classifications on an interactive 3D globe.

**Technology stack**

| Category                | Technologies               |
| ----------------------- | -------------------------- |
| Frontend                | React.js                   |
| Backend                 | Node.js, Express.js        |
| Real-time communication | Socket.IO                  |
| HTTP client             | Axios                      |
| Geolocation             | GeoIP-Lite                 |
| Visualization           | Globe.gl, Three.js, WebGL  |
| Data source             | SANS Internet Storm Center |

**Important engineering detail**

The README makes an important architectural distinction:

- The backend polls the SANS feed every 60 seconds.
- It enriches IP addresses with GeoIP coordinates.
- It broadcasts updates to frontend clients through WebSockets.
- The destination of the displayed attack vectors is simulated, not an actual identified victim.

This is worth retaining in your portfolio because it demonstrates your understanding of ethical threat intelligence sourcing and the difference between polling and real-time event delivery.

**Portfolio description**

Global Cyber Threat Monitor — A 3D visualization platform transforming publicly available cyber threat intelligence into geographical insights through geolocation enrichment and real-time WebSocket broadcasting.

**Screenshot**

[View project screenshot](https://github.com/AnujSharma-05/CyberThreatMap/blob/main/screenshot.png?utm_source=chatgpt.com)

# **3. Green Hydrogen Project Feasibility Analyzer**

Hackout'25 Winning Project

Team Project

**GitHub:** [Placement-Ke-Pyaase-Hackout25](https://github.com/AnujSharma-05/Placement-Ke-Pyaase-Hackout25?utm_source=chatgpt.com)

**Project overview**

A geospatial decision-support platform that identifies potentially viable locations for green hydrogen production facilities across India.

It evaluates renewable energy availability, industrial demand, logistics infrastructure, and economic incentives through a customizable multi-criteria optimization model, complemented by AI-generated explanations.

[Research on Green Hydrogen Economy & Policy in India | CEEW](https://images.openai.com/static-rsc-4/LVFMp0IeC7w_64N_PsicArnaq4kF1c_Di1F7_LAs--sx71NHT8hXrkgIehNM9rCe3YCsYoqxKtfYRNRYPChzL8uBJUr4qdRAj3BVo146zQIwO81mFOPDzWPEsG3bxM1l7Ry47YfaZUksfnQiSkIyMWtSyP39XmukSYNed_ip2qw?purpose=inline)

[An integrated framework of open-source tools for designing and evaluating green hydrogen production opportunities | Communications Earth & Environment](https://images.openai.com/static-rsc-4/GeZb8DxSsTy5KgZ7KGkUtSi9K45QNlN15MYGhmhPL-K70qwIhmKipku25P7_gj4KGvck8fQivXxJXdxSRsyv-RNyUNNiWBGAHKv5cY-CSaFG4_kRvws5bvqgQx1lIq--9bGSoD-vp5Iy4TkeEkJXZhvFf36w0H7sAMyd-ls9m5g?purpose=inline)

[Beyond the National Green Hydrogen Mission: India’s Expanding Green Hydrogen Incentive Landscape](https://images.openai.com/static-rsc-4/VdV2EXQx97rozCNL3f1qsPYsXm7nM9z0bWvbvr7m1SecG18QAtO90N2IOEwsBTuzipiTe4cn_W2gR6hPhEXdn7ITMYwg2PoyvbZgEabdqvqDanMTL069U_i-krDG_VNhUxd-1cQPHUixKfyO-HVv5sDupLr0jrGRdBbsayQPJlM?purpose=inline)

8

**Resume-ready pointers**

- Developed a geospatial decision-support platform to evaluate green hydrogen facility locations across India using a weighted multi-criteria optimization model incorporating renewable energy proximity, industrial demand, logistics infrastructure, and economic incentives.
- Implemented grid-based geographical optimization and Haversine distance calculations using NumPy, SciPy, and Scikit-learn to score and rank potential project locations.
- Integrated CrewAI and Google Gemini to generate contextual, natural-language feasibility explanations and location-specific recommendations based on optimization results.
- Built interactive geospatial dashboards using React, TypeScript, and Leaflet, with Flask REST APIs supporting configurable scoring weights and GeoJSON-based visualization.

**Technology stack**

| Category                | Technologies                    |
| ----------------------- | ------------------------------- |
| Frontend                | React 19, TypeScript, Vite      |
| Mapping                 | Leaflet.js, OpenStreetMap       |
| Backend                 | Python, Flask                   |
| AI/LLM                  | CrewAI, Google Gemini           |
| Optimization            | SciPy, NumPy                    |
| Data processing         | Pandas                          |
| Geospatial calculations | Haversine formula, Scikit-learn |
| Visualization           | GeoJSON                         |

**Engineering highlights worth showcasing**

This project has a particularly good algorithmic component.

Its scoring model considers four equally weighted dimensions by default:

1. Power proximity — solar and wind availability.
2. Market access — proximity to hydrogen demand centers.
3. Logistics — ports, railways, and highways.
4. Opportunity — SEZs, incentives, and land availability.

Users can modify the weights through the dashboard.

The grid optimization endpoint evaluates geographical cells across India and returns the highest-scoring candidate locations.

This is considerably more interesting than simply describing it as an AI-powered map.

**Project screenshots**

- [Landing page](https://github.com/AnujSharma-05/Placement-Ke-Pyaase-Hackout25/blob/main/landing_page.jpg?utm_source=chatgpt.com)
- [Interactive dashboard](https://github.com/AnujSharma-05/Placement-Ke-Pyaase-Hackout25/blob/main/dashboard.jpg?utm_source=chatgpt.com)

**Portfolio description**

Green Hydrogen Feasibility Analyzer — A geospatial optimization platform combining multi-criteria decision-making, geographical data processing, and LLM-powered reasoning to identify promising green hydrogen infrastructure locations across India.

# **4. MedVerify — Intelligent IoT Pill Box**

Individual / Team Project

**GitHub:** [AnujSharma-05/Medvfy](https://github.com/AnujSharma-05/Medvfy?utm_source=chatgpt.com)

**Project overview**

MedVerify is an intelligent medication management system designed for elderly patients.

Unlike conventional pill reminders, it uses computer vision to monitor medication removal from designated compartments, verify dosage quantities, detect incorrect compartment usage, and notify caregivers about medication-related events.

[Smart Medication Management System for Elderly People](https://images.openai.com/static-rsc-4/BeZ0cM4RlOoL9YD6FfDTAz9MSBiXW6ye19YPtVrdTScslvoNPVBo8O-HO5amTmz_RB0STqP39CFSAVneF2jyqikMwpD-Hr8nvo9w3KSB0t9bDYYcPvSu5Le1swCE6sDlOe6XNTJJFc990syMxcsKbRarMQYmU7pSJK_I3DphnoU?purpose=inline)

[aislyn.in](https://aislyn.in/engineering-projects/smart-medication-management-system-for-elderly-people-iot?utm_source=chatgpt.com)

**Resume-ready pointers**

- Developed an IoT-based medication verification system integrating ESP32 hardware, computer vision, and a Flask backend to monitor scheduled medication removal and dosage compliance.
- Implemented an OpenCV-based pill-counting pipeline using calibrated reference images, image-area analysis, and temporal scene validation to detect dosage changes across multiple compartments.
- Engineered an event-driven medication monitoring workflow with ESP32-controlled LEDs and buzzer alerts, detecting missed doses, excess pill removal, and incorrect compartment usage.
- Built patient and caregiver interfaces with bilingual English/Hindi notifications, medication scheduling, dose history, and remote alerting; implemented 265 automated tests covering vision and medication workflows.

**Technology stack**

| Category        | Technologies           |
| --------------- | ---------------------- |
| Programming     | Python, C++            |
| Backend         | Flask                  |
| Computer vision | OpenCV                 |
| Hardware        | ESP32 DevKit           |
| Firmware        | Arduino                |
| Communication   | USB Serial             |
| Testing         | Automated Python tests |

**What makes the project technically interesting**

The most interesting part is the pill-counting algorithm.

It does not simply use object detection to identify individual tablets.

Instead:

1. The camera captures an empty reference image.
2. A calibrated image containing a known number of pills establishes the reference pill area.
3. Image differences identify the medicine-covered area.
4. The measured area is divided by the estimated area of one pill to estimate the count.
5. The system waits for a stable scene and confirms the count across multiple readings before deciding whether the dose was taken correctly.

It also implements explicit handling for:

- Excess pill removal.
- Incorrect compartment usage.
- Partial doses.
- Missed medication windows.
- Camera or sheet displacement.
- Multiple compartments being accessed together.

**A very important technical qualification:** MedVerify verifies pill removal from the compartment. It does not claim to verify that the patient swallowed the medication. This is explicitly documented in the README and should remain clear in your portfolio.

**Portfolio description**

MedVerify — An intelligent IoT medication management system combining computer vision, embedded hardware, and event-driven software to verify medication removal and notify caregivers of dosage irregularities.

# **5. Vendly — Real-Time Auction Hosting Platform**

Individual Project

**GitHub:** [AnujSharma-05/Vendly-Auction_Hosting_Platform](https://github.com/AnujSharma-05/Vendly-Auction_Hosting_Platform?utm_source=chatgpt.com)

**Project overview**

Vendly is a multi-tenant auction hosting platform designed for real-time bidding.

Its architecture separates conventional REST-based operations, such as auction creation and participant management, from latency-sensitive live auction operations handled through WebSockets.

The most interesting part of this project is its concurrency-aware bidding engine.

[Meridian – Luxury Auction & Portfolio Dashboards by Ben Simmons — B2B SaaS & Dashboard Product Design on Dribbble](https://images.openai.com/static-rsc-4/SiIB6Jj5svYmI1FMyzgsX_2OYvSpmmiyFUwrRTxUy-_XLOVKajKjeLYOEHtv4-IobBlPSoYqNrgAZgvbXasn5Ryv9JyVlDv8a5_WgXAnefj9-09nb-R6PFCZMNr6UrgtI6mJqrCz0B2_PDFfs_HHu_M5tVTi4IMv0yFT2YPoDqQ?purpose=inline)

[dribbble.com](https://dribbble.com/shots/27389255-Meridian-Luxury-Auction-Portfolio-Dashboards?utm_source=chatgpt.com)

**Resume-ready pointers**

- Architected a multi-tenant real-time auction platform using React, Node.js, Express, and MongoDB, supporting role-based workflows for administrators, auction hosts, and bidders.
- Engineered an atomic bidding mechanism using MongoDB's conditional `findOneAndUpdate` operations to prevent race conditions and ensure consistent highest-bid updates during concurrent submissions.
- Implemented a Socket.IO-based real-time communication layer with room-scoped event broadcasting, authenticated connections, and reconnection synchronization for live auction state.
- Developed an anti-sniping mechanism that dynamically extends auction deadlines when bids arrive during final-call windows, ensuring fair bidding opportunities.
- Implemented JWT authentication, role-based access control, bid cooldown enforcement, auction state transitions, and real-time item submission/moderation workflows.

**Technology stack**

| Category                | Technologies                                       |
| ----------------------- | -------------------------------------------------- |
| Frontend                | React 19, JavaScript                               |
| Styling                 | Tailwind CSS                                       |
| Backend                 | Node.js, Express 5                                 |
| Database                | MongoDB, Mongoose                                  |
| Real-time communication | Socket.IO                                          |
| Authentication          | JWT, bcrypt                                        |
| Security                | Helmet, express-rate-limit, express-mongo-sanitize |
| HTTP client             | Axios                                              |

**Engineering highlights worth showcasing**

This project has several particularly strong backend engineering concepts.

**1. Atomic concurrency control**

The bidding engine uses a conditional database update:

```javascript
const updatedItem = await AuctionItem.findOneAndUpdate(
  {
    _id: itemId,
    status: "live",
    currentHighestBid: { $lt: bidAmount }
  },
  {
    currentHighestBid: bidAmount,
    currentHighestBidder: bidderId,
    $inc: { bidCount: 1 }
  },
  { new: true }
);
```

The database condition ensures that a bid only succeeds if it exceeds the current highest bid at the moment the update is applied.

This avoids the classic read-check-write race condition.

**2. Anti-sniping mechanism**

When a bid arrives during the final-call window, the system extends the deadline by a configurable interval.

The updated deadline is broadcast to every connected participant.

**3. WebSocket room architecture**

- Auction-specific rooms for public event broadcasting.
- User-specific rooms for private bid notifications.
- Reconnection synchronization for clients joining an ongoing auction.
- Server-enforced bid cooldowns.

**4. Auction state machine**

The platform maintains controlled transitions between draft, scheduled, live, ended, and cancelled states.

**Portfolio description**

Vendly — A real-time, multi-tenant auction infrastructure platform featuring atomic bid processing, WebSocket-based event broadcasting, anti-sniping mechanisms, and role-based auction management.

# **6. Consolidated technology stack**

This is useful for your portfolio's skills section as well as your resume.

| Technology                    | Projects                                           |
| ----------------------------- | -------------------------------------------------- |
| Python                        | AquaSphere, Green Hydrogen, MedVerify              |
| JavaScript / TypeScript       | AquaSphere, CyberThreatMap, Green Hydrogen, Vendly |
| React                         | AquaSphere, CyberThreatMap, Green Hydrogen, Vendly |
| FastAPI                       | AquaSphere                                         |
| Flask                         | Green Hydrogen, MedVerify                          |
| Node.js / Express             | CyberThreatMap, Vendly                             |
| PostgreSQL                    | AquaSphere                                         |
| MongoDB                       | Vendly                                             |
| ChromaDB                      | AquaSphere                                         |
| CrewAI                        | AquaSphere, Green Hydrogen                         |
| Google Gemini                 | AquaSphere, Green Hydrogen                         |
| OpenCV                        | MedVerify                                          |
| Socket.IO                     | CyberThreatMap, Vendly                             |
| Docker                        | AquaSphere                                         |
| ESP32 / Arduino               | MedVerify                                          |
| NumPy / Pandas / SciPy        | AquaSphere, Green Hydrogen                         |
| Leaflet / Globe.gl / Three.js | Green Hydrogen, CyberThreatMap                     |

# **7. My recommendation for your resume**

You have five projects, but they shouldn't all receive equal space.

Considering your backend engineering and AI systems career direction, I'd prioritize them as follows:

| Priority | Project        | Why                                                                    |
| -------- | -------------- | ---------------------------------------------------------------------- |
| 1        | Vendly         | Strong backend engineering, concurrency, databases, distributed events |
| 2        | AquaSphere     | AI/ML, multi-agent systems, vector databases, data pipelines           |
| 3        | MedVerify      | Computer vision, hardware-software integration, testing                |
| 4        | Green Hydrogen | Optimization algorithms, geospatial analysis, LLM integration          |
| 5        | CyberThreatMap | Networking concepts, WebSockets, ETL, visualization                    |

For a one-page resume, I'd select the first four depending on the role. CyberThreatMap is an excellent addition to your personal portfolio.

## **8. Important README improvements before publishing your portfolio**

I noticed a few things worth addressing.

**AquaSphere**

The README contains impressive-sounding figures such as 500M+ data points, 10,000+ users, 95% accuracy, and 99.9% uptime. I didn't find supporting evidence for these in the accompanying overview. Don't use those figures in your resume without independently verifiable benchmarks.

**Vendly**

The README calls the WebSocket layer sub-50ms, but doesn't provide a benchmark methodology or measured results. Describe the architecture, not the latency figure, until you have load-test results.

**MedVerify**

This is your strongest opportunity to demonstrate actual engineering depth. Keep the 265 automated tests, calibration process, and explicit safety limitations visible.

**CyberThreatMap**

Keep the distinction between actual SANS threat intelligence and simulated destination vectors. This makes the project technically credible.

**Green Hydrogen**

The optimization algorithm deserves more visibility than the AI integration. The weighted scoring model, Haversine distance calculations, and grid-based search are the real differentiators.

## **9. What I'd put on your portfolio**

I'd use a slightly longer description than the resume version:

- **Resume:** 2–3 high-density engineering bullets per project.
- **Portfolio:** Problem → Solution → Architecture → Technical Highlights → Screenshots → GitHub.
- **GitHub:** Keep the READMEs aligned with what the implementation actually supports.

One final recommendation: don't make your portfolio look like a list of technologies. Make it demonstrate the engineering problems you solved.

For example, Vendly should lead with *preventing concurrent bid conflicts*, not React and Node.js. MedVerify should lead with *verifying medication removal through calibrated computer vision*, not OpenCV and ESP32.

That is what makes a project worth discussing in an engineering interview.

**Next step:** I can turn these five descriptions into a consistent, polished portfolio-project dataset (title, tagline, overview, tech stack, highlights, GitHub URL, screenshots and project category) that you can directly plug into your personal website.