export type ProjectCategory = "all" | "ai-security" | "systems-iot" | "microservices" | "edge-mobile";

export interface FlagshipProject {
  id: string;
  index: number;
  shortTitle: string;
  shortSubtitle: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  desc: string;
  tags: string[];
  repoLink: string;
  liveLink?: string;
  liveLabel?: string;
  externalOnly?: boolean;
  bgImage: string;
  thumbImage: string;
}

export const PROJECT_FILTERS: { key: ProjectCategory; label: string }[] = [
  { key: "all", label: "All (13)" },
  { key: "ai-security", label: "AI & Security" },
  { key: "systems-iot", label: "Systems & IoT" },
  { key: "microservices", label: "Microservices" },
  { key: "edge-mobile", label: "Edge & Mobile" },
];

export const PROJECTS: FlagshipProject[] = [
  {
    id: "hyperii",
    index: 0,
    shortTitle: "HyperII v3.0",
    shortSubtitle: "Quantum-Safe Rust Protocol",
    title: "HyperII v3.0 Protocol",
    category: "systems-iot",
    desc: "A high-speed, quantum-safe communication engine that protects private data and AI workflows against future decryption threats while stopping tampered or replayed network traffic. Led across a 12-module Rust workspace with a ready-to-use browser WebAssembly SDK, published v3.0.0 GA on crates.io and npm with a verified supply chain.",
    tags: ["Rust (12 Modules)", "Quantum-Safe Security", "WebAssembly SDK", "High-Speed Binary", "TypeScript", "SLSA Level 3"],
    repoLink: "https://github.com/hyperii-protocol/hyperii",
    liveLink: "https://hyperii.pages.dev/",
    liveLabel: "Preview Live Demo",
    bgImage: "https://i.postimg.cc/pXLx3cPZ/Gemini-Generated-Image-6b4nfw6b4nfw6b4n.jpg",
    thumbImage: "https://i.postimg.cc/pXLx3cPZ/Gemini-Generated-Image-6b4nfw6b4nfw6b4n.jpg",
  },
  {
    id: "agentgate",
    index: 1,
    shortTitle: "AgentGate",
    shortSubtitle: "AI Safety & Access Gateway",
    title: "AgentGate",
    category: "ai-security",
    desc: "An enterprise security gate that keeps autonomous AI agents from running unauthorized actions or accessing sensitive company tools. Verifies every request's cryptographic identity (Choreo Cloud IAM), enforces strict permission tiers and per-user rate limits, records forensic audit trails, and displays live security decisions in an interactive 3D dashboard.",
    tags: ["AI Access Control", "Choreo Cloud IAM", "Cryptographic Auth", "API Governance", "React 19", "3D Dashboard"],
    repoLink: "https://github.com/NimnaOfficial/agentgate",
    liveLink: "https://agentgatex.vercel.app",
    liveLabel: "Preview Live Demo",
    bgImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "sinhala-asr",
    index: 2,
    shortTitle: "Sinhala ASR Suite",
    shortSubtitle: "100% Offline Voice AI",
    title: "Sinhala ASR Enterprise Suite",
    category: "ai-security",
    desc: "A 100% private, offline Sinhala speech-to-text and translation suite with zero cloud fees or internet dependency. Trained across 6 refinement rounds to achieve 0.00% test error on target domain audio and compressed to a compact 90.5 MB engine running 5.5x faster than real time—shipping native plugins for DaVinci Resolve, Adobe Premiere, Final Cut Pro, OBS, and studio audio DAWs.",
    tags: ["100% Offline AI", "90.5 MB Engine", "C++20 Plugins", "DaVinci / Premiere / OBS", "Python", "C# .NET 10"],
    repoLink: "https://github.com/NimnaOfficial/Sinhala-asr-plugin",
    bgImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "aquaintel",
    index: 3,
    shortTitle: "AquaIntel IoT v13.0",
    shortSubtitle: "Smart Water Controller & App",
    title: "AquaIntel IoT v13.0",
    category: "systems-iot",
    desc: "A fail-safe smart water-tank controller and Android control app engineered to prevent pump burnout, dry runs, and overflow—even when Wi-Fi drops. Its dual-core ESP32 hardware uses pulsed low-voltage sensors that cut corrosion by ~98%, monitors live flow rate, and syncs real-time controls over local LAN and Firebase to a high-contrast Kotlin Android app.",
    tags: ["Smart Hardware (ESP32)", "Kotlin Android App", "Dry-Run Protection", "Cloud & Local Sync", "Real-Time Alerts", "Offline-First"],
    repoLink: "https://github.com/NimnaOfficial/Smart-WaterTank",
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "pixmath",
    index: 4,
    shortTitle: "PixMath Studio",
    shortSubtitle: "Real-Time Visual Math & AI",
    title: "PixMath Studio",
    category: "ai-security",
    desc: "A real-time visual mathematics studio that turns equations into smooth 120 FPS graphics—and uses AI to discover the underlying mathematical formula from any uploaded image. Backed by distributed background job queues (RabbitMQ), live progress streams (Redis), and PyTorch neural models behind a GraphQL and React 19 interface.",
    tags: ["React 19", "120 FPS WebGL2", "PyTorch AI", "RabbitMQ", "Redis", "FastAPI / GraphQL"],
    repoLink: "https://github.com/NimnaOfficial/PixMath",
    bgImage: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "csxpedia",
    index: 5,
    shortTitle: "CSx-PEDIA Matrix",
    shortSubtitle: "Security Research & API Hub",
    title: "CSx-PEDIA Matrix",
    category: "microservices",
    desc: "An interactive cybersecurity research portal and multi-standard API command center built with Next.js 14, Three.js 3D visuals, Express 5, and Turso edge databases. Connects REST, GraphQL, gRPC, and SOAP services under one roof, with instant emergency lockdown controls, live threat filtering, and sub-20ms mobile alerts.",
    tags: ["Next.js 14", "Interactive 3D", "4 API Standards", "Edge Database", "Express 5", "Emergency Lockdown"],
    repoLink: "https://github.com/NimnaOfficial/CSx-PEDIA",
    liveLink: "https://csx-pedia.vercel.app",
    liveLabel: "Preview Live Demo",
    bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "smartmove",
    index: 6,
    shortTitle: "SmartMove Transit",
    shortSubtitle: "National Bus Cloud Platform",
    title: "SmartMove Transit Platform",
    category: "microservices",
    desc: "A national bus transit coordination platform designed for Sri Lanka's public transport network. Combines a modular Spring Cloud backend with an Oracle relational database for strict ticketing accuracy and MongoDB for live vehicle GPS and fleet updates.",
    tags: ["Spring Boot 3", "Spring Cloud", "Service Discovery", "Oracle 21c", "MongoDB Atlas", "TypeScript"],
    repoLink: "https://github.com/NimnaOfficial/SmartMove",
    bgImage: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "ghostport",
    index: 7,
    shortTitle: "GhostPort OS",
    shortSubtitle: "Desktop Port & Process Tool",
    title: "GhostPort OS",
    category: "systems-iot",
    desc: "A fast cross-platform desktop utility built in C++20 that lets engineers find stuck background apps, free blocked network ports, pause runaway processes, and manage Docker containers in one click—working natively on Windows, Linux, and macOS.",
    tags: ["C++20", "Windows / Linux / macOS", "Port & Process Control", "Docker Integration", "Low-Latency", "Systems Utility"],
    repoLink: "https://github.com/NimnaOfficial/GhostPort",
    bgImage: "https://i.postimg.cc/P5xmX4mn/2im.png",
    thumbImage: "https://i.postimg.cc/P5xmX4mn/2im.png",
  },
  {
    id: "techfix",
    index: 8,
    shortTitle: "TechFix Mobile",
    shortSubtitle: "Device Repair Android App",
    title: "TechFix Mobile Edge",
    category: "edge-mobile",
    desc: "An end-to-end Android app for tracking device repairs from drop-off to pickup, backed by globally distributed Cloudflare edge servers for fast response times. Automatically routes customers to the nearest service branch, works offline with local caching, and stores photo inspection proof securely in the cloud.",
    tags: ["Android App", "Cloudflare Edge", "Nearest-Branch Routing", "Offline Caching", "Role-Based Access", "Photo Evidence"],
    repoLink: "https://github.com/NimnaOfficial/TECHFIX",
    liveLink: "https://streamable.com/x1kgdd",
    liveLabel: "Watch Demo ↗",
    externalOnly: true,
    bgImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "cropassist",
    index: 9,
    shortTitle: "CropAssist Enterprise",
    shortSubtitle: "Agricultural Supply Platform",
    title: "CropAssist Enterprise",
    category: "microservices",
    desc: "An open-source agricultural platform connecting farmers and supply-chain managers across four independent backend services for users, crops, messaging, and email notifications—paired with a responsive, animated Next.js web interface.",
    tags: ["Spring Boot", "Microservices", "API Gateway", "Next.js", "MySQL", "Interactive UI"],
    repoLink: "https://github.com/NimnaOfficial/CropAssist-webApp",
    bgImage: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "anygpa",
    index: 10,
    shortTitle: "AnyGPA Global",
    shortSubtitle: "AI Transcript & Grade App",
    title: "AnyGPA Global SaaS",
    category: "edge-mobile",
    desc: "A fast, installable global grade-tracking web app built for university students under any international grading system. Lets students photograph or upload transcripts for instant AI extraction via Google Gemini—with automatic 5-key failover to keep uptime reliable.",
    tags: ["Edge WebAssembly", "Gemini AI Vision", "Automatic Failover", "Installable PWA", "Custom Grading", "JavaScript"],
    repoLink: "https://github.com/NimnaOfficial/AnyGPA",
    liveLink: "https://anygpa.wasmer.app/",
    liveLabel: "Preview Live Demo",
    bgImage: "https://i.postimg.cc/PJhcVSzR/anygpa.png",
    thumbImage: "https://i.postimg.cc/PJhcVSzR/anygpa.png",
  },
  {
    id: "beverage",
    index: 11,
    shortTitle: "Beverage Potential",
    shortSubtitle: "20,000-Store Demand AI",
    title: "Data Storm: Beverage Potential",
    category: "ai-security",
    desc: "A retail demand forecasting pipeline built for John Keells Group's OCTAVE datathon to estimate missed beverage sales across 20,000 Sri Lankan stores. Accounts for out-of-stock periods alongside store location and foot-traffic patterns to uncover hidden revenue opportunities.",
    tags: ["Python 3", "Retail Forecasting", "20,000 Outlets", "Location Analytics", "Parquet Pipeline"],
    repoLink: "https://github.com/NimnaOfficial/BaveragePotential",
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=70&w=320&auto=format&fit=crop",
  },
  {
    id: "edu0",
    index: 12,
    shortTitle: "EDU. 0 Engine",
    shortSubtitle: "Auto Slide & PDF Study Bot",
    title: "EDU. 0 Engine",
    category: "systems-iot",
    desc: "An automated Telegram study assistant running in Docker that converts interactive online course modules into ready-to-present 16:9 PowerPoint decks and clean print-ready PDF notes—processed entirely in memory for speed and privacy.",
    tags: ["Python 3.11", "Docker", "Telegram Bot", "Auto Slides & PDFs", "In-Memory Processing", "EdTech Automation"],
    repoLink: "https://github.com/NimnaOfficial/EDU.-0-project",
    liveLink: "https://t.me/edu_0_bot",
    liveLabel: "Open Telegram Bot ↗",
    externalOnly: true,
    bgImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=75&w=1400&auto=format&fit=crop",
    thumbImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=70&w=320&auto=format&fit=crop",
  },
];

