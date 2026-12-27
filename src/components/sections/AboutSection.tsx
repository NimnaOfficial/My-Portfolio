import React, { useEffect, useRef, useState } from "react";
import { m, useInView } from "motion/react";
import { ABOUT_METRICS } from "../../data/profile";
import { usePerformance } from "../../context/PerformanceContext";
import { KineticHeading } from "../ui/KineticHeading";

export const AboutSection: React.FC = () => {
  const { reducedMotion } = usePerformance();
  const sectionRef = useRef<HTMLElement | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const sectionInView = useInView(sectionRef, { amount: 0.1 });
  const inView = useInView(metricsRef, { once: true, amount: 0.25 });
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (!inView || reducedMotion) {
      if (reducedMotion) setProgress(1);
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`relative max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)] py-[clamp(70px,10vh,128px)] cv-auto ${
        !sectionInView ? "anim-paused" : ""
      }`}
    >
      <m.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-[clamp(28px,5vw,76px)] items-start max-[900px]:text-center"
      >
        <div className="min-w-0">
          <span className="inline-block font-mono-code text-[0.74rem] font-semibold tracking-[0.18em] uppercase text-spectral mb-3.5">
            01 // PHILOSOPHY
          </span>
          <KineticHeading
            lines={["Build clean.", "Think scalable.", "Design intentionally."]}
            className="font-display font-extrabold text-[clamp(2rem,4.2vw,3.45rem)] leading-[1.04] tracking-[-0.03em] [text-wrap:balance]"
          />
        </div>

        <div className="min-w-0 space-y-5 text-[clamp(0.98rem,1.25vw,1.08rem)] leading-[1.78] text-[var(--text-secondary)] max-w-[65ch] max-[900px]:mx-auto [text-wrap:pretty]">
          <p>
            I am a Higher National Diploma in Software Engineering undergraduate at the{" "}
            <strong className="text-[var(--text-primary)] font-semibold">
              National Institute of Business Management (NIBM Colombo)
            </strong>
            , combining hands-on computer hardware diagnostics experience with modern backend architecture, systems programming, and interactive product design.
          </p>
          <p>
            My work covers the complete engineering stack—from leading the quantum-safe{" "}
            <strong className="text-[var(--text-primary)] font-semibold">HyperII v3.0</strong>{" "}
            networking protocol and building{" "}
            <strong className="text-[var(--text-primary)] font-semibold">AgentGate</strong> to keep autonomous AI tools safe for businesses, to training 100% private offline Sinhala speech software, fail-safe smart hardware controllers, and scalable cloud web applications.
          </p>
        </div>
      </m.div>

      {/* Open-Space Animated Count-Up Telemetry */}
      <div
        ref={metricsRef}
        id="open-metrics"
        className="mt-14 pt-10 border-t border-[var(--hairline)] grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-4 gap-8 max-[900px]:text-center"
      >
        {ABOUT_METRICS.map((mItem, idx) => {
          let display = mItem.staticDisplay || "";
          if (typeof mItem.countTo === "number") {
            const val = mItem.countTo * progress;
            display =
              (mItem.decimals
                ? val.toLocaleString("en-US", {
                    minimumFractionDigits: mItem.decimals,
                    maximumFractionDigits: mItem.decimals,
                  })
                : Math.round(val).toLocaleString("en-US")) + (mItem.suffix || "");
          }
          return (
            <div
              key={mItem.label}
              className="float-slow flex flex-col max-[900px]:items-center gap-1.5 min-w-0"
              style={{ animationDelay: `${(-1.8 * idx).toFixed(1)}s` }}
            >
              <span className="font-display font-extrabold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.02em] text-spectral tabular-num">
                {display}
              </span>
              <span className="font-mono-code text-[0.74rem] tracking-[0.06em] text-[var(--text-muted)]">
                {mItem.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
