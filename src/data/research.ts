export type ProofTabKey = "hyperii" | "asr" | "agentgate";
export type CsxPillarKey = "security" | "empirical" | "neural";

export const HYPERII_STAGES = [
  {
    step: "STEP 01",
    main: "Client SDK",
    sub: "@hyperii/client",
    cx: 86,
    offset: 788,
    msg: "STEP 01 // Browser SDK packages the message cleanly with zero extra memory copies.",
  },
  {
    step: "STEP 02",
    main: "Quantum Key Lock",
    sub: "ML-KEM-768 + X25519",
    cx: 283,
    offset: 591,
    msg: "STEP 02 // Quantum-safe key lock established (hybrid ML-KEM-768 + X25519).",
  },
  {
    step: "STEP 03",
    main: "Tamper-Proof Seal",
    sub: "ChaCha20-Poly1305",
    cx: 480,
    offset: 394,
    msg: "STEP 03 // Payload sealed with tamper-proof encryption (ChaCha20-Poly1305).",
  },
  {
    step: "STEP 04",
    main: "Replay Guard",
    sub: "64-Pkt + BLAKE3",
    cx: 677,
    offset: 197,
    msg: "STEP 04 // Duplicate & replayed packets rejected automatically (BLAKE3 check).",
  },
  {
    step: "STEP 05",
    main: "AI Safety Gate",
    sub: "Verified Delivery",
    cx: 874,
    offset: 0,
    msg: "VERIFIED // Permissions confirmed & untrusted AI data isolated safely (SLSA L3).",
  },
];

export const ASR_METERS = [
  {
    label: "Transcription Speed (CPU)",
    value: "5.5x faster than live speech (0.18x RTF)",
    pct: 18,
    note: "Processes 1 minute of audio in ~11 seconds locally",
  },
  {
    label: "Compact Offline Model Size",
    value: "90.5 MB (INT8 ONNX)",
    pct: 34,
    note: "100% private · Zero cloud fees or external servers",
  },
  {
    label: "Real-Time Studio Audio Plugin",
    value: "2.48 µs delay / buffer",
    pct: 12,
    note: "Built for DaVinci Resolve, Premiere Pro, OBS & audio DAWs",
  },
];

export const AGENTGATE_STEPS = [
  { idx: "01", name: "Identity Check", allowVerdict: "Identity Verified", blockVerdict: "Identity Present" },
  { idx: "02", name: "Signature Proof", allowVerdict: "Signature Valid", blockVerdict: "Signature Valid" },
  { idx: "03", name: "Permission Rules", allowVerdict: "Permission Granted", blockVerdict: "Blocked · Overreach" },
  { idx: "04", name: "Rate Limit", allowVerdict: "Within Usage Limit", blockVerdict: "Stopped Automatically" },
  { idx: "05", name: "Run & Audit Log", allowVerdict: "Approved & Logged", blockVerdict: "Quarantined & Logged" },
];

export interface CsxPillarInfo {
  key: CsxPillarKey;
  num: string;
  title: string;
  subtitle: string;
  stat: string;
  summary: string;
  source: string;
  icon: "shield" | "chart" | "server";
}

export const CSX_PILLARS: CsxPillarInfo[] = [
  {
    key: "security",
    num: "01",
    title: "Password Psychology & Security",
    subtitle: "Why human memory patterns create predictable credentials",
    stat: ">90% PATTERN BIAS",
    summary:
      "Investigating why people choose predictable passwords—measuring human memory limits and keyboard patterns to design safer authentication systems inside CSx-PEDIA.",
    source: "https://github.com/NimnaOfficial/CSx-PEDIA",
    icon: "shield",
  },
  {
    key: "empirical",
    num: "02",
    title: "Published Behavioral Study (322 Participants)",
    subtitle: "NIBM statistical research on algorithmic feed dependency",
    stat: "51.8% VARIANCE · N=322",
    summary:
      "A 32-page NIBM research study across 322 participants quantifying how social-media recommendation algorithms drive digital dependency (IBM SPSS, p < 0.001).",
    source: "https://github.com/NimnaOfficial/StatisticsForComputing",
    icon: "chart",
  },
  {
    key: "neural",
    num: "03",
    title: "Offline AI & Multi-Standard APIs",
    subtitle: "Private voice AI blueprints & REST / GraphQL / gRPC / SOAP",
    stat: "4 API STANDARDS · 90.5 MB AI",
    summary:
      "Connecting REST, GraphQL, gRPC, and SOAP enterprise APIs alongside blueprints for 100% offline speech recognition and neural equation discovery.",
    source: "https://github.com/NimnaOfficial/CSx-PEDIA",
    icon: "server",
  },
];
