import React, { useEffect, useState } from "react";
import { RotateCw, ExternalLink, X } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { LIVE_DEMOS } from "../../data/projects";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";

export const LiveDemoModal: React.FC = () => {
  const { demoModalOpen, activeDemo, openDemoWindow, closeDemoWindow } = usePortfolio();
  const { reducedMotion } = usePerformance();
  const [vp, setVp] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [reloadNonce, setReloadNonce] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!demoModalOpen) return;
    setLoading(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const fallback = window.setTimeout(() => setLoading(false), 3000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDemoWindow();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(fallback);
      window.removeEventListener("keydown", onKey);
    };
  }, [demoModalOpen, activeDemo.url, reloadNonce, closeDemoWindow]);

  const vpWidth = vp === "mobile" ? "390px" : vp === "tablet" ? "768px" : "100%";

  return (
    <AnimatePresence>
      {demoModalOpen && (
        <m.div
          key="demo-backdrop"
          id="demo-window-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-window-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDemoWindow();
          }}
          className="fixed inset-0 z-[2200] flex items-center justify-center p-3 min-[901px]:p-6 bg-black/75 backdrop-blur-md overscroll-contain"
        >
          <m.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[1220px] h-[88vh] h-[88dvh] rounded-2xl overflow-hidden flex flex-col border border-white/15"
            style={{ backgroundColor: "var(--bg-canvas)" }}
          >
        {/* Window Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--hairline)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h3 id="demo-window-title" className="font-display font-bold text-sm truncate">
                {activeDemo.title}
              </h3>
              <span className="hidden sm:block font-mono-code text-[11px] text-[var(--text-muted)] truncate">
                {activeDemo.url}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden min-[901px]:inline-flex items-center rounded-full p-0.5 bg-[var(--bg-wash)]">
              {(["desktop", "tablet", "mobile"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setVp(mode)}
                  className={`px-2.5 py-1 rounded-full font-mono-code text-[11px] transition-colors ${
                    vp === mode
                      ? "bg-[var(--accent-cyan)] text-[#05050a] font-semibold"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {mode === "desktop" ? "Desktop" : mode === "tablet" ? "768px" : "390px"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              aria-label="Reload live preview"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] min-[901px]:min-w-[38px] min-[901px]:min-h-[38px] rounded-full hover:bg-[var(--bg-wash)] active:scale-[0.96]"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            <a
              href={activeDemo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-[var(--bg-wash)] font-mono-code text-[11px] text-[var(--accent-cyan)] hover:underline"
            >
              <span>Full Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              id="demo-close-btn"
              type="button"
              onClick={closeDemoWindow}
              aria-label="Close Live Demo Window"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] min-[901px]:min-w-[38px] min-[901px]:min-h-[38px] rounded-full hover:bg-[var(--bg-wash)] active:scale-[0.96]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Instant Live Demo Switcher */}
        <div className="flex items-center gap-1.5 px-4 py-2 overflow-x-auto border-b border-[var(--hairline)] journey-scroll-hidden">
          {LIVE_DEMOS.map((d) => {
            const active =
              activeDemo.url.replace(/\/$/, "") === d.url.replace(/\/$/, "");
            return (
              <button
                key={d.key}
                type="button"
                onClick={() => openDemoWindow({ key: d.key })}
                className={`px-3 py-2 min-h-[40px] rounded-full font-mono-code text-[11px] whitespace-nowrap transition-colors ${
                  active
                    ? "bg-cyan-400/20 text-[var(--accent-cyan)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {d.chipLabel}
              </button>
            );
          })}
        </div>

        {/* Preview Stage */}
        <div className="relative flex-1 bg-black/40 flex justify-center overflow-hidden">
          {loading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/60 font-mono-code text-xs text-cyan-300">
              <div className="w-6 h-6 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
              <span>CONNECTING TO LIVE DEPLOYMENT...</span>
            </div>
          )}
          <iframe
            key={`${activeDemo.url}-${reloadNonce}`}
            src={activeDemo.url}
            title="Live Project Demo Viewport"
            onLoad={() => setLoading(false)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ width: vpWidth }}
            className="h-full border-0 bg-white transition-[width] duration-300"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t border-[var(--hairline)] font-mono-code text-[11px] text-[var(--text-muted)]">
          <span className="truncate">{activeDemo.note}</span>
          <a
            href={activeDemo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent-cyan)] hover:underline shrink-0"
          >
            Prefer full screen? Launch in new tab ↗
          </a>
        </div>
      </m.div>
    </m.div>
      )}
    </AnimatePresence>
  );
};
