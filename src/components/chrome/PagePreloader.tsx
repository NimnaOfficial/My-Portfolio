import React, { useEffect, useState } from "react";
import { usePerformance } from "../../context/PerformanceContext";

export const PagePreloader: React.FC = () => {
  const { tier, reducedMotion } = usePerformance();
  const skip = reducedMotion || tier === "eco";
  const [pct, setPct] = useState(skip ? 100 : 0);
  const [done, setDone] = useState(skip);
  const [removed, setRemoved] = useState(skip);

  useEffect(() => {
    if (skip) return;
    const start = performance.now();
    const duration = 480;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setDone(true), 90);
        window.setTimeout(() => setRemoved(true), 600);
      }
    };

    rafId = requestAnimationFrame(tick);
    const hardStop = window.setTimeout(() => {
      setDone(true);
      setRemoved(true);
    }, 1250);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(hardStop);
    };
  }, [skip]);

  if (removed) return null;

  const statusText =
    pct < 35 ? "INITIALIZING SYSTEMS" : pct < 75 ? "CALIBRATING LIQUID FIELD" : pct < 100 ? "VERIFYING INTERFACE" : "READY";

  return (
    <div
      id="page-preloader"
      aria-hidden="true"
      className={`fixed inset-0 z-[10050] flex items-center justify-center transition-[opacity,transform] duration-500 ease-out ${
        done ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 45%, rgba(18, 22, 48, 0.98) 0%, var(--bg-canvas) 75%)",
      }}
    >
      <div className="w-[min(300px,82vw)] flex flex-col items-center gap-4">
        <div className="font-display text-2xl font-extrabold tracking-[0.14em]">
          SANDANIMNE<span className="text-spectral">.</span>
        </div>
        <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: "var(--hairline)" }}>
          <div className="lava-bar-shell h-full" style={{ width: `${pct}%` }}>
            <div className="lava-bar-flow" />
          </div>
        </div>
        <div className="w-full flex items-center justify-between font-mono-code text-[11px] tracking-[0.14em]" style={{ color: "var(--text-muted)" }}>
          <span>{statusText}</span>
          <span className="tabular-num font-semibold" style={{ color: "var(--accent-cyan)" }}>
            {String(pct).padStart(2, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
};