export interface LiveDemoEntry {
  key: string;
  chipLabel: string;
  title: string;
  url: string;
  note: string;
}

export const LIVE_DEMOS: LiveDemoEntry[] = [
  {
    key: "hyperii",
    chipLabel: "HyperII v3.0",
    title: "HyperII v3.0 — Security Protocol Docs",
    url: "https://hyperii.pages.dev/",
    note: "Quantum-safe Rust networking protocol and browser SDK documentation.",
  },
  {
    key: "agentgate",
    chipLabel: "AgentGate 3D HUD",
    title: "AgentGate — AI Security Control HUD",
    url: "https://agentgatex.vercel.app",
    note: "Interactive 3D security dashboard governing autonomous AI agent permissions.",
  },
  {
    key: "csxpedia",
    chipLabel: "CSx-PEDIA Lab",
    title: "CSx-PEDIA — Research & Security Portal",
    url: "https://csx-pedia.vercel.app",
    note: "Independent computer science, security research, and multi-standard API portal.",
  },
  {
    key: "anygpa",
    chipLabel: "AnyGPA WASI",
    title: "AnyGPA — AI Grade & Transcript App",
    url: "https://anygpa.wasmer.app/",
    note: "Global GPA planner with AI photo transcript scanning on Wasmer Edge.",
  },
  {
    key: "autohub",
    chipLabel: "AutoHub Store",
    title: "AutoHub — Automotive Parts Store",
    url: "https://autopartsonlinex.infinityfree.me/",
    note: "Full-stack automotive aftermarket storefront with live catalog search and checkout.",
  },
  {
    key: "lankawashing",
    chipLabel: "Lanka Washing ERP",
    title: "Lanka Washing — Hybrid Business Portal",
    url: "https://lankawashing.infinityfree.me",
    note: "Customer and supplier web portal synced with desktop ERP billing and Stripe.",
  },
];
