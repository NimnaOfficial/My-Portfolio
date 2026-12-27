export type VisitorLensKey = "all" | "client" | "tech" | "research";

export interface LensProfile {
  key: VisitorLensKey;
  label: string;
  subtitle: string;
  signals: { strong: string; text: string }[];
  ctaLabel: string;
  ctaHref: string;
  ctaIcon: "flask" | "send" | "shield" | "orbit";
  proofTab: "hyperii" | "asr" | "agentgate";
  projectIndex: number;
  toast: string;
}

export const ROLE_SLIDES = [
  "Quantum-Safe Network Security",
  "Protected AI Agent Gateways",
  "Private Offline Voice AI",
  "Smart Hardware & IoT Systems",
  "Scalable Cloud & Web Platforms",
];

export const LENS_PROFILES: Record<VisitorLensKey, LensProfile> = {
  all: {
    key: "all",
    label: "All disciplines",
    subtitle:
      "Software Engineering undergraduate building fast, reliable software and connected hardware—from private offline voice AI and secure AI business controls to real-time cloud platforms and modern web applications.",
    signals: [
      { strong: "Quantum-safe networking", text: "in Rust (v3.0 GA)" },
      { strong: "7+ live web & cloud products", text: "you can test now" },
      { strong: "100% offline Sinhala voice AI", text: "with zero cloud fees" },
    ],
    ctaLabel: "Inspect live proof lab ↗",
    ctaHref: "#proof",
    ctaIcon: "flask",
    proofTab: "hyperii",
    projectIndex: 0,
    toast: "VIEW // ALL DISCIPLINES",
  },
  client: {
    key: "client",
    label: "Clients & founders",
    subtitle:
      "I take software products from early concept to live launch—delivering fast web apps, secure business APIs, Android tools, and smart hardware with clear milestones and replies within 24 hours.",
    signals: [
      { strong: "7+ live deployments", text: "ready to preview in-page" },
      { strong: "End-to-end delivery", text: "from design to cloud launch" },
      { strong: "Direct response < 24h IST", text: "via form or email" },
    ],
    ctaLabel: "Start your project ↓",
    ctaHref: "#contact",
    ctaIcon: "send",
    proofTab: "agentgate",
    projectIndex: 1,
    toast: "VIEW // CLIENTS & FOUNDERS",
  },
  tech: {
    key: "tech",
    label: "Tech leads & CTOs",
    subtitle:
      "Systems-focused engineer comfortable across the full stack—from 12-crate post-quantum Rust and C++20 desktop plugins to Dual-Core ESP32 hardware, Spring Cloud microservices, and OIDC/JWKS security gateways.",
    signals: [
      { strong: "SLSA Level 3 CI", text: "& 12-crate Rust workspace on crates.io" },
      { strong: "IEEEXtreme 20.0", text: "global score 1,111.73 pts (IEEE · CSSL)" },
      { strong: "Quad-Protocol", text: "REST, GraphQL, gRPC & SOAP backends" },
    ],
    ctaLabel: "Run live architecture traces ↗",
    ctaHref: "#proof",
    ctaIcon: "shield",
    proofTab: "hyperii",
    projectIndex: 0,
    toast: "VIEW // TECH LEADS & CTOS",
  },
  research: {
    key: "research",
    label: "Research & R&D",
    subtitle:
      "Connecting applied computer science with real-world products—spanning offline Whisper+LoRA speech compression, neural equation discovery, human password security modeling, and a 322-participant statistical study.",
    signals: [
      { strong: "90.5 MB offline speech AI", text: "(0.00% test error)" },
      { strong: "32-page NIBM study", text: "(N = 322, R² = 0.518, p < 0.001)" },
      { strong: "CSx-PEDIA", text: "independent security research portal" },
    ],
    ctaLabel: "Explore CSx-PEDIA research ↗",
    ctaHref: "#research",
    ctaIcon: "orbit",
    proofTab: "asr",
    projectIndex: 2,
    toast: "VIEW // RESEARCH & R&D",
  },
};

export interface AboutMetric {
  label: string;
  staticDisplay?: string;
  countTo?: number;
  suffix?: string;
  decimals?: number;
}

export const ABOUT_METRICS: AboutMetric[] = [
  { countTo: 27, suffix: "+", label: "Open-Source Repositories & Modules" },
  { countTo: 7, suffix: "+", label: "Live Web & Cloud Products" },
  { countTo: 1111.73, decimals: 2, label: "IEEEXtreme 20.0 Global Score" },
  { staticDisplay: "IEEE · CSSL", label: "Active Student Member (NIBM)" },
];

export const CONTACT_INFO = {
  email: "sandanimne01@gmail.com",
  secondaryEmail: "lochsand2022@gmail.com",
  phone: "+94 76 920 1156",
  phoneHref: "tel:+94769201156",
  locationLines: ["Puwakpitiya, Western Province,", "Sri Lanka"],
  shortLocation: "Puwakpitiya, Sri Lanka",
  availability: ["Mon - Fri: 9 am - 6 pm (IST)", "Open for Internships & Collaborations"],
  web3FormsKey: "abd9e510-e95a-470b-8867-3f8134b0ad7c",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d507075.11542172247!2d79.76863826821504!3d6.827553088361815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae252b449969b99%3A0xa7c02f96941c3026!2sWestern%20Province!5e0!3m2!1sen!2slk!4v1772380317294!5m2!1sen!2slk",
  socials: [
    { label: "GitHub (@NimnaOfficial)", href: "https://github.com/NimnaOfficial", icon: "github" as const },
    { label: "GitLab (@nimna9c)", href: "https://gitlab.com/nimna9c", icon: "gitlab" as const },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sandanimne-k-g-l-a276aa34a", icon: "linkedin" as const },
    { label: "Stack Overflow", href: "https://stackoverflow.com/users/32839075/nimna", icon: "stackoverflow" as const },
  ],
};

export const FOOTER_DISCIPLINES = [
  "Quantum-Safe Network Security",
  "Protected AI Agent Gateways",
  "Private Offline Voice AI",
  "Scalable Cloud & Smart Hardware",
];

export const FOOTER_PLATFORMS = [
  { label: "GitHub", href: "https://github.com/NimnaOfficial", icon: "github" as const },
  { label: "GitLab", href: "https://gitlab.com/nimna9c", icon: "gitlab" as const },
  { label: "HyperII v3.0 Docs", href: "https://hyperii.pages.dev/", icon: "shield" as const },
  { label: "CSx-PEDIA Lab", href: "https://csx-pedia.vercel.app", icon: "orbit" as const },
  { label: "AgentGate HUD", href: "https://agentgatex.vercel.app", icon: "lock" as const },
];
