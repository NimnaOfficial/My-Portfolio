import { useEffect } from "react";
import { usePerformance } from "../context/PerformanceContext";

const PROXIMITY_RADIUS = 112;

export function useLiquidProximity(): void {
  const { tier, isFinePointer, reducedMotion } = usePerformance();

  useEffect(() => {
    const enabled = isFinePointer && !reducedMotion && tier !== "eco";
    const clearAll = () => {
      document.querySelectorAll<HTMLElement>(".liquid-btn[data-prox-active='1']").forEach((btn) => {
        btn.dataset.proxActive = "0";
        btn.classList.remove("is-approaching", "is-inverted");
        btn.style.removeProperty("--btn-prox");
        btn.style.transform = "";
      });
    };

    if (!enabled) {
      clearAll();
      return;
    }

    let mx = -9999;
    let my = -9999;
    let rafId = 0;

    // Lightweight rect cache invalidated on scroll/resize so mouse movement does zero forced reflows
    let cachedBtns: { el: HTMLElement; rect: DOMRect }[] = [];
    let rectsDirty = true;

    const invalidateRects = () => {
      rectsDirty = true;
    };

    const refreshRects = () => {
      const nodes = document.querySelectorAll<HTMLElement>(".liquid-btn");
      const next: { el: HTMLElement; rect: DOMRect }[] = [];
      nodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          next.push({ el, rect });
        }
      });
      cachedBtns = next;
      rectsDirty = false;
    };

    const updateFrame = () => {
      rafId = 0;
      if (rectsDirty) refreshRects();

      for (let i = 0; i < cachedBtns.length; i++) {
        const { el, rect } = cachedBtns[i];
        if (!el.isConnected) continue;

        const dxEdge = Math.max(rect.left - mx, 0, mx - rect.right);
        const dyEdge = Math.max(rect.top - my, 0, my - rect.bottom);
        const dist = Math.hypot(dxEdge, dyEdge);

        if (dist < PROXIMITY_RADIUS) {
          const prox = Math.max(0, Math.min(1, 1 - dist / PROXIMITY_RADIUS));
          const rx = Math.max(0, Math.min(100, ((mx - rect.left) / Math.max(rect.width, 1)) * 100));
          const ry = Math.max(0, Math.min(100, ((my - rect.top) / Math.max(rect.height, 1)) * 100));

          el.dataset.proxActive = "1";
          el.style.setProperty("--btn-mx", `${rx.toFixed(1)}%`);
          el.style.setProperty("--btn-my", `${ry.toFixed(1)}%`);
          el.style.setProperty("--btn-prox", prox.toFixed(3));
          el.classList.toggle("is-approaching", prox > 0.12);
          el.classList.toggle("is-inverted", prox >= 0.56);

          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const pull = prox * 0.16;
          const dx = Math.max(-14, Math.min(14, (mx - cx) * pull));
          const dy = Math.max(-10, Math.min(10, (my - cy) * pull));
          const sx = 1 + Math.min(0.055, Math.abs(dx) * 0.004);
          const sy = 1 - Math.min(0.032, Math.abs(dx) * 0.0022) + Math.min(0.04, Math.abs(dy) * 0.003);

          el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        } else if (el.dataset.proxActive === "1") {
          el.dataset.proxActive = "0";
          el.classList.remove("is-approaching", "is-inverted");
          el.style.setProperty("--btn-prox", "0");
          el.style.transform = "";
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX;
      my = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    };

    const onLeave = () => {
      mx = -9999;
      my = -9999;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clearAll();
    };

    // Refresh rect cache when lazy sections mount or tabs swap
    const mo = new MutationObserver(() => {
      rectsDirty = true;
    });
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", invalidateRects, { passive: true });
    window.addEventListener("resize", invalidateRects, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("touchstart", onLeave, { passive: true });

    return () => {
      mo.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", invalidateRects);
      window.removeEventListener("resize", invalidateRects);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("touchstart", onLeave);
      clearAll();
    };
  }, [tier, isFinePointer, reducedMotion]);
}
