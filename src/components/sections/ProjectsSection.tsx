import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  const { reducedMotion, tier } = usePerformance();

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.15 });

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  // Smooth drag-to-scroll with momentum inertia (never captures pointer until actual drag > 6px!)
  const dragRef = useRef({
    down: false,
    dragging: false,
    justDragged: false,
    pointerId: -1,
    startPos: 0,
    startScroll: 0,
    lastPos: 0,
    lastTs: 0,
    velocity: 0,
    momentumRaf: 0,
    curveRaf: 0,
  });

  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [autoplay, setAutoplay] = useState(!reducedMotion);
  const [hovered, setHovered] = useState(false);
  const [isDraggingDeck, setIsDraggingDeck] = useState(false);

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

  // Sculptural 3D Orbital Curved Arc Trajectory (Desktop Vertical Helix + Mobile Horizontal Arch)
  const applyCurvedArc = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    if (reducedMotion) {
      filtered.forEach((proj) => {
        const el = cardRefs.current[proj.index];
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "";
      });
      return;
    }

    const isDesktop = window.innerWidth >= 901;
    const sRect = scroller.getBoundingClientRect();

    if (!isDesktop) {
      // Mobile Horizontal Curved Orbital Arch
      const centerX = sRect.left + sRect.width * 0.5;
      const halfW = Math.max(140, sRect.width * 0.55);
      filtered.forEach((proj) => {
        const el = cardRefs.current[proj.index];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const norm = Math.max(-1.3, Math.min(1.3, (r.left + r.width * 0.5 - centerX) / halfW));
        const absN = Math.abs(norm);
        const isActive = proj.index === currentProject.index;
        const archY = Math.pow(absN, 1.4) * 18;
        const rotZ = norm * 5.2;
        const sc = isActive ? 1.03 : Math.max(0.88, 1 - absN * 0.09);
        const op = isActive ? 1 : Math.max(0.58, 0.94 - absN * 0.28);
        el.style.transform = `translate3d(0, ${archY.toFixed(1)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        el.style.opacity = op.toFixed(3);
      });
      return;
    }

    // Desktop Sweeping 3D Cylindrical Helix Arc
    const centerY = sRect.top + sRect.height * 0.5;
    const halfH = Math.max(190, sRect.height * 0.48);

    filtered.forEach((proj) => {
      const el = cardRefs.current[proj.index];
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cardCenterY = r.top + r.height * 0.5;
      const norm = Math.max(-1.45, Math.min(1.45, (cardCenterY - centerY) / halfH));
      const absN = Math.abs(norm);
      const isActive = proj.index === currentProject.index;

      // Sweeping orbital arc: focal center bows forward-left, upper/lower cards sweep deeply right & back.
      // IMPORTANT: Keep translateZ strictly > 0 so Chromium hit-testing NEVER places cards behind the z=0 scroll plane!
      const arcX = -38 + Math.pow(Math.min(1.3, absN), 1.55) * 138;
      const rotX = -norm * 23.5;
      const rotY = -12 - absN * 13.5;
      const rotZ = norm * 9.2;
      const tz = isActive ? 78 : Math.max(8, 46 - absN * 34);
      const scale = isActive ? 1.05 : Math.max(0.8, 1.01 - absN * 0.16);
      const opacity = isActive ? 1 : Math.max(0.4, 0.92 - absN * 0.44);

      el.style.transform = `translate3d(${arcX.toFixed(1)}px, 0, ${tz.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(isActive ? 60 : Math.max(10, Math.round(48 - absN * 24)));
    });
  }, [filtered, currentProject.index, reducedMotion]);

  const scheduleCurve = useCallback(() => {
    const d = dragRef.current;
    if (!d.curveRaf) {
      d.curveRaf = requestAnimationFrame(() => {
        d.curveRaf = 0;
        applyCurvedArc();
      });
    }
  }, [applyCurvedArc]);

  const scrollCardToCenter = useCallback(
    (projIndex: number, instant = false) => {
      const scroller = scrollerRef.current;
      const card = cardRefs.current[projIndex];
      if (!scroller || !card) return;
      const behavior: ScrollBehavior = instant || reducedMotion ? "auto" : "smooth";

      if (window.innerWidth < 901) {
        const targetLeft = card.offsetLeft - scroller.clientWidth / 2 + card.offsetWidth / 2;
        scroller.scrollTo({ left: Math.max(0, targetLeft), behavior });
      } else {
        const targetTop = card.offsetTop - scroller.clientHeight / 2 + card.offsetHeight / 2;
        scroller.scrollTo({ top: Math.max(0, targetTop), behavior });
      }
    },
    [reducedMotion]
  );

  const selectProject = useCallback(
    (projIndex: number) => {
      setActiveProjectIndex(projIndex);
      scrollCardToCenter(projIndex);
    },
    [setActiveProjectIndex, scrollCardToCenter]
  );

  const stepProject = useCallback(
    (dir: 1 | -1) => {
      const nextIdx = (posInFiltered + dir + filtered.length) % filtered.length;
      selectProject(filtered[nextIdx].index);
    },
    [posInFiltered, filtered, selectProject]
  );

  // Center initial project at the apex of the curved arc & sync geometry on resize/filter
  useEffect(() => {
    const t0 = window.setTimeout(() => {
      scrollCardToCenter(currentProject.index, true);
      applyCurvedArc();
    }, 60);
    window.addEventListener("resize", scheduleCurve, { passive: true });
    return () => {
      clearTimeout(t0);
      window.removeEventListener("resize", scheduleCurve);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered.length]);

  useEffect(() => {
    scheduleCurve();
    const t = window.setTimeout(applyCurvedArc, 120);
    return () => clearTimeout(t);
  }, [currentProject.index, applyCurvedArc, scheduleCurve]);

  useEffect(() => {
    const d = dragRef.current;
    return () => {
      if (d.momentumRaf) cancelAnimationFrame(d.momentumRaf);
      if (d.curveRaf) cancelAnimationFrame(d.curveRaf);
    };
  }, []);

  // Viewport-gated autoplay (0% CPU when scrolled away!)
  useEffect(() => {
    if (!autoplay || !inView || hovered || isDraggingDeck || reducedMotion || filtered.length <= 1) {
      return;
    }
    const id = window.setInterval(() => {
      if (!document.hidden) {
        stepProject(1);
      }
    }, 6500);
    return () => clearInterval(id);
  }, [autoplay, inView, hovered, isDraggingDeck, reducedMotion, filtered.length, stepProject]);

  // Keyboard ArrowLeft / ArrowRight when Projects section is in view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inView) return;
      const tag = (document.activeElement?.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") stepProject(1);
      else if (e.key === "ArrowLeft") stepProject(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, stepProject]);

  // Pointer drag-to-scroll with smooth momentum inertia — NEVER captures until dragged > 6px so clicks ALWAYS work!
  const onDeckPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || e.pointerType === "touch") return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const d = dragRef.current;
    if (d.momentumRaf) {
      cancelAnimationFrame(d.momentumRaf);
      d.momentumRaf = 0;
    }
    const isDesktop = window.innerWidth >= 901;
    d.down = true;
    d.dragging = false;
    d.pointerId = e.pointerId;
    d.startPos = isDesktop ? e.clientY : e.clientX;
    d.lastPos = d.startPos;
    d.lastTs = performance.now();
    d.startScroll = isDesktop ? scroller.scrollTop : scroller.scrollLeft;
    d.velocity = 0;
  };

  const onDeckPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    const d = dragRef.current;
    if (!d.down || !scroller) return;

    const isDesktop = window.innerWidth >= 901;
    const curPos = isDesktop ? e.clientY : e.clientX;
    const deltaTotal = curPos - d.startPos;

    if (!d.dragging && Math.abs(deltaTotal) > 6) {
      d.dragging = true;
      setIsDraggingDeck(true);
      try {
        scroller.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }

    if (d.dragging) {
      const now = performance.now();
      const dt = Math.max(8, now - d.lastTs);
      const stepDelta = curPos - d.lastPos;
      d.velocity = (stepDelta / dt) * 16;
      d.lastPos = curPos;
      d.lastTs = now;

      const target = d.startScroll - deltaTotal * 1.2;
      if (isDesktop) {
        scroller.scrollTop = target;
      } else {
        scroller.scrollLeft = target;
      }
      scheduleCurve();
    }
  };

  const endDeckDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    const d = dragRef.current;
    if (!d.down) return;
    d.down = false;

    try {
      if (scroller?.hasPointerCapture(e.pointerId)) {
        scroller.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (d.dragging) {
      d.dragging = false;
      d.justDragged = true;
      setIsDraggingDeck(false);
      window.setTimeout(() => {
        d.justDragged = false;
      }, 140);

      const isDesktop = window.innerWidth >= 901;
      let vel = -d.velocity * 1.18;
      const coast = () => {
        d.momentumRaf = 0;
        if (!scroller || Math.abs(vel) < 0.3) return;
        if (isDesktop) scroller.scrollTop += vel;
        else scroller.scrollLeft += vel;
        vel *= 0.92;
        scheduleCurve();
        d.momentumRaf = requestAnimationFrame(coast);
      };
      if (Math.abs(vel) >= 0.4) {
        d.momentumRaf = requestAnimationFrame(coast);
      }
    }
  };

  const progressPct = ((posInFiltered + 1) / Math.max(filtered.length, 1)) * 100;
  const isTelegram = currentProject.liveLink?.includes("t.me/");

  return (
    <section
      ref={sectionRef}
      id="projects"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`projects-cinema-section relative overflow-hidden py-[clamp(96px,13vh,158px)] max-[900px]:pb-28 cv-auto ${
        !inView ? "anim-paused" : ""
      }`}
    >
      {/* Top & Bottom Seamless Drifting Smoked Motion Veils (No Hard Border Lines) */}
      <div
        aria-hidden="true"
        className="smoke-veil-top pointer-events-none absolute -top-4 -inset-x-[12%] h-36 z-[3]"
      />
      <div
        aria-hidden="true"
        className="smoke-veil-bottom pointer-events-none absolute -bottom-4 -inset-x-[12%] h-36 z-[3]"
      />

      {/* Luminous Cinema Banner Backdrop (High Visibility + Single Directional Vignette + Slow Ken Burns) */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[#06070d]" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <m.img
            key={currentProject.id}
            src={currentProject.bgImage}
            alt=""
            loading="eager"
            decoding="async"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
            animate={
              reducedMotion || tier === "eco"
                ? { opacity: 0.64, scale: 1 }
                : { opacity: 0.74, scale: 1 }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 6.5, ease: "easeOut" },
            }}
            className="w-full h-full object-cover brightness-[1.08] saturate-[1.12]"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 18% 36%, rgba(124,58,237,0.18) 0%, transparent 62%), radial-gradient(ellipse 65% 60% at 86% 24%, rgba(6,182,212,0.14) 0%, transparent 58%), linear-gradient(90deg, rgba(5,5,10,0.74) 0%, rgba(5,5,10,0.34) 48%, rgba(5,5,10,0.14) 100%)",
          }}
        />
      </div>

      {/* Main Content Shell (Wide 1680px desktop cinema width) */}
      <div className="relative z-[4] max-w-[1680px] mx-auto px-[clamp(18px,4vw,56px)] text-[#f4f5fa]">
        {/* Top Filter & Autoplay Bar */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 max-[900px]:flex-col max-[900px]:text-center">
            <div className="flex items-center gap-4">
              <span className="font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral">
                04 // FLAGSHIP SYSTEMS
              </span>
              <span id="proj-counter" className="font-mono-code text-[0.82rem] text-slate-200 tabular-num">
                {String(posInFiltered + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full pb-1.5 border-b border-white/15 journey-scroll-hidden">
              {PROJECT_FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    data-proj-filter={f.key}
                    onClick={() => {
                      setFilter(f.key);
                      const first = f.key === "all" ? PROJECTS[0] : PROJECTS.find((p) => p.category === f.key);
                      if (first) selectProject(first.index);
                    }}
                    className={`relative px-3 py-2 font-mono-code text-[0.78rem] whitespace-nowrap transition-colors min-h-[44px] ${
                      active ? "text-white font-semibold" : "text-slate-300/75 hover:text-white"
                    }`}
                  >
                    {f.label}
                    {active && (
                      <m.span
                        layoutId="proj-filter-bar"
                        transition={{ type: "spring", duration: 0.38, bounce: 0 }}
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
              <span className={`w-2 h-2 rounded-full ${autoplay ? "bg-emerald-400 status-led-pulse" : "bg-amber-400"}`} />
              <span>{autoplay ? "AUTO" : "PAUSED"}</span>
            </LiquidButton>
          </div>

          <LavaBar percent={progressPct} heightClass="h-[3px]" />
        </div>

        {/* 2-Column Cinema Layout (Fluid across 1024px tablet landscape -> 1920px desktop) */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,1.14fr)_minmax(360px,460px)] xl:grid-cols-[minmax(0,1.16fr)_minmax(420px,540px)] gap-10 min-[901px]:gap-10 xl:gap-14 items-center">
          {/* Left: Active Architecture Story */}
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={currentProject.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0 max-[900px]:flex max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center"
            >
              <div className="flex flex-wrap max-[900px]:justify-center gap-x-3.5 gap-y-1.5 mb-5 font-mono-code text-[0.74rem] tracking-[0.09em] uppercase text-cyan-300">
                {currentProject.tags.map((tag) => (
                  <span key={tag}>
                    <span className="text-violet-400/80">// </span>
                    {tag}
                  </span>
                ))}
              </div>

              <h2
                id="proj-title"
                className="font-display font-extrabold text-[clamp(1.7rem,3.8vw,3.4rem)] leading-[1.06] tracking-[-0.03em] text-white mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] [text-wrap:balance]"
              >
                {currentProject.title}
              </h2>

              <p className="text-[clamp(0.96rem,1.2vw,1.08rem)] leading-[1.78] text-slate-200/90 max-w-[62ch] mb-8 [text-wrap:pretty]">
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

          {/* Right: Sculptural Sweeping 3D Orbital Arc Carousel (Desktop) / Curved Arch Strip (Mobile) */}
          <div className="relative flex flex-col items-center gap-3 min-w-0 w-full">
            <div className="hidden min-[901px]:flex items-center justify-between w-full px-6">
              <span className="font-mono-code text-[0.66rem] tracking-[0.16em] uppercase text-cyan-300/80">
                DRAG · SCROLL · CLICK ARC
              </span>
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous System"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0f111e]/75 border border-white/15 hover:border-violet-400 hover:text-cyan-300 text-slate-200 transition-[transform,color,border-color] duration-200 active:scale-[0.96]"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full">
              {/* Subtle Glowing Curved Orbital Guide Spine behind Desktop Arc */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 560"
                className="hidden min-[901px]:block pointer-events-none absolute -left-4 top-0 h-[560px] w-[140px] z-0 opacity-65"
                fill="none"
              >
                <defs>
                  <linearGradient id="proj-orbital-arc-g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
                    <stop offset="28%" stopColor="#8b5cf6" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.95" />
                    <stop offset="72%" stopColor="#f472b6" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 148 16 Q -14 280 148 544"
                  stroke="url(#proj-orbital-arc-g)"
                  strokeWidth="1.75"
                  strokeDasharray="6 8"
                />
                <circle cx="67" cy="280" r="5" fill="#22d3ee" className="electric-flash" />
                <circle cx="67" cy="280" r="13" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1" />
              </svg>

              <div
                ref={scrollerRef}
                id="proj-thumbnails"
                onScroll={scheduleCurve}
                onPointerDown={onDeckPointerDown}
                onPointerMove={onDeckPointerMove}
                onPointerUp={endDeckDrag}
                onPointerCancel={endDeckDrag}
                onClickCapture={(e) => {
                  if (dragRef.current.justDragged) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}
                className={`proj-curved-scroller relative z-[2] w-full min-[901px]:h-[560px] min-[901px]:overflow-y-auto max-[900px]:overflow-x-auto max-[900px]:snap-x max-[900px]:snap-mandatory journey-scroll-hidden max-[900px]:py-5 ${
                  isDraggingDeck ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <div className="proj-curved-track flex min-[901px]:flex-col max-[900px]:flex-row gap-4 px-2 max-[900px]:pr-10">
                  {filtered.map((proj, idx) => {
                    const active = proj.index === currentProject.index;
                    return (
                      <button
                        key={proj.id}
                        ref={(el) => {
                          cardRefs.current[proj.index] = el;
                        }}
                        type="button"
                        data-proj-index={proj.index}
                        onClick={() => selectProject(proj.index)}
                        className={`iso-card group relative flex items-center gap-3.5 min-[901px]:gap-4 p-3.5 rounded-[20px] text-left max-[900px]:w-[252px] max-[360px]:w-[228px] max-[900px]:shrink-0 max-[900px]:snap-center border overflow-hidden backdrop-blur-md cursor-pointer ${
                          active
                            ? "is-active bg-[#12152a]/88 border-cyan-400/75"
                            : "bg-[#0c0e1a]/68 border-white/12 hover:bg-[#151830]/80 hover:border-white/30"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-[16%] bottom-[16%] w-[3px] rounded-full bg-gradient-to-b from-violet-400 via-cyan-400 to-pink-400 shadow-[0_0_14px_rgba(34,211,238,0.85)] transition-transform duration-300 ${
                            active ? "scale-y-100 electric-flash" : "scale-y-0"
                          }`}
                        />
                        <img
                          src={proj.thumbImage}
                          alt=""
                          loading={idx < 4 ? "eager" : "lazy"}
                          decoding="async"
                          draggable={false}
                          className="w-[74px] h-[74px] min-[901px]:w-[82px] min-[901px]:h-[82px] rounded-[13px] object-cover shrink-0 bg-slate-900 outline outline-1 -outline-offset-1 outline-white/10 transition-transform duration-300 group-hover:scale-[1.06]"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="block font-mono-code text-[0.68rem] text-cyan-300 tracking-[0.1em] tabular-num mb-0.5">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h4 className="font-display font-bold text-[0.98rem] text-white truncate">
                            {proj.shortTitle}
                          </h4>
                          <p className="text-[0.78rem] text-slate-300/75 truncate">
                            {proj.shortSubtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepProject(1)}
              aria-label="Next System"
              className="hidden min-[901px]:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0f111e]/75 border border-white/15 hover:border-violet-400 hover:text-cyan-300 text-slate-200 transition-[transform,color,border-color] duration-200 active:scale-[0.96]"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
