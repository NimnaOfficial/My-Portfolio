import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";

export type PerfTier = "ultra" | "balanced" | "eco";
export type PerfPreference = "auto" | "eco" | "ultra";

interface PerformanceContextValue {
  tier: PerfTier;
  preference: PerfPreference;
  reducedMotion: boolean;
  isFinePointer: boolean;
  cyclePreference: () => PerfPreference;
}

const PerformanceContext = createContext<PerformanceContextValue | null>(null);

function detectHardwareTier(reducedMotion: boolean): PerfTier {
  if (reducedMotion) return "eco";
  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const isTouchOnly = window.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? false;

  if (saveData || cores <= 2 || (typeof mem === "number" && mem <= 2)) {
    return "eco";
  }
  if (isTouchOnly || cores <= 4 || (typeof mem === "number" && mem <= 4)) {
    return "balanced";
  }
  return "ultra";
}

export const PerformanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(any-pointer: fine)").matches ||
        !window.matchMedia("(pointer: coarse)").matches
      : true
  );

  const [preference, setPreference] = useState<PerfPreference>(() => {
    try {
      const saved = localStorage.getItem("portfolio-perf-pref");
      if (saved === "auto" || saved === "eco" || saved === "ultra") return saved;
    } catch {
      // ignore
    }
    return "auto";
  });

  const [autoTier, setAutoTier] = useState<PerfTier>(() =>
    typeof window !== "undefined" ? detectHardwareTier(reducedMotion) : "balanced"
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      setReducedMotion(mq.matches);
      setAutoTier(detectHardwareTier(mq.matches));
    };
    mq.addEventListener?.("change", onChange);

    const onTouch = () => setIsFinePointer(false);
    window.addEventListener("touchstart", onTouch, { passive: true, once: true });

    return () => {
      mq.removeEventListener?.("change", onChange);
      window.removeEventListener("touchstart", onTouch);
    };
  }, []);

  // Lightweight runtime FPS watchdog (only during first 4 seconds when on Auto + Ultra)
  useEffect(() => {
    if (preference !== "auto" || autoTier !== "ultra" || reducedMotion) return;
    let frames = 0;
    let start = performance.now();
    let rafId = 0;
    let checks = 0;

    const sample = (now: number) => {
      frames += 1;
      if (now - start >= 1200) {
        const fps = (frames * 1000) / (now - start);
        checks += 1;
        if (fps < 36) {
          setAutoTier("eco");
          return;
        }
        if (fps < 50) {
          setAutoTier("balanced");
          return;
        }
        frames = 0;
        start = now;
        if (checks >= 2) return;
      }
      rafId = requestAnimationFrame(sample);
    };

    const timer = window.setTimeout(() => {
      start = performance.now();
      rafId = requestAnimationFrame(sample);
    }, 1200);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [preference, autoTier, reducedMotion]);

  const tier: PerfTier = useMemo(() => {
    if (reducedMotion) return "eco";
    if (preference === "eco") return "eco";
    if (preference === "ultra") return "ultra";
    return autoTier;
  }, [reducedMotion, preference, autoTier]);

  useEffect(() => {
    document.documentElement.setAttribute("data-perf", tier);
  }, [tier]);

  const cyclePreference = useCallback(() => {
    const order: PerfPreference[] = ["auto", "eco", "ultra"];
    let nextPref: PerfPreference = "auto";
    setPreference((prev) => {
      nextPref = order[(order.indexOf(prev) + 1) % order.length];
      try {
        localStorage.setItem("portfolio-perf-pref", nextPref);
      } catch {
        // ignore
      }
      return nextPref;
    });
    return nextPref;
  }, []);

  return (
    <PerformanceContext.Provider
      value={{ tier, preference, reducedMotion, isFinePointer, cyclePreference }}
    >
      {children}
    </PerformanceContext.Provider>
  );
};

export function usePerformance(): PerformanceContextValue {
  const ctx = useContext(PerformanceContext);
  if (!ctx) throw new Error("usePerformance must be used within PerformanceProvider");
  return ctx;
}
