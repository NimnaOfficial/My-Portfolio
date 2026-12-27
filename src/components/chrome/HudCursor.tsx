import React, { useEffect, useRef } from "react";
import { usePerformance } from "../../context/PerformanceContext";

export const HudCursor: React.FC = () => {
  const { tier, isFinePointer, reducedMotion } = usePerformance();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const crossRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  const enabled = isFinePointer && !reducedMotion && tier !== "eco";

  useEffect(() => {
    if (!enabled || !rootRef.current) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let ready = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!ready && rootRef.current) {
        curX = mouseX;
        curY = mouseY;
        ready = true;
        rootRef.current.classList.add("is-ready");
      }

      const target = (e.target as HTMLElement | null)?.closest("a, button");
      if (crossRef.current) {
        crossRef.current.style.transform = target ? "rotate(45deg) scale(1.45)" : "rotate(0deg) scale(1)";
      }
      if (labelRef.current) {
        labelRef.current.textContent = target
          ? "[ INTERACTIVE_TARGET ]"
          : `SYS.ONLINE // X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`;
      }
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.42;
      curY += (mouseY - curY) * 0.42;
      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} id="hud-cursor" className="hud-cursor-root" aria-hidden="true">
      <div
        ref={crossRef}
        className="relative -translate-x-1/2 -translate-y-1/2 w-5 h-5 transition-transform duration-200"
      >
        <span className="absolute left-1/2 top-0 -translate-x-1/2 w-[1.5px] h-full bg-cyan-300/90 shadow-[0_0_8px_#22d3ee]" />
        <span className="absolute top-1/2 left-0 -translate-y-1/2 h-[1.5px] w-full bg-fuchsia-400/90 shadow-[0_0_8px_#f472b6]" />
      </div>
      <div
        ref={labelRef}
        className="absolute top-4 left-4 font-mono-code text-[10px] font-bold tracking-[0.14em] uppercase whitespace-nowrap pl-2 border-l-2 border-slate-300/70 text-slate-200/85 [data-theme=light]:text-slate-800"
      >
        SYS.ONLINE
      </div>
    </div>
  );
};
