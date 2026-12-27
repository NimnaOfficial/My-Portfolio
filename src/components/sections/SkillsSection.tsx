import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  AudioWaveform,
  Server,
  Cpu,
  Globe,
  Database,
  Sparkles,
  Plus,
  Minus,
} from "lucide-react";
import { useInView } from "motion/react";
import { CORE_FOCUS_PILLARS, TECH_STREAM_TOP, TECH_STREAM_BOTTOM } from "../../data/skills";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";
import { KineticHeading } from "../ui/KineticHeading";

export const SkillsSection: React.FC = () => {
  const { reducedMotion, tier } = usePerformance();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.15 });

  const [activeIdx, setActiveIdx] = useState(0);
  const [autoEnabled, setAutoEnabled] = useState(!reducedMotion);
  const [hovered, setHovered] = useState(false);

  // Viewport-gated slow sequential auto-expand (0% off-screen work!)
  useEffect(() => {
    if (!autoEnabled || !inView || hovered || reducedMotion) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % CORE_FOCUS_PILLARS.length);
      }
    }, 4800);
    return () => clearInterval(id);
  }, [autoEnabled, inView, hovered, reducedMotion]);

  const renderIcon = (icon: (typeof CORE_FOCUS_PILLARS)[number]["icon"], isOpen: boolean) => {
    const cls = `w-[18px] h-[18px] shrink-0 text-[var(--accent-cyan)] transition-transform duration-300 ${
      isOpen ? "scale-115 drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]" : ""
    }`;
    switch (icon) {
      case "shield":
        return <ShieldCheck className={cls} />;
      case "wave":
        return <AudioWaveform className={cls} />;
      case "server":
        return <Server className={cls} />;
      case "cpu":
        return <Cpu className={cls} />;
      case "globe":
        return <Globe className={cls} />;
      case "database":
        return <Database className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`relative py-[clamp(70px,10vh,128px)] cv-auto ${!inView ? "anim-paused" : ""}`}
    >
      <div className="max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)]">
        <div className="flex flex-col items-center text-center mb-12 gap-3.5">
          <span className="font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral">
            [ TECHNICAL CAPABILITIES // FULL-STACK ARSENAL ]
          </span>
          <KineticHeading
            lines={["CORE FOCUS"]}
            className="font-display font-extrabold text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] tracking-[-0.03em]"
          />
          <LiquidButton
            variant="ghost"
            id="skills-cycle-toggle"
            aria-pressed={autoEnabled}
            onClick={() => setAutoEnabled((v) => !v)}
            className="px-4 py-2 font-mono-code text-[0.72rem] tracking-[0.12em] min-h-[40px]"
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                autoEnabled ? "bg-emerald-400 status-led-pulse" : "bg-slate-400"
              }`}
              aria-hidden="true"
            />
            <span>{autoEnabled ? "AUTO-EXPAND: ON" : "AUTO-EXPAND: PAUSED"}</span>
          </LiquidButton>
        </div>

        <div
          className="flex flex-col"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {CORE_FOCUS_PILLARS.map((pillar, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div
                key={pillar.num}
                className={`relative border-t border-[var(--hairline)] last:border-b transition-colors duration-200 ${
                  isOpen ? "bg-[var(--bg-wash)]" : ""
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIdx(idx)}
                  className="w-full py-6 px-3 min-[901px]:px-5 grid grid-cols-[36px_minmax(0,1fr)_28px] min-[901px]:grid-cols-[54px_minmax(0,1fr)_28px] items-center gap-3 text-left"
                >
                  <span className="font-mono-code text-[0.82rem] font-semibold text-[var(--accent-cyan)] tabular-num">
                    {pillar.num}
                  </span>
                  <span className="flex items-center gap-3 min-w-0 font-display font-bold text-[clamp(1.05rem,1.9vw,1.45rem)] leading-snug">
                    {renderIcon(pillar.icon, isOpen)}
                    <span className="min-w-0 [text-wrap:balance]">{pillar.title}</span>
                  </span>
                  <span className="flex items-center justify-center text-[var(--accent-cyan)]">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 min-[901px]:pl-[86px] min-[901px]:pr-12 pb-6 text-[0.96rem] leading-[1.75] text-[var(--text-secondary)] max-w-[70ch] max-[900px]:text-center max-[900px]:mx-auto [text-wrap:pretty]">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                {isOpen && autoEnabled && inView && !hovered && tier !== "eco" && (
                  <div className="h-[2px] w-full overflow-hidden">
                    <div className="lava-bar-shell h-full w-full">
                      <div className="lava-bar-flow" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dual Automated Counter-Scrolling Kinetic Tech Streams (Paused off-screen & Eco) */}
      <div className="mt-16 space-y-4 overflow-hidden select-none" aria-label="Technology Arsenal">
        <div
          className="overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          }}
        >
          <div className="marquee-left-track gap-6 font-display font-extrabold text-[clamp(1.1rem,2.4vw,1.8rem)] tracking-[0.06em] text-[var(--text-secondary)] opacity-75">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
                {TECH_STREAM_TOP.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className="text-[var(--accent-cyan)] text-sm">✦</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          className="overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          }}
        >
          <div className="marquee-right-track gap-5 font-mono-code text-[0.78rem] tracking-[0.14em] text-[var(--text-muted)]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-5 pr-5" aria-hidden={dup === 1}>
                {TECH_STREAM_BOTTOM.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className="text-[var(--accent-violet)]">/</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
