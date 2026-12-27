export type JourneyCategory = "all" | "academic" | "research" | "systems";

export interface JourneyMilestone {
  id: string;
  category: Exclude<JourneyCategory, "all">;
  date: string;
  flag: string;
  title: string;
  org: string;
  body: string;
  tags: string[];
}

export const JOURNEY_FILTERS: { key: JourneyCategory; label: string }[] = [
  { key: "all", label: "All (11)" },
  { key: "academic", label: "Academic & Experience" },
  { key: "research", label: "Research, AI & IEEE" },
  { key: "systems", label: "Systems, Protocol & Cloud" },
];

// Ordered Top = Latest Status -> Bottom = Oldest
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "agentgate",
    category: "systems",
    date: "DEC 2026 — PRESENT",
    flag: "LATEST · ZERO-TRUST AI GATEWAY",
    title: "AgentGate — Enterprise Policy-Gated AI Agent Gateway",
    org: "agentgatex.vercel.app • Choreo Cloud IAM & API Management",
    body: "Built an enterprise safety boundary that governs autonomous AI agents before they can trigger business tools—combining cryptographic identity checks (Choreo Cloud IAM), strict permission rules, automatic rate limiting, forensic audit logs, and an interactive 3D monitoring dashboard.",
    tags: ["Zero-Trust OIDC", "Choreo IAM", "RS256 JWKS", "OpenAPI 3.0.3", "React 19 HUD"],
  },
  {
    id: "asr-aquaintel",
    category: "research",
    date: "NOV — DEC 2026",
    flag: "0.00% TEST ERROR · SMART HARDWARE",
    title: "Sinhala ASR Enterprise Suite v1.0 & AquaIntel IoT v13.0",
    org: "Air-Gapped ONNX Speech AI • NIBM HNDSE Robotics Capstone",
    body: "Trained a 100% offline Sinhala speech-to-text engine achieving 0.00% test error in a compact 90.5 MB package that runs 5.5x faster than live speech—complete with native plugins for DaVinci Resolve, Premiere Pro, OBS, and audio DAWs. Also shipped AquaIntel IoT v13.0, a fail-safe smart water-tank controller with a real-time Android app.",
    tags: ["INT8 ONNX", "Whisper LoRA", "OpenFX / VST3", "ESP32 FreeRTOS", "Jetpack Compose"],
  },
  {
    id: "hyperii-csx",
    category: "systems",
    date: "OCT 2026 — PRESENT",
    flag: "V3.0.0 GA · 12-MODULE RUST",
    title: "HyperII v3.0 Protocol, CSx-PEDIA & PixMath Studio",
    org: "crates.io/crates/hyperii • @hyperii/client • csx-pedia.vercel.app",
    body: "Designed and led HyperII v3.0, a 12-module Rust networking protocol built for quantum-safe encryption and high-speed browser integration—published v3.0.0 GA on crates.io and npm. Also launched CSx-PEDIA's cybersecurity research portal and PixMath's real-time GPU equation studio.",
    tags: ["Rust 12-Crate", "Post-Quantum KEM", "WASM SDK", "Quad-Protocol", "WebGL2 / PyTorch"],
  },
  {
    id: "empirical-paper",
    category: "research",
    date: "OCT — NOV 2026",
    flag: "N = 322 EMPIRICAL PUBLICATION",
    title: "Empirical Sociotechnical Research Publication",
    org: "School of Computing & Engineering, NIBM Sri Lanka",
    body: 'Authored a 32-page data-driven research paper, "The Impact of Algorithmic Social Media on Digital Media Addiction", surveying 322 participants in IBM SPSS—demonstrating that algorithmic engagement loops statistically explain 51.8% of variance (R² = 0.518, p < 0.001).',
    tags: ["IBM SPSS v27", "OLS Regression", "One-Way ANOVA", "Chi-Square"],
  },
  {
    id: "ieee-cssl",
    category: "research",
    date: "AUG — OCT 2026",
    flag: "IEEE & CSSL · 1,111.73 PTS",
    title: "IEEE & CSSL Memberships + IEEEXtreme 20.0",
    org: "IEEE NIBM Student Branch • CSSL GenZ Chapter • Team DarkModeDevs",
    body: "Joined the Institute of Electrical and Electronics Engineers (IEEE) and the Computer Society of Sri Lanka (CSSL). Competed in IEEE's 24-hour global algorithmic programming competition (IEEEXtreme 20.0), achieving 1,111.73 points.",
    tags: ["IEEE Student Member", "CSSL GenZ Chapter", "IEEEXtreme 20.0", "Competitive Algorithms"],
  },
  {
    id: "systems-wave",
    category: "systems",
    date: "JUN — OCT 2026",
    flag: "SYSTEMS, EDGE & MICROSERVICES",
    title: "Systems, Edge WASI & Distributed Microservices Wave",
    org: "GhostPort OS • SmartMove • TechFix • CropAssist • AnyGPA • EDU. 0",
    body: "Shipped six production-style systems across desktop, mobile, and cloud: GhostPort (system process utility), SmartMove (national bus transit platform), TechFix (Cloudflare-backed Android repair tracker), CropAssist (farm supply network), AnyGPA (AI grade scanner), and EDU. 0 (automated study-deck Telegram bot).",
    tags: ["C++20 Kernel", "Spring Cloud", "Cloudflare D1", "Wasmer WASI", "MongoDB"],
  },
  {
    id: "datastorm",
    category: "research",
    date: "MAY 2026",
    flag: "20,000 RETAIL OUTLETS",
    title: "Data Storm 7.0 — Medallion Demand Lakehouse",
    org: "OCTAVE (John Keells Group) • Team CODE BLOODED",
    body: "Built a retail demand forecasting model under national competition pressure for John Keells Group's OCTAVE division—analyzing out-of-stock patterns and local foot traffic across 20,000 Sri Lankan retail outlets.",
    tags: ["Data Storm 7.0", "Medallion Lakehouse", "Parquet", "Geospatial ML", "OCTAVE"],
  },
  {
    id: "hndse",
    category: "academic",
    date: "APR 2026 — PRESENT",
    flag: "HDSE 26.1F COHORT",
    title: "Higher National Diploma in Software Engineering",
    org: "National Institute of Business Management (NIBM Colombo 07)",
    body: "Advancing across distributed microservices, polyglot databases (Oracle 21c + MongoDB), concurrent systems programming, robotics/embedded IoT, and empirical computing statistics. Registration: COHNDSE26.1F-004.",
    tags: ["Distributed Systems", "Rust & C++20", "Spring Cloud", "Oracle 21c", "Embedded IoT"],
  },
  {
    id: "dse",
    category: "academic",
    date: "FEB 2025 — FEB 2026",
    flag: "30-CLASS UML DEFENSE",
    title: "Diploma in Software Engineering (Cohort DSE 25.1)",
    org: "NIBM Colombo 07 • Academic Examination Panel Defense",
    body: "Transitioned into multi-tier enterprise architecture—developing and defending relational database schemas, 30+ class UML architectures, and full-stack software systems (Lanka Washing Hybrid ERP, AutoHub E-Commerce, Smart Crop Supply) before examination panels.",
    tags: ["Enterprise Architecture", "30+ Class UML", "Java 21 Swing", "PHP 8.2 PDO", "MySQL"],
  },
  {
    id: "md-computers",
    category: "academic",
    date: "AUG 2024 — JAN 2025",
    flag: "INDUSTRY EXPERIENCE",
    title: "Associate — Hardware Systems & Diagnostics",
    org: "MD Computers (Pvt) Ltd • Homagama, Sri Lanka",
    body: "Assembled, configured, and stress-tested custom desktop PC workstations across CPUs, motherboards, GPUs, memory, and power supplies. Diagnosed and resolved hardware, BIOS/UEFI, driver, and OS faults across laptops and desktops while overseeing component testing and warranty validation.",
    tags: ["Custom PC Engineering", "BIOS / UEFI Diagnostics", "OS Troubleshooting", "Hardware Validation"],
  },
  {
    id: "foundation",
    category: "academic",
    date: "JUN 2024 — NOV 2024",
    flag: "FOUNDATIONS & LEADERSHIP",
    title: "Foundation in Software Engineering & Intensive Leadership",
    org: "NIBM Colombo 07 • British Way English Academy (50-Day Residential Camp)",
    body: "Completed a 50-day full-time residential English & Leadership immersion before entering NIBM's Software Engineering Foundation. Mastered computer architecture, memory models, discrete mathematics, and Cisco Networking Academy (Get Connected) credentials.",
    tags: ["NIBM Foundation", "British Way Academy", "Cisco NetAcad", "Computer Architecture"],
  },
];
