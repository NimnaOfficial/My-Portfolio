export interface SkillPillar {
  num: string;
  title: string;
  icon: "shield" | "wave" | "server" | "cpu" | "globe" | "database" | "sparkles";
  description: string;
}

export const CORE_FOCUS_PILLARS: SkillPillar[] = [
  {
    num: "01",
    title: "Quantum-Safe Networking & AI Security",
    icon: "shield",
    description:
      "Building fast, memory-safe Rust communication protocols engineered to resist future quantum decryption, alongside strict security gates for autonomous AI agents—combining cryptographic identity checks (Choreo Cloud IAM), permission tiers, rate limits, and complete audit logging.",
  },
  {
    num: "02",
    title: "Private Offline AI, Voice Recognition & Applied Math",
    icon: "wave",
    description:
      "Training and compressing specialized AI models so they run 100% locally without cloud costs or data leaks—including a 90.5 MB Sinhala speech engine running 5.5x faster than live speech, real-time 120 FPS mathematical graphics, PyTorch equation discovery, and large-scale retail demand forecasting.",
  },
  {
    num: "03",
    title: "Scalable Cloud Backends & Enterprise APIs",
    icon: "server",
    description:
      "Designing dependable multi-service cloud platforms that stay responsive under heavy load—using Spring Boot 3, Spring Cloud, Node.js, FastAPI, RabbitMQ, and Redis across REST, GraphQL, gRPC, and SOAP enterprise integration standards.",
  },
  {
    num: "04",
    title: "Desktop Software, Media Plugins & Smart Hardware",
    icon: "cpu",
    description:
      "Developing high-speed C++20 and Rust system utilities for Windows, Linux, and macOS; building native broadcast & studio plugins for DaVinci Resolve, Adobe Premiere, OBS, and audio DAWs; and engineering fail-safe ESP32 smart hardware controllers.",
  },
  {
    num: "05",
    title: "Global Edge Hosting & Instant-Load Platforms",
    icon: "globe",
    description:
      "Deploying low-latency apps close to every customer worldwide via WebAssembly (Wasmer Edge), Cloudflare Workers & D1, Turso edge databases, Vercel, and isolated non-root Docker containers.",
  },
  {
    num: "06",
    title: "Reliable Multi-Database Architecture",
    icon: "database",
    description:
      "Pairing transaction-safe relational databases (Oracle 21c, PostgreSQL, MySQL, SQL Server) for financial and operational integrity with real-time NoSQL and offline-ready stores (MongoDB, Firebase, Supabase, Room DB, Turso, S3 storage).",
  },
  {
    num: "07",
    title: "Modern Web Interfaces, 3D Visuals & Android Apps",
    icon: "sparkles",
    description:
      "Designing responsive, memorable digital products using React 19, Next.js 14, Three.js interactive 3D scenes, high-contrast Kotlin Android apps (Jetpack Compose), and lightweight custom WebGL/Canvas motion.",
  },
];

export const TECH_STREAM_TOP = [
  "RUST",
  "C++20",
  "JAVA 21",
  "TYPESCRIPT",
  "PYTHON 3.11",
  "KOTLIN 2.2",
  "WEBASSEMBLY",
  "SPRING BOOT 3",
  "REACT 19",
  "NEXT.JS 14",
  "JETPACK COMPOSE",
  "THREE.JS / WEBGL2",
];

export const TECH_STREAM_BOTTOM = [
  "CHOREO IAM · OIDC/JWKS",
  "INT8 ONNX · WHISPER LORA",
  "ESP32 FREERTOS",
  "PYTORCH SIREN & KAN",
  "RABBITMQ · REDIS",
  "GRAPHQL · GRPC · SOAP",
  "ORACLE 21C · MONGODB",
  "TURSO LIBSQL · CLOUDFLARE D1",
  "DOCKER · GITHUB ACTIONS",
  "OPENFX · VST3 · CMAKE",
  "LINUX ARCH / KALI / UBUNTU",
];
