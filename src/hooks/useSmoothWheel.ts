import { useEffect } from "react";
import { usePerformance } from "../context/PerformanceContext";

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const oy = style.overflowY;
    if ((oy === "auto" || oy === "scroll" || oy === "overlay") && node.scrollHeight > node.clientHeight + 2) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * Hybrid Dual-Input Smooth Motion Scroll:
 * - Precision touchpads pass straight through to the native OS compositor (0 lag).
 * - Discrete physical mouse wheels glide via refresh-rate-independent exponential smoothing.
 * - Automatically yields on touch, keyboard, scrollbar drag, Eco tier, or reduced motion.
 */
export function useSmoothWheel(disabled: boolean) {
  const { tier, reducedMotion } = usePerformance();

  useEffect(() => {
    if (disabled || reducedMotion || tier === "eco") return;

    let active = false;
    let currentY = window.scrollY || 0;
    let targetY = currentY;
    let rafId: number | null = null;
    let lastTs = 0;
    let lastTouchpadTs = 0;

    const stop = () => {
      active = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const isDiscreteWheel = (e: WheelEvent, now: number) => {
      if (e.deltaMode === 1 || e.deltaMode === 2) return true;
      const absY = Math.abs(e.deltaY);
      const touchpadSig = e.deltaX !== 0 || !Number.isInteger(e.deltaY) || absY < 42;
      if (touchpadSig) {
        lastTouchpadTs = now;
        return false;
      }
      return now - lastTouchpadTs >= 240;
    };

    const step = (now: number) => {
      if (!active) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.min(maxScroll, Math.max(0, targetY));

      const factor = 1 - Math.exp(-10.5 * dt);
      currentY += (targetY - currentY) * factor;

      if (Math.abs(targetY - currentY) < 0.55) {
        window.scrollTo(0, targetY);
        stop();
        return;
      }

      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.body.style.overflow === "hidden") return;
      if (hasScrollableAncestor(e.target, e.deltaY)) return;

      const now = performance.now();
      if (!isDiscreteWheel(e, now)) {
        stop();
        return;
      }

      e.preventDefault();
      let deltaPx = e.deltaY;
      if (e.deltaMode === 1) deltaPx = e.deltaY * 36;
      else if (e.deltaMode === 2) deltaPx = e.deltaY * window.innerHeight * 0.85;
      else deltaPx = e.deltaY * 1.1;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!active) {
        currentY = window.scrollY || 0;
        targetY = currentY;
        active = true;
        lastTs = now;
        rafId = requestAnimationFrame(step);
      }
      targetY = Math.min(maxScroll, Math.max(0, targetY + deltaPx));
    };

    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) {
        stop();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("keydown", onKey, { passive: true });

    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", onKey);
    };
  }, [disabled, reducedMotion, tier]);
}
