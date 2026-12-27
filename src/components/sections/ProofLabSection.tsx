import React, { useEffect, useState, useRef } from "react";
import { ShieldCheck, AudioWaveform, LockKeyhole, ExternalLink } from "lucide-react";
import { m, AnimatePresence, useInView } from "motion/react";
import {
  HYPERII_STAGES,
  ASR_METERS,
  AGENTGATE_STEPS,
  type ProofTabKey,
} from "../../data/research";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";
import { LavaBar } from "../ui/LavaBar";
import { KineticHeading } from "../ui/KineticHeading";
import { GitHubIcon } from "../icons/BrandIcons";

export const ProofLabSection: React.FC = () => {
  const { activeProofTab, setActiveProofTab } = usePortfolio();
  const { reducedMotion } = usePerformance();

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const isVisible = useInView(sectionRef, { amount: 0.1 });

  const [hyperiiStage, setHyperiiStage] = useState(0);
  const [agentMode, setAgentMode] = useState<"allow" | "block">("allow");
  const traceTimers = useRef<number[]>([]);

  const runHyperiiTrace = () => {
    traceTimers.current.forEach(clearTimeout);
    traceTimers.current = [];
    if (reducedMotion) {
      setHyperiiStage(4);
      return;
    }
    setHyperiiStage(0);
    HYPERII_STAGES.forEach((_, idx) => {
      const id = window.setTimeout(() => setHyperiiStage(idx), idx * 380);
      traceTimers.current.push(id);
    });
  };

  useEffect(() => {
    if (inView) runHyperiiTrace();
    return () => traceTimers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const activeStageObj = HYPERII_STAGES[hyperiiStage] || HYPERII_STAGES[0];

  const tabs: { key: ProofTabKey; label: string; icon: React.ReactNode }[] = [
    { key: "hyperii", label: "01 · HyperII Security", icon: <ShieldCheck className="w-4 h-4 shrink-0" /> },
    { key: "asr", label: "02 · Offline Voice AI", icon: <AudioWaveform className="w-4 h-4 shrink-0" /> },
    { key: "agentgate", label: "03 · AI Safety Gate", icon: <LockKeyhole className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <section
      ref={sectionRef}
      id="proof"
      className={`relative max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)] py-[clamp(70px,10vh,128px)] cv-auto ${
        !isVisible ? "anim-paused" : ""
      }`}
    >
      <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-6 items-end mb-10 max-[900px]:text-center">
        <div>
          <span className="inline-block font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral mb-3">
            01B // LIVE PROOF LAB
          </span>
          <KineticHeading
            lines={["Inspect Real Results,", "Not Just Promises."]}
            className="font-display font-extrabold text-[clamp(2rem,4.2vw,3.45rem)] leading-[1.04] tracking-[-0.03em] [text-wrap:balance]"
          />
        </div>
        <p className="text-[clamp(0.96rem,1.2vw,1.06rem)] leading-[1.7] text-[var(--text-secondary)] max-w-[54ch] max-[900px]:mx-auto [text-wrap:pretty]">
          Test interactive walkthroughs and measured results from shipped work—showing how private data stays protected, how offline voice AI runs without cloud fees, and how unsafe AI actions are stopped automatically.
        </p>
      </div>

      {/* Tab Selector */}
      <div className="flex max-[900px]:justify-center mb-10">
        <div
          id="proof-tabs"
          role="tablist"
          aria-label="Select live system architecture trace"
          className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full pb-2 border-b border-[var(--hairline)] journey-scroll-hidden"
        >
          {tabs.map((tab) => {
            const active = activeProofTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveProofTab(tab.key)}
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-[0.82rem] font-mono-code whitespace-nowrap transition-colors min-h-[42px] ${
                  active
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {active && (
                  <m.span
                    layoutId="proof-tab-bar"
                    transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                    className="absolute left-0 right-0 -bottom-[9px] h-[2px] rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* PANEL SWAP WITH SMOOTH MOTION CROSS-FADE */}
      <AnimatePresence mode="wait" initial={false}>
      {/* PANEL 1: HYPERII SECURITY PIPELINE */}
      {activeProofTab === "hyperii" && (
        <m.figure
          key="panel-hyperii"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <figcaption className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[var(--hairline)] max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center">
            <div className="max-w-[62ch] min-w-0">
              <span className="block font-mono-code text-[0.7rem] tracking-[0.14em] uppercase text-[var(--accent-cyan)] mb-2">
                VERIFIED SECURITY PIPELINE // PUBLISHED ON CRATES.IO &amp; NPM (V3.0 GA)
              </span>
              <h3 className="font-display font-bold text-[clamp(1.35rem,2.4vw,2rem)] leading-tight mb-2.5">
                Quantum-Safe Data Pipeline &amp; AI Guardrails
              </h3>
              <p className="text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
                Every message passes through five automatic security checks: quantum-safe key locking, tamper-proof encryption, duplicate-packet blocking, permission checks, and strict isolation of untrusted AI data—written in fast, memory-safe Rust.
              </p>
            </div>
            <div className="flex flex-wrap items-center max-[900px]:justify-center gap-5 shrink-0">
              <LiquidButton variant="primary" id="run-hyperii-trace" onClick={runHyperiiTrace} className="px-5 py-3 text-[0.88rem] min-h-[46px]">
                <span>Run live security trace ↗</span>
              </LiquidButton>
              <a
                href="https://hyperii.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[0.88rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <span>Open protocol docs</span>
                <ExternalLink className="w-3.5 h-3.5 ic-lift" />
              </a>
            </div>
          </figcaption>

          <div className="overflow-x-auto journey-scroll-hidden">
            <svg
              id="hyperii-svg"
              viewBox="0 0 960 220"
              className="w-full min-w-[620px] h-auto"
              role="img"
              aria-label="HyperII v3.0 five-stage quantum-safe security pipeline"
            >
              <defs>
                <linearGradient id="hyperii-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <line x1="86" y1="96" x2="874" y2="96" stroke="var(--hairline-strong)" strokeWidth="2" />
              <line
                id="hyperii-wire-fill"
                x1="86"
                y1="96"
                x2="874"
                y2="96"
                stroke="url(#hyperii-beam-grad)"
                strokeWidth="3"
                strokeDasharray="788"
                strokeDashoffset={activeStageObj.offset}
                className="electric-flash"
                style={{ transition: "stroke-dashoffset 360ms cubic-bezier(0.16, 1, 0.3, 1)" }}
              />
              <circle
                cx={activeStageObj.cx}
                cy="96"
                r="7"
                fill="#22d3ee"
                className="electric-flash"
                style={{ transition: "cx 360ms cubic-bezier(0.16, 1, 0.3, 1)" }}
              />
              {HYPERII_STAGES.map((st, idx) => {
                const passed = idx <= hyperiiStage;
                const active = idx === hyperiiStage;
                return (
                  <g key={st.step} transform={`translate(${st.cx}, 96)`}>
                    <circle
                      r="22"
                      fill={active ? "rgba(34,211,238,0.16)" : "var(--bg-wash)"}
                      stroke={passed ? "#22d3ee" : "var(--hairline-strong)"}
                      strokeWidth={active ? "2" : "1.2"}
                    />
                    <circle r="6.5" fill={passed ? "#22d3ee" : "var(--text-muted)"} />
                    <text y="-36" textAnchor="middle" fill="var(--accent-cyan)" fontSize="11" fontFamily="var(--font-mono)">
                      {st.step}
                    </text>
                    <text y="46" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="var(--font-display)">
                      {st.main}
                    </text>
                    <text y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="11.5" fontFamily="var(--font-mono)">
                      {st.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--hairline)] max-[900px]:flex-col max-[900px]:text-center">
            <div className="font-mono-code text-[0.78rem] text-[var(--accent-emerald)]" aria-live="polite">
              {activeStageObj.msg}
            </div>
            <div className="flex flex-wrap items-center max-[900px]:justify-center gap-5 font-mono-code text-[0.76rem] text-[var(--text-muted)]">
              <span className="tabular-num"><strong className="text-[var(--text-primary)]">12</strong> Rust Modules</span>
              <span className="tabular-num"><strong className="text-[var(--text-primary)]">SLSA L3</strong> Verified Builds</span>
              <span className="tabular-num"><strong className="text-[var(--text-primary)]">Zero-Copy</strong> Speed</span>
            </div>
          </div>
        </m.figure>
      )}

      {/* PANEL 2: OFFLINE VOICE AI BENCHMARK & MOLTEN LAVA METERS */}
      {activeProofTab === "asr" && (
        <m.figure
          key="panel-asr"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <figcaption className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[var(--hairline)] max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center">
            <div className="max-w-[62ch] min-w-0">
              <span className="block font-mono-code text-[0.7rem] tracking-[0.14em] uppercase text-[var(--accent-cyan)] mb-2">
                VERIFIED BENCHMARK // V1.0-GOLD · 100% OFFLINE
              </span>
              <h3 className="font-display font-bold text-[clamp(1.35rem,2.4vw,2rem)] leading-tight mb-2.5">
                Private Offline Sinhala Voice Engine
              </h3>
              <p className="text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
                Six structured training rounds reduced model error from <strong className="text-[var(--text-primary)]">1.5096 down to 0.1225</strong> (<strong className="text-[var(--text-primary)]">0.00% test word error</strong> on target speech). Compressing the model to <strong className="text-[var(--text-primary)]">90.5 MB</strong> lets it transcribe 5.5x faster than real time on a normal CPU—with zero internet connection or monthly API costs.
              </p>
            </div>
            <LiquidButton
              variant="primary"
              href="https://github.com/NimnaOfficial/Sinhala-asr-plugin"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-[0.88rem] min-h-[46px]"
            >
              <GitHubIcon className="w-4 h-4 ic-gh" />
              <span>Inspect project repo ↗</span>
            </LiquidButton>
          </figcaption>

          <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 items-center">
            <div>
              <div className="font-mono-code text-[0.7rem] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-3 max-[900px]:text-center">
                TRAINING ERROR REDUCTION (ROUND 1 → ROUND 6 · MEASURED)
              </div>
              <svg viewBox="0 0 600 230" className="w-full h-auto" role="img" aria-label="Training error decreasing from 1.5096 in round 1 to 0.1225 in round 6">
                <defs>
                  <linearGradient id="asr-area-g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="asr-line-g" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="60%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>
                <line x1="48" y1="34" x2="540" y2="34" stroke="var(--hairline)" />
                <line x1="48" y1="110" x2="540" y2="110" stroke="var(--hairline)" />
                <line x1="48" y1="186" x2="540" y2="186" stroke="var(--hairline)" />
                <text x="40" y="38" textAnchor="end" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">1.6</text>
                <text x="40" y="114" textAnchor="end" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">0.8</text>
                <text x="40" y="190" textAnchor="end" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">0.0</text>
                <path d="M 64 42 C 145 78, 225 126, 304 148 C 384 166, 456 172, 524 174 L 524 186 L 64 186 Z" fill="url(#asr-area-g)" />
                <path d="M 64 42 C 145 78, 225 126, 304 148 C 384 166, 456 172, 524 174" fill="none" stroke="url(#asr-line-g)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="64" cy="42" r="5.5" fill="#a78bfa" />
                <text x="76" y="36" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-mono)">1.5096 (Round 1)</text>
                <circle cx="524" cy="174" r="6" fill="#34d399" />
                <text x="524" y="156" textAnchor="end" fill="#34d399" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">0.1225 · 0.00% Test Error</text>
                {["R1", "R2", "R3", "R4", "R5", "R6 Final"].map((lbl, i) => (
                  <text key={lbl} x={64 + i * 92} y="210" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">
                    {lbl}
                  </text>
                ))}
              </svg>
            </div>

            <div className="space-y-6">
              {ASR_METERS.map((meter) => (
                <div key={meter.label} className="space-y-2 max-[900px]:text-center">
                  <div className="flex flex-wrap items-baseline justify-between max-[900px]:justify-center gap-2 text-[0.84rem]">
                    <span className="text-[var(--text-secondary)]">{meter.label}</span>
                    <strong className="font-mono-code text-[var(--text-primary)] tabular-num">{meter.value}</strong>
                  </div>
                  <LavaBar percent={meter.pct} heightClass="h-2" showTip />
                  <p className="font-mono-code text-[0.72rem] text-[var(--text-muted)]">{meter.note}</p>
                </div>
              ))}
            </div>
          </div>
        </m.figure>
      )}

      {/* PANEL 3: AGENTGATE SAFETY SIMULATOR */}
      {activeProofTab === "agentgate" && (
        <m.figure
          key="panel-agentgate"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <figcaption className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[var(--hairline)] max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center">
            <div className="max-w-[62ch] min-w-0">
              <span className="block font-mono-code text-[0.7rem] tracking-[0.14em] uppercase text-[var(--accent-cyan)] mb-2">
                INTERACTIVE SECURITY SIMULATOR // CHOREO CLOUD IAM
              </span>
              <h3 className="font-display font-bold text-[clamp(1.35rem,2.4vw,2rem)] leading-tight mb-2.5">
                Automatic Safety Gate for AI Agents
              </h3>
              <p className="text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
                Compare a normal approved request against an unauthorized takeover attempt to see how AgentGate checks identity, enforces permission rules, limits request volume, and halts risky AI actions before they touch business data.
              </p>
            </div>
            <div className="flex flex-wrap items-center max-[900px]:justify-center gap-4 shrink-0">
              <LiquidButton variant="primary" id="sim-agent-allow" onClick={() => setAgentMode("allow")} className="px-5 py-3 text-[0.86rem] min-h-[46px]">
                <span>Test approved request</span>
              </LiquidButton>
              <button
                type="button"
                id="sim-agent-block"
                onClick={() => setAgentMode("block")}
                className="text-[0.86rem] font-medium text-pink-400 hover:text-pink-300 transition-colors min-h-[44px] px-2"
              >
                Test blocked threat ↗
              </button>
            </div>
          </figcaption>

          <div className="grid grid-cols-1 min-[901px]:grid-cols-5 gap-3.5">
            {AGENTGATE_STEPS.map((st, idx) => {
              const status =
                agentMode === "allow"
                  ? "passed"
                  : idx < 2
                  ? "passed"
                  : idx === 2
                  ? "blocked"
                  : "halted";
              const accent =
                status === "passed"
                  ? "border-emerald-400/40 bg-emerald-400/[0.05]"
                  : status === "blocked"
                  ? "border-pink-500/60 bg-pink-500/[0.08]"
                  : "border-[var(--hairline)] opacity-55";

              return (
                <div
                  key={st.idx}
                  className={`rounded-2xl border p-4 flex flex-col max-[900px]:items-center max-[900px]:text-center gap-1.5 transition-colors ${accent} ${
                    status === "passed" ? "float-slow" : ""
                  }`}
                  style={status === "passed" ? { animationDelay: `${(-1.2 * idx).toFixed(1)}s` } : undefined}
                >
                  <span className="font-mono-code text-[0.7rem] text-[var(--accent-cyan)] tabular-num">
                    {st.idx}
                  </span>
                  <span className="font-display font-bold text-[0.95rem]">{st.name}</span>
                  <span
                    className={`font-mono-code text-[0.72rem] ${
                      status === "passed"
                        ? "text-emerald-400"
                        : status === "blocked"
                        ? "text-pink-400 font-semibold"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {agentMode === "allow" ? st.allowVerdict : st.blockVerdict}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--hairline)] max-[900px]:flex-col max-[900px]:text-center">
            <div
              id="agentgate-status"
              className={`font-mono-code text-[0.78rem] ${
                agentMode === "allow" ? "text-emerald-400" : "text-pink-400"
              }`}
              aria-live="polite"
            >
              {agentMode === "allow"
                ? "APPROVED // Verified AI request cleared all 5 safety checks and was recorded in the audit log."
                : "BLOCKED // Unauthorized AI permission attempt was stopped automatically before touching business systems."}
            </div>
            <div className="flex flex-wrap items-center max-[900px]:justify-center gap-5 font-mono-code text-[0.76rem] text-[var(--text-muted)]">
              <span><strong className="text-[var(--text-primary)]">Isolated</strong> Non-Root Docker</span>
              <span><strong className="text-[var(--text-primary)]">OpenAPI 3.0.3</strong> Governance</span>
              <a
                href="https://agentgatex.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-cyan)] hover:underline"
              >
                Launch Live 3D HUD ↗
              </a>
            </div>
          </div>
        </m.figure>
      )}
      </AnimatePresence>
    </section>
  );
};
