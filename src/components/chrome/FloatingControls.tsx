import React, { useEffect, useState } from "react";
import { ArrowUp, Orbit, Grid3x3, Waves, Gauge } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";

export const FloatingControls: React.FC = () => {
  const { fieldMode, cycleFieldMode, toastMessage, toastVisible, showToast, scrollToSection } =
    usePortfolio();
  const { tier, preference, cyclePreference } = usePerformance();

  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafPending = false;
    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollPct(Math.min(100, Math.max(0, (y / max) * 100)));
        setShowTop(y > 420);
        rafPending = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fieldLabel =
    fieldMode === "vortex"
      ? "FIELD: VORTEX"
      : fieldMode === "mesh"
      ? "FIELD: MESH"
      : "FIELD: FLUX";

  const perfLabel =
    preference === "auto"
      ? `FX: AUTO (${tier.toUpperCase()})`
      : preference === "eco"
      ? "FX: ECO LITE"
      : "FX: ULTRA";

  const perfShortLabel =
    preference === "auto"
      ? tier.toUpperCase()
      : preference === "eco"
      ? "ECO"
      : "ULTRA";

  return (
    <>
      {/* Top Molten Lava Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[1100] pointer-events-none" aria-hidden="true">
        <div className="lava-bar-shell h-full" style={{ width: `${scrollPct}%` }}>
          <div className="lava-bar-flow" />
        </div>
      </div>

      {/* Floating Status Toast */}
      <div
        id="hud-toast"
        role="status"
        aria-live="polite"
        className={`fixed z-[1050] right-5 max-[900px]:left-4 max-[900px]:right-4 top-[calc(76px+env(safe-area-inset-top,0px))] inline-flex items-center justify-center gap-2.5 px-4 py-2 rounded-full font-mono-code text-[11px] tracking-[0.12em] uppercase transition-[opacity,transform] duration-300 pointer-events-none ${
          toastVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
        style={{
          backgroundColor: "var(--bg-overlay)",
          color: "var(--text-primary)",
          boxShadow: "0 12px 28px -8px rgba(0, 0, 0, 0.35)",
          border: "1px solid var(--hairline)",
        }}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 status-led-pulse shrink-0" aria-hidden="true" />
        <span>{toastMessage}</span>
      </div>

      {/* Bottom-Left Controls: Interactive Field Switcher + Eco/Ultra Performance Toggle */}
      <div className="fixed z-[950] left-[calc(12px+env(safe-area-inset-left,0px))] sm:left-[calc(16px+env(safe-area-inset-left,0px))] bottom-[calc(14px+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(18px+env(safe-area-inset-bottom,0px))] flex items-center gap-2 max-w-[calc(100vw-82px)]">
        {tier !== "eco" && (
          <LiquidButton
            variant="ghost"
            id="bg-pattern-btn"
            onClick={cycleFieldMode}
            className="min-h-[44px] min-w-[44px] px-3 sm:px-3.5 py-2 font-mono-code text-[11px] tracking-[0.11em]"
            aria-label={`Switch interactive background pattern (${fieldLabel})`}
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 status-led-pulse shrink-0" aria-hidden="true" />
            {fieldMode === "vortex" ? (
              <Orbit className="w-3.5 h-3.5 shrink-0 icon-spin-slow" />
            ) : fieldMode === "mesh" ? (
              <Grid3x3 className="w-3.5 h-3.5 shrink-0 ic-lift" />
            ) : (
              <Waves className="w-3.5 h-3.5 shrink-0 ic-lift" />
            )}
            <span className="hidden sm:inline">{fieldLabel}</span>
          </LiquidButton>
        )}

        <LiquidButton
          variant="ghost"
          id="perf-mode-btn"
          onClick={() => {
            const next = cyclePreference();
            showToast(
              next === "eco"
                ? "PERFORMANCE // ECO LITE MODE (MAX BATTERY & SPEED)"
                : next === "ultra"
                ? "PERFORMANCE // ULTRA GPU MODE"
                : "PERFORMANCE // AUTO HARDWARE SCALING"
            );
          }}
          className="min-h-[44px] px-3 sm:px-3.5 py-2 font-mono-code text-[11px] tracking-[0.1em]"
          aria-label={`Toggle Graphics Performance Mode (${perfLabel})`}
          title="Switch Performance Mode (Auto / Eco Lite / Ultra)"
        >
          <Gauge className="w-3.5 h-3.5 shrink-0 text-[var(--accent-cyan)] ic-lift" />
          <span className="hidden sm:inline">{perfLabel}</span>
          <span className="sm:hidden">{perfShortLabel}</span>
        </LiquidButton>
      </div>

      {/* Bottom-Right Floating Back-to-Top */}
      <LiquidButton
        variant="ghost"
        id="back-to-top"
        onClick={() => scrollToSection("#")}
        aria-label="Return to top"
        className={`fixed z-[950] right-[calc(12px+env(safe-area-inset-right,0px))] sm:right-[calc(16px+env(safe-area-inset-right,0px))] bottom-[calc(14px+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(18px+env(safe-area-inset-bottom,0px))] w-11 h-11 p-0 transition-[opacity,transform] duration-300 ${
          showTop ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-[18px] h-[18px] ic-lift" />
      </LiquidButton>
    </>
  );
};
