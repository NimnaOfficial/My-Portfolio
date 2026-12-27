import React, { useEffect, useRef, useState } from "react";
import { FlaskConical, Send, ShieldCheck, Orbit, Layers, FileText, Terminal } from "lucide-react";
import { m, AnimatePresence, useInView } from "motion/react";
import { LENS_PROFILES, ROLE_SLIDES, type VisitorLensKey } from "../../data/profile";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";

const LINE1 = "HI, I'M";
const LINE2 = "SANDANIMNE";
const FULL_LEN = LINE1.length + LINE2.length;

export const HeroSection: React.FC = () => {
  const { activeLens, setActiveLens, openResumeModal, openCmd, scrollToSection } = usePortfolio();
  const { reducedMotion, tier } = usePerformance();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.1 });

  const [typedCount, setTypedCount] = useState(reducedMotion ? FULL_LEN : 0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [rolePaused, setRolePaused] = useState(false);

  // Smooth looping typewriter on "HI, I'M\nSANDANIMNE_" (zero vertical shift)
  useEffect(() => {
    if (reducedMotion) {
      setTypedCount(FULL_LEN);
      return;
    }
    let count = 0;
    let phase: "typing-full" | "hold" | "deleting" | "typing-name" = "typing-full";
    let timer = 0;

    const tick = () => {
      if (document.hidden) {
        timer = window.setTimeout(tick, 320);
        return;
      }
      if (phase === "typing-full" || phase === "typing-name") {
        count += 1;
        setTypedCount(count);
        if (count >= FULL_LEN) {
          phase = "hold";
          timer = window.setTimeout(tick, 3800);
        } else {
          timer = window.setTimeout(tick, phase === "typing-full" ? 48 : 72);
        }
      } else if (phase === "hold") {
        phase = "deleting";
        timer = window.setTimeout(tick, 60);
      } else {
        count -= 1;
        setTypedCount(count);
        if (count <= LINE1.length + 1) {
          phase = "typing-name";
          timer = window.setTimeout(tick, 420);
        } else {
          timer = window.setTimeout(tick, 40);
        }
      }
    };

    timer = window.setTimeout(tick, tier === "eco" ? 80 : 480);
    return () => clearTimeout(timer);
  }, [reducedMotion, tier]);

  // Smooth vertical slide discipline reel
  useEffect(() => {
    if (reducedMotion || rolePaused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setRoleIndex((prev) => (prev + 1) % ROLE_SLIDES.length);
      }
    }, 2900);
    return () => clearInterval(id);
  }, [reducedMotion, rolePaused]);

  const part1 = LINE1.slice(0, Math.min(typedCount, LINE1.length));
  const part2 = typedCount > LINE1.length ? LINE2.slice(0, typedCount - LINE1.length) : "";
  const profile = LENS_PROFILES[activeLens];

  const renderCtaIcon = () => {
    switch (profile.ctaIcon) {
      case "send":
        return <Send className="w-4 h-4 shrink-0 ic-send" />;
      case "shield":
        return <ShieldCheck className="w-4 h-4 shrink-0 ic-lift" />;
      case "orbit":
        return <Orbit className="w-4 h-4 shrink-0 icon-spin-slow" />;
      default:
        return <FlaskConical className="w-4 h-4 shrink-0 ic-lift" />;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`relative min-h-screen-safe flex flex-col justify-center max-w-[1360px] mx-auto px-[clamp(16px,4.5vw,56px)] pt-[calc(var(--nav-h)+32px+env(safe-area-inset-top,0px))] pb-20 max-[900px]:pb-28 ${
        !inView ? "anim-paused" : ""
      }`}
    >
      <div className="flex flex-col items-start max-[900px]:items-center max-[900px]:text-center">
        {/* Live Eyebrow */}
        <m.div
          initial={reducedMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.34, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 status-led-pulse shrink-0" aria-hidden="true" />
          <span className="font-mono-code text-[0.72rem] tracking-[0.16em] uppercase text-[var(--text-muted)]">
            K.G.L. SANDANIMNE // NIBM COLOMBO // OPEN FOR SYSTEMS &amp; ENGINEERING ROLES
          </span>
        </m.div>

        {/* Hero Looping Typewriter Headline (zero layout shift via min-h) */}
        <h1
          id="hero-text"
          className="font-display font-extrabold tracking-[-0.03em] leading-[1.02] text-[clamp(1.65rem,6.4vw,5.4rem)] min-h-[2.08em] text-spectral mb-4"
        >
          {part1}
          {typedCount > LINE1.length && <br />}
          {part2}
          <span
            aria-hidden="true"
            className="inline-block text-[var(--accent-cyan)]"
            style={{ animation: reducedMotion ? "none" : "gpuCaretBlink 0.9s steps(2, start) infinite" }}
          >
            _
          </span>
        </h1>

        {/* Restored Smooth Vertical Slide Discipline Reel */}
        <div
          className="flex items-center gap-3.5 max-[900px]:flex-col max-[900px]:gap-1.5 mb-5 w-full"
          onMouseEnter={() => setRolePaused(true)}
          onMouseLeave={() => setRolePaused(false)}
        >
          <span className="font-mono-code text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-[var(--text-muted)] shrink-0">
            ENGINEERING
          </span>
          <div className="relative h-[2.7rem] max-[480px]:h-[3.2rem] flex-1 max-[900px]:w-full overflow-hidden flex items-center max-[900px]:justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={roleIndex}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -18 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[clamp(1.05rem,2.1vw,1.6rem)] leading-[1.38] text-spectral"
              >
                {ROLE_SLIDES[roleIndex]}
              </m.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Executive Plain-English Subtitle */}
        <m.p
          id="hero-subtitle"
          initial={reducedMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.36, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(0.98rem,1.3vw,1.14rem)] leading-[1.7] max-w-[62ch] text-[var(--text-secondary)] mb-7 [text-wrap:pretty]"
        >
          {profile.subtitle}
        </m.p>

        {/* Adaptive Visitor Lens Switcher */}
        <m.div
          initial={reducedMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.36, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[780px] mb-8 flex flex-col items-start max-[900px]:items-center gap-3"
        >
          <div className="flex flex-wrap items-center max-[900px]:justify-center gap-3 w-full">
            <span className="font-mono-code text-[0.7rem] font-semibold tracking-[0.16em] text-[var(--text-muted)] shrink-0">
              TAILOR VIEW
            </span>
            <div
              id="audience-lens"
              role="tablist"
              aria-label="Tailor portfolio view by visitor role"
              className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1.5 border-b border-[var(--hairline)] journey-scroll-hidden"
            >
              {(Object.keys(LENS_PROFILES) as VisitorLensKey[]).map((key) => {
                const item = LENS_PROFILES[key];
                const active = activeLens === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLens(key)}
                    className={`relative px-3 py-2 text-[0.8rem] font-medium whitespace-nowrap transition-colors min-h-[44px] ${
                      active
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <m.span
                        layoutId="lens-underline"
                        transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                        className="absolute left-0 right-0 -bottom-[7px] h-[2px] rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="lens-signals"
            aria-live="polite"
            className="flex flex-wrap items-center max-[900px]:flex-col max-[900px]:gap-1.5 gap-x-3 gap-y-1 text-[0.82rem] font-mono-code text-[var(--text-secondary)]"
          >
            {profile.signals.map((sig, idx) => (
              <React.Fragment key={sig.strong}>
                <span>
                  <strong className="text-[var(--accent-cyan)] font-semibold">{sig.strong}</strong>{" "}
                  {sig.text}
                </span>
                {idx < profile.signals.length - 1 && (
                  <span className="max-[900px]:hidden text-[var(--text-muted)]" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </m.div>

        {/* Hero Action Bar */}
        <m.div
          initial={reducedMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.38, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center max-[900px]:justify-center gap-x-6 gap-y-4"
        >
          <LiquidButton
            variant="primary"
            id="hero-primary-cta"
            href={profile.ctaHref}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(profile.ctaHref);
            }}
            className="px-6 py-3.5 text-[0.92rem] min-h-[48px]"
          >
            {renderCtaIcon()}
            <span>{profile.ctaLabel}</span>
          </LiquidButton>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#projects");
            }}
            className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
          >
            <Layers className="w-4 h-4 shrink-0 ic-lift" />
            <span>Explore 13 systems ↗</span>
          </a>

          <button
            type="button"
            id="hero-resume-btn"
            onClick={openResumeModal}
            className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
          >
            <FileText className="w-4 h-4 shrink-0 ic-lift" />
            <span>Open official CV ↗</span>
          </button>

          <button
            type="button"
            id="hero-cmd-btn"
            onClick={openCmd}
            className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
          >
            <Terminal className="w-4 h-4 shrink-0 ic-lift" />
            <span>Command</span>
            <kbd className="font-mono-code text-[0.7rem] px-1.5 py-0.5 rounded bg-[var(--bg-wash)] text-[var(--accent-cyan)]">
              ⌘K
            </kbd>
          </button>
        </m.div>
      </div>

      {/* Restored Signature Animated Vertical Scroll Light-Beam Cue */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("#about");
        }}
        aria-label="Scroll to philosophy section"
        className="hidden min-[901px]:flex items-center gap-3 absolute right-[clamp(18px,4.5vw,56px)] bottom-9 text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors"
      >
        <span className="relative w-[2px] h-11 rounded-full bg-[var(--hairline-strong)] overflow-hidden" aria-hidden="true">
          <span className="scroll-cue-beam absolute inset-x-0 top-0 h-5 rounded-full bg-gradient-to-b from-transparent via-cyan-400 to-violet-400" />
        </span>
        <span className="font-mono-code text-[0.66rem] tracking-[0.22em] uppercase">SCROLL</span>
      </a>
    </section>
  );
};
