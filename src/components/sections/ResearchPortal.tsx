import React, { useRef, useState } from "react";
import { ShieldCheck, BarChart3, Server, AppWindow, Globe } from "lucide-react";
import { m, AnimatePresence, useInView } from "motion/react";
import { CSX_PILLARS, type CsxPillarKey } from "../../data/research";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";
import { KineticHeading } from "../ui/KineticHeading";
import { GitHubIcon } from "../icons/BrandIcons";

export const ResearchPortal: React.FC = () => {
  const { openDemoWindow } = usePortfolio();
  const { reducedMotion, tier } = usePerformance();

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.15 });
  const [activeKey, setActiveKey] = useState<CsxPillarKey>("security");

  const activePillar = CSX_PILLARS.find((p) => p.key === activeKey) || CSX_PILLARS[0];

  const haloGrad =
    activeKey === "empirical"
      ? "radial-gradient(circle at 45% 45%, rgba(52,211,153,0.28) 0%, rgba(34,211,238,0.12) 45%, transparent 72%)"
      : activeKey === "neural"
      ? "radial-gradient(circle at 45% 45%, rgba(244,114,182,0.28) 0%, rgba(139,92,246,0.14) 45%, transparent 72%)"
      : "radial-gradient(circle at 45% 45%, rgba(139,92,246,0.3) 0%, rgba(34,211,238,0.14) 45%, transparent 72%)";

  const renderPillarIcon = (icon: (typeof CSX_PILLARS)[number]["icon"]) => {
    const cls = "w-4 h-4 shrink-0 text-[var(--accent-cyan)]";
    if (icon === "chart") return <BarChart3 className={cls} />;
    if (icon === "server") return <Server className={cls} />;
    return <ShieldCheck className={cls} />;
  };

  return (
    <section
      ref={sectionRef}
      id="research"
      className={`relative max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)] py-[clamp(70px,10vh,128px)] cv-auto ${
        !inView ? "anim-paused" : ""
      }`}
    >
      <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(280px,0.88fr)_minmax(0,1.12fr)] gap-[clamp(36px,6vw,92px)] items-center">
        {/* Left: Living Gyroscopic Orbital Aperture */}
        <div className="relative flex items-center justify-center min-h-[280px] min-[901px]:min-h-[360px]">
          <button
            type="button"
            id="csx-portal-orb"
            onClick={() => openDemoWindow({ key: "csxpedia" })}
            aria-label="Open CSx-PEDIA Live Portal Window"
            className="group relative w-[clamp(250px,28vw,350px)] h-[clamp(250px,28vw,350px)] rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full transition-[background] duration-500"
              style={{
                background: haloGrad,
                animation:
                  reducedMotion || tier === "eco"
                    ? "none"
                    : "portalHaloBreathe 9s ease-in-out infinite alternate",
              }}
            />
            <svg viewBox="0 0 360 360" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <defs>
                <linearGradient id="portal-ga" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
                <linearGradient id="portal-gb" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="55%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <circle
                cx="180"
                cy="180"
                r="164"
                fill="none"
                stroke="url(#portal-ga)"
                strokeWidth="1.5"
                strokeDasharray="24 14 6 12"
                style={{
                  transformOrigin: "180px 180px",
                  animation: reducedMotion || tier === "eco" ? "none" : "gpuSpin 32s linear infinite",
                }}
              />
              <circle
                cx="180"
                cy="180"
                r="134"
                fill="none"
                stroke="url(#portal-gb)"
                strokeWidth="1.8"
                strokeDasharray="16 12"
                className="electric-flash"
                style={{
                  transformOrigin: "180px 180px",
                  animation: reducedMotion || tier === "eco" ? "none" : "gpuSpinRev 22s linear infinite",
                }}
              />
              <circle
                cx="180"
                cy="180"
                r="104"
                fill="none"
                stroke="url(#portal-ga)"
                strokeWidth="1.2"
                strokeDasharray="8 10"
                style={{
                  transformOrigin: "180px 180px",
                  animation: reducedMotion || tier === "eco" ? "none" : "gpuSpin 18s linear infinite",
                }}
              />
            </svg>

            <span className="relative z-10 w-[56%] h-[56%] rounded-full flex flex-col items-center justify-center gap-1.5 text-center px-3 bg-[var(--bg-surface)] border border-white/10">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[0.66rem] tracking-[0.16em] text-[var(--accent-cyan)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 status-led-pulse" />
                LIVE NODE
              </span>
              <span className="font-display font-extrabold text-[1.15rem] text-spectral">
                CSx-PEDIA
              </span>
              <span className="font-mono-code text-[0.66rem] tracking-[0.08em] text-[var(--text-primary)] tabular-num">
                {activePillar.stat}
              </span>
              <span className="font-mono-code text-[0.64rem] tracking-[0.14em] text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)] transition-colors">
                CLICK TO ENTER ⧉
              </span>
            </span>
          </button>
        </div>

        {/* Right: Minimal Interactive 3-Pillar Research Switcher */}
        <div className="min-w-0 max-[900px]:flex max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center">
          <span className="inline-block font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral mb-3">
            05 // RESEARCH GATEWAY
          </span>
          <KineticHeading
            lines={["CSx-PEDIA", "Research Portal."]}
            className="font-display font-extrabold text-[clamp(2rem,4.2vw,3.45rem)] leading-[1.04] tracking-[-0.03em] mb-4 [text-wrap:balance]"
          />
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={activePillar.key}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="text-[0.98rem] leading-[1.72] text-[var(--text-secondary)] max-w-[60ch] mb-7 [text-wrap:pretty]"
            >
              {activePillar.summary}
            </m.p>
          </AnimatePresence>

          <div className="w-full max-w-[560px] flex flex-col gap-2.5 mb-8" role="tablist" aria-label="CSx-PEDIA Research Pillars">
            {CSX_PILLARS.map((p) => {
              const active = p.key === activeKey;
              return (
                <button
                  key={p.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveKey(p.key)}
                  onMouseEnter={() => setActiveKey(p.key)}
                  className={`flex max-[900px]:flex-col items-start max-[900px]:items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left max-[900px]:text-center transition-[background-color,transform] duration-200 border-l-2 max-[900px]:border-l-0 max-[900px]:border-t-2 ${
                    active
                      ? "bg-[var(--bg-wash)] border-[var(--accent-cyan)]"
                      : "border-transparent hover:bg-[var(--bg-wash)]"
                  }`}
                >
                  <span className="font-mono-code text-[0.76rem] font-semibold text-[var(--accent-cyan)] tabular-num shrink-0 mt-0.5">
                    {p.num}
                  </span>
                  <span className="flex flex-col gap-0.5 min-w-0">
                    <strong className="inline-flex items-center max-[900px]:justify-center gap-2 font-display text-[0.98rem] text-[var(--text-primary)]">
                      {renderPillarIcon(p.icon)}
                      <span>{p.title}</span>
                    </strong>
                    <span className="text-[0.84rem] text-[var(--text-secondary)]">
                      {p.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center max-[900px]:justify-center gap-x-6 gap-y-4">
            <LiquidButton
              variant="primary"
              id="csx-window-btn"
              onClick={() => openDemoWindow({ key: "csxpedia" })}
              className="px-6 py-3.5 text-[0.9rem] min-h-[48px]"
            >
              <AppWindow className="w-4 h-4 ic-lift" />
              <span>Open Portal Window</span>
            </LiquidButton>

            <a
              href="https://csx-pedia.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.9rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
            >
              <Globe className="w-4 h-4 ic-lift" />
              <span>Visit Full Site ↗</span>
            </a>

            <a
              href={activePillar.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.9rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
            >
              <GitHubIcon className="w-4 h-4 ic-gh" />
              <span>Source ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
