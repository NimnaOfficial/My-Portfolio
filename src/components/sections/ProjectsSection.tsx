import React, { useEffect, useMemo, useRef, useState } from "react";
import { AppWindow, ChevronUp, ChevronDown, Globe } from "lucide-react";
import { m, AnimatePresence, useInView } from "motion/react";
import { PROJECTS, PROJECT_FILTERS, type ProjectCategory } from "../../data/projects";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";
import { LavaBar } from "../ui/LavaBar";
import { GitHubIcon, TelegramIcon } from "../icons/BrandIcons";

export const ProjectsSection: React.FC = () => {
  const { activeProjectIndex, setActiveProjectIndex, openDemoWindow } = usePortfolio();
  const { reducedMotion } = usePerformance();

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.15 });

  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [autoplay, setAutoplay] = useState(!reducedMotion);
  const [hovered, setHovered] = useState(false);

  const filtered = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const currentProject =
    filtered.find((p) => p.index === activeProjectIndex) || filtered[0] || PROJECTS[0];

  const posInFiltered = Math.max(
    0,
    filtered.findIndex((p) => p.index === currentProject.index)
  );

  const stepProject = (dir: 1 | -1) => {
    const nextIdx = (posInFiltered + dir + filtered.length) % filtered.length;
    setActiveProjectIndex(filtered[nextIdx].index);
  };

  // Viewport-gated autoplay (0% CPU when scrolled away!)
  useEffect(() => {
    if (!autoplay || !inView || hovered || reducedMotion || filtered.length <= 1) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActiveProjectIndex(filtered[(posInFiltered + 1) % filtered.length].index);
      }
    }, 6500);
    return () => clearInterval(id);
  }, [autoplay, inView, hovered, reducedMotion, filtered, posInFiltered, setActiveProjectIndex]);

  const progressPct = ((posInFiltered + 1) / Math.max(filtered.length, 1)) * 100;
  const isTelegram = currentProject.liveLink?.includes("t.me/");

  return (
    <section
      ref={sectionRef}
      id="projects"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden py-[clamp(90px,12vh,150px)] cv-auto ${!inView ? "anim-paused" : ""}`}
    >
      {/* Top & Bottom Seamless Drifting Smoked Motion Veils (No Hard Border Lines) */}
      <div
        aria-hidden="true"
        className="smoke-veil-top pointer-events-none absolute -top-4 -inset-x-[10%] h-36 z-[3]"
      />
      <div
        aria-hidden="true"
        className="smoke-veil-bottom pointer-events-none absolute -bottom-4 -inset-x-[10%] h-36 z-[3]"
      />

      {/* Lazy Single Active Cinema Backdrop (90% less image RAM on low-end devices!) */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <AnimatePresence mode="wait">
          <m.img
            key={currentProject.id}
            src={currentProject.bgImage}
            alt=""
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 25% 50%, rgba(5,5,10,0.68) 0%, rgba(5,5,10,0.92) 78%)",
          }}
        />
      </div>

      {/* Main Content Shell (Wide 1680px desktop cinema width) */}
      <div className="relative z-[4] max-w-[1640px] mx-auto px-[clamp(18px,4vw,56px)] text-[#f4f5fa]">
        {/* Top Filter & Autoplay Bar */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 max-[900px]:flex-col max-[900px]:text-center">
            <div className="flex items-center gap-4">
              <span className="font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral">
                04 // FLAGSHIP SYSTEMS
              </span>
              <span className="font-mono-code text-[0.8rem] text-slate-300 tabular-num">
                {String(posInFiltered + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full pb-1.5 border-b border-white/10 journey-scroll-hidden">
              {PROJECT_FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setFilter(f.key);
                      const first = f.key === "all" ? PROJECTS[0] : PROJECTS.find((p) => p.category === f.key);
                      if (first) setActiveProjectIndex(first.index);
                    }}
                    className={`relative px-3 py-1.5 font-mono-code text-[0.78rem] whitespace-nowrap transition-colors min-h-[38px] ${
                      active ? "text-white font-semibold" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {f.label}
                    {active && (
                      <m.span
                        layoutId="proj-filter-bar"
                        transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                        className="absolute left-0 right-0 -bottom-[7px] h-[2px] rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <LiquidButton
              variant="ghost"
              id="autoplay-toggle"
              aria-pressed={autoplay}
              onClick={() => setAutoplay((v) => !v)}
              className="px-4 py-1.5 font-mono-code text-[0.72rem] tracking-[0.14em] text-white min-h-[40px]"
            >
              <span className={`w-2 h-2 rounded-full ${autoplay ? "bg-emerald-400 status-led-pulse" : "bg-slate-400"}`} />
              <span>{autoplay ? "AUTO" : "PAUSED"}</span>
            </LiquidButton>
          </div>

          <LavaBar percent={progressPct} heightClass="h-[3px]" />
        </div>

        {/* 2-Column Cinema Layout */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,1.25fr)_minmax(310px,0.75fr)] gap-10 min-[901px]:gap-14 items-center">
          {/* Left: Active Architecture Story */}
          <AnimatePresence mode="wait">
            <m.div
              key={currentProject.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="min-w-0 max-[900px]:flex max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center"
            >
              <div className="flex flex-wrap max-[900px]:justify-center gap-x-3 gap-y-1.5 mb-5 font-mono-code text-[0.72rem] tracking-[0.1em] uppercase text-cyan-300/90">
                {currentProject.tags.map((tag) => (
                  <span key={tag}>// {tag}</span>
                ))}
              </div>

              <h2 className="font-display font-extrabold text-[clamp(1.7rem,3.8vw,3.3rem)] leading-[1.06] tracking-[-0.03em] text-white mb-5 [text-wrap:balance]">
                {currentProject.title}
              </h2>

              <p className="text-[clamp(0.96rem,1.2vw,1.08rem)] leading-[1.78] text-slate-300 max-w-[62ch] mb-8 [text-wrap:pretty]">
                {currentProject.desc}
              </p>

              <div className="flex flex-wrap items-center max-[900px]:justify-center gap-4">
                <LiquidButton
                  variant="primary"
                  href={currentProject.repoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 text-[0.9rem] min-h-[48px]"
                >
                  <GitHubIcon className="w-4 h-4 ic-gh" />
                  <span>Explore Repository ↗</span>
                </LiquidButton>

                {currentProject.liveLink && (
                  <LiquidButton
                    variant="ghost"
                    href={currentProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!currentProject.externalOnly) {
                        e.preventDefault();
                        openDemoWindow({
                          url: currentProject.liveLink,
                          title: currentProject.title,
                          note: currentProject.desc.slice(0, 128) + "...",
                        });
                      }
                    }}
                    className="px-6 py-3.5 text-[0.9rem] text-white min-h-[48px]"
                  >
                    {isTelegram ? (
                      <TelegramIcon className="w-4 h-4 ic-send" />
                    ) : currentProject.externalOnly ? (
                      <Globe className="w-4 h-4 ic-lift" />
                    ) : (
                      <AppWindow className="w-4 h-4 ic-lift" />
                    )}
                    <span>{currentProject.liveLabel || "Preview Live Demo"}</span>
                  </LiquidButton>
                )}
              </div>
            </m.div>
          </AnimatePresence>

          {/* Right: 3D Isometric Deck (Desktop) / Snap Strip (Mobile) */}
          <div className="flex flex-col items-center gap-3 min-w-0 w-full">
            <button
              type="button"
              onClick={() => stepProject(-1)}
              aria-label="Previous System"
              className="hidden min-[901px]:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 text-slate-200 transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>

            <div className="iso-deck-stage w-full min-[901px]:max-h-[470px] min-[901px]:overflow-y-auto max-[900px]:overflow-x-auto max-[900px]:snap-x max-[900px]:snap-mandatory journey-scroll-hidden py-2">
              <div className="iso-deck-track flex min-[901px]:flex-col max-[900px]:flex-row gap-3.5 px-1">
                {filtered.map((proj, idx) => {
                  const active = proj.index === currentProject.index;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveProjectIndex(proj.index)}
                      className={`iso-card group relative flex items-center gap-3.5 p-3 rounded-2xl text-left max-[900px]:w-[240px] max-[900px]:shrink-0 max-[900px]:snap-center border overflow-hidden ${
                        active
                          ? "is-active bg-white/[0.11] border-cyan-400/55"
                          : "bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.07]"
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="electric-flash absolute left-0 inset-y-2 w-[3px] rounded-full bg-gradient-to-b from-violet-400 via-cyan-400 to-pink-400 shadow-[0_0_12px_#22d3ee]"
                        />
                      )}
                      <img
                        src={proj.thumbImage}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-14 h-14 rounded-xl object-cover shrink-0 bg-slate-900"
                      />
                      <div className="min-w-0">
                        <span className="block font-mono-code text-[0.68rem] text-cyan-300 tabular-num">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h4 className="font-display font-bold text-[0.95rem] text-white truncate">
                          {proj.shortTitle}
                        </h4>
                        <p className="text-[0.76rem] text-slate-400 truncate">
                          {proj.shortSubtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepProject(1)}
              aria-label="Next System"
              className="hidden min-[901px]:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 text-slate-200 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
