import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { m, useInView } from "motion/react";
import { JOURNEY_FILTERS, JOURNEY_MILESTONES, type JourneyCategory } from "../../data/journey";
import { usePortfolio } from "../../context/PortfolioContext";
import { KineticHeading } from "../ui/KineticHeading";

const MAX_VISIBLE_JOURNEY = 10;

export const JourneySection: React.FC = () => {
  const { showToast } = usePortfolio();
  const [filter, setFilter] = useState<JourneyCategory>("all");
  const [capHeight, setCapHeight] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [atBottom, setAtBottom] = useState(false);
  const [spinePct, setSpinePct] = useState(14);

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.1 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const visibleItems = useMemo(
    () =>
      filter === "all"
        ? JOURNEY_MILESTONES
        : JOURNEY_MILESTONES.filter((item) => item.category === filter),
    [filter]
  );

  const extraCount = Math.max(0, visibleItems.length - MAX_VISIBLE_JOURNEY);

  const updateScrollState = useCallback(() => {
    const box = containerRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;
    const top = box.scrollTop;
    const maxTop = box.scrollHeight - box.clientHeight;
    setIsScrolled(top > 8);
    setAtBottom(maxTop <= 2 || top >= maxTop - 8);

    const innerRect = inner.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    const anchor = Math.min(window.innerHeight * 0.58, boxRect.bottom - 36);
    const pct = Math.min(100, Math.max(8, ((anchor - innerRect.top) / Math.max(inner.scrollHeight, 1)) * 100));
    setSpinePct(pct);
  }, []);

  const syncCapHeight = useCallback(() => {
    if (extraCount <= 0) {
      setCapHeight(null);
      return;
    }
    const first = itemRefs.current[0];
    const tenth = itemRefs.current[MAX_VISIBLE_JOURNEY - 1];
    if (first && tenth) {
      const h = Math.ceil(tenth.getBoundingClientRect().bottom - first.getBoundingClientRect().top + 8);
      setCapHeight(Math.max(420, h));
    }
  }, [extraCount]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      syncCapHeight();
      updateScrollState();
    }, 100);
    window.addEventListener("resize", syncCapHeight);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", syncCapHeight);
      window.removeEventListener("scroll", updateScrollState);
    };
  }, [syncCapHeight, updateScrollState, visibleItems.length]);

  const maskStyle =
    extraCount > 0
      ? !isScrolled && !atBottom
        ? "linear-gradient(180deg, #000 0%, #000 94%, transparent 100%)"
        : isScrolled && !atBottom
        ? "linear-gradient(180deg, transparent 0%, #000 4%, #000 94%, transparent 100%)"
        : "linear-gradient(180deg, transparent 0%, #000 4%, #000 100%)"
      : undefined;

  return (
    <section
      ref={sectionRef}
      id="journey"
      className={`relative max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)] py-[clamp(70px,10vh,128px)] cv-auto ${
        !inView ? "anim-paused" : ""
      }`}
    >
      <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-6 items-end mb-10 max-[900px]:text-center">
        <div>
          <span className="inline-block font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral mb-3">
            02 // CHRONOLOGY
          </span>
          <KineticHeading
            lines={["Engineering Journey"]}
            className="font-display font-extrabold text-[clamp(2rem,4.2vw,3.45rem)] leading-[1.04] tracking-[-0.03em] [text-wrap:balance]"
          />
        </div>
        <p className="text-[clamp(0.96rem,1.2vw,1.06rem)] leading-[1.7] text-[var(--text-secondary)] max-w-[54ch] max-[900px]:mx-auto [text-wrap:pretty]">
          From hands-on computer hardware diagnostics and academic system defenses to global coding competitions, published data research, quantum-safe networking, and AI security platforms.
        </p>
      </div>

      {/* Discipline Filter Tabs */}
      <div className="flex max-[900px]:justify-center mb-10">
        <div
          id="timeline-filters"
          className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full pb-2 border-b border-[var(--hairline)] journey-scroll-hidden"
        >
          {JOURNEY_FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  setFilter(f.key);
                  if (containerRef.current) containerRef.current.scrollTop = 0;
                  showToast(`CHRONOLOGY // ${f.label.toUpperCase()}`);
                }}
                className={`relative px-3.5 py-2 text-[0.8rem] font-mono-code whitespace-nowrap transition-colors min-h-[44px] ${
                  active
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {f.label}
                {active && (
                  <m.span
                    layoutId="journey-tab-bar"
                    transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                    className="absolute left-0 right-0 -bottom-[9px] h-[2px] rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Borderless 10-Item Scrollable Stream (Hidden Scrollbar) */}
      <div
        ref={containerRef}
        id="timeline-container"
        role="region"
        tabIndex={0}
        aria-label="Engineering Journey — Latest to Oldest"
        onScroll={updateScrollState}
        className="relative overflow-y-auto overflow-x-hidden overscroll-contain journey-scroll-hidden"
        style={{
          maxHeight: capHeight ? `${capHeight}px` : undefined,
          WebkitMaskImage: maskStyle,
          maskImage: maskStyle,
        }}
      >
        <div
          ref={innerRef}
          id="timeline-inner"
          className="relative flex flex-col gap-2 min-[901px]:pl-14 max-[900px]:pl-0"
        >
          {/* Molten Flowing Vertical Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden min-[901px]:block absolute top-4 bottom-6 left-3 w-[2px] rounded-full bg-[var(--hairline)] overflow-hidden"
          >
            <div
              className="relative w-full rounded-full overflow-hidden transition-[height] duration-150"
              style={{ height: `${spinePct}%` }}
            >
              <div className="lava-spine-flow" />
            </div>
          </div>

          {visibleItems.map((item, idx) => {
            const dotLit = idx === 0 || (idx / Math.max(visibleItems.length, 1)) * 100 <= spinePct;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--spot-x", `${(e.clientX - rect.left).toFixed(0)}px`);
                  e.currentTarget.style.setProperty("--spot-y", `${(e.clientY - rect.top).toFixed(0)}px`);
                }}
                className="timeline-aurora-entry py-6 px-5 rounded-2xl hover:bg-[var(--bg-wash)] border-b border-[var(--hairline)] last:border-b-0 max-[900px]:text-center"
              >
                <span
                  aria-hidden="true"
                  className={`hidden min-[901px]:block absolute -left-[49px] top-8 w-3 h-3 rounded-full transition-colors ${
                    dotLit
                      ? "bg-cyan-400 shadow-[0_0_12px_#22d3ee] electric-flash"
                      : "bg-[var(--bg-canvas)] border-2 border-cyan-400/60"
                  }`}
                />

                <div className="flex flex-wrap items-center max-[900px]:justify-center gap-x-4 gap-y-1 mb-2 font-mono-code">
                  <span className="text-[0.74rem] font-semibold tracking-[0.12em] text-[var(--accent-cyan)] tabular-num">
                    {item.date}
                  </span>
                  <span className="text-[0.68rem] tracking-[0.14em] text-[var(--accent-violet)]">
                    {item.flag}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[clamp(1.18rem,1.8vw,1.5rem)] leading-snug tracking-[-0.02em] mb-1.5 [text-wrap:balance]">
                  {item.title}
                </h3>

                <p className="font-mono-code text-[0.76rem] text-[var(--text-muted)] mb-3">
                  {item.org}
                </p>

                <p className="text-[0.95rem] leading-[1.72] text-[var(--text-secondary)] max-w-[66ch] max-[900px]:mx-auto mb-3.5 [text-wrap:pretty]">
                  {item.body}
                </p>

                <div className="flex flex-wrap items-center max-[900px]:justify-center gap-x-2.5 gap-y-1 font-mono-code text-[0.72rem] text-[var(--text-muted)]">
                  {item.tags.map((tag, tIdx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {tIdx < item.tags.length - 1 && (
                        <span className="text-[var(--accent-cyan)] opacity-60">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {extraCount > 0 && (
        <div
          id="journey-scroll-cue"
          aria-live="polite"
          className={`mt-5 flex items-center justify-center gap-2 font-mono-code text-[0.7rem] tracking-[0.14em] text-[var(--accent-cyan)] transition-opacity ${
            atBottom ? "opacity-35" : "opacity-85"
          }`}
        >
          <span>SCROLL INSIDE JOURNEY FOR EARLIER MILESTONES (+{extraCount})</span>
          <span aria-hidden="true">↓</span>
        </div>
      )}
    </section>
  );
};
