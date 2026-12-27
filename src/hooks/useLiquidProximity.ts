import { useEffect } from "react";
import { usePerformance } from "../context/PerformanceContext";

const PROXIMITY_RADIUS = 124;

interface SpringState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
  skew: number;
  prox: number;
  mx: number;
  my: number;
  tx: number;
  ty: number;
  tProx: number;
  tMx: number;
  tMy: number;
  active: boolean;
}

export function useLiquidProximity(): void {
  const { tier, isFinePointer, reducedMotion } = usePerformance();

  useEffect(() => {
    const enabled = isFinePointer && !reducedMotion && tier !== "eco";
    const states = new WeakMap<HTMLElement, SpringState>();
    const activeSet = new Set<HTMLElement>();

    const clearAll = () => {
      document.querySelectorAll<HTMLElement>(".liquid-btn[data-prox-active='1']").forEach((btn) => {
        btn.dataset.proxActive = "0";
        btn.classList.remove("is-approaching", "is-inverted");
        btn.style.removeProperty("--btn-prox");
        btn.style.transform = "";
      });
      activeSet.clear();
    };

    if (!enabled) {
      clearAll();
      return;
    }

    let pointerX = -9999;
    let pointerY = -9999;
    let rafId = 0;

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

    const ensureState = (el: HTMLElement): SpringState => {
      let st = states.get(el);
      if (!st) {
        st = {
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          sx: 1,
          sy: 1,
          skew: 0,
          prox: 0,
          mx: 50,
          my: 50,
          tx: 0,
          ty: 0,
          tProx: 0,
          tMx: 50,
          tMy: 50,
          active: false,
        };
        states.set(el, st);
      }
      return st;
    };

    const stepPhysics = () => {
      rafId = 0;
      if (rectsDirty) refreshRects();

      // Update spring targets from current pointer coordinates
      for (let i = 0; i < cachedBtns.length; i++) {
        const { el, rect } = cachedBtns[i];
        if (!el.isConnected) continue;

        const dxEdge = Math.max(rect.left - pointerX, 0, pointerX - rect.right);
        const dyEdge = Math.max(rect.top - pointerY, 0, pointerY - rect.bottom);
        const dist = Math.hypot(dxEdge, dyEdge);

        if (dist < PROXIMITY_RADIUS) {
          const st = ensureState(el);
          const prox = Math.max(0, Math.min(1, 1 - dist / PROXIMITY_RADIUS));
          const rx = Math.max(0, Math.min(100, ((pointerX - rect.left) / Math.max(rect.width, 1)) * 100));
          const ry = Math.max(0, Math.min(100, ((pointerY - rect.top) / Math.max(rect.height, 1)) * 100));

          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const pull = prox * 0.19;

          st.tx = Math.max(-16, Math.min(16, (pointerX - cx) * pull));
          st.ty = Math.max(-11, Math.min(11, (pointerY - cy) * pull));
          st.tProx = prox;
          st.tMx = rx;
          st.tMy = ry;
          st.active = true;
          activeSet.add(el);
        } else if (activeSet.has(el)) {
          const st = ensureState(el);
          st.tx = 0;
          st.ty = 0;
          st.tProx = 0;
          st.active = false;
        }
      }

      // Advance damped harmonic spring for all active liquid buttons (auto-sleeps when settled!)
      let needsAnotherFrame = false;
      const stiffness = 0.16;
      const damping = 0.72;

      activeSet.forEach((el) => {
        if (!el.isConnected) {
          activeSet.delete(el);
          return;
        }
        const st = ensureState(el);
        st.vx = (st.vx + (st.tx - st.x) * stiffness) * damping;
        st.vy = (st.vy + (st.ty - st.y) * stiffness) * damping;
        st.x += st.vx;
        st.y += st.vy;

        st.prox += (st.tProx - st.prox) * 0.22;
        st.mx += (st.tMx - st.mx) * 0.24;
        st.my += (st.tMy - st.my) * 0.24;

        // Elastic surface-tension stretch & soft liquid skew from velocity + pull
        const targetSx = 1 + Math.min(0.075, Math.abs(st.x) * 0.0042 + Math.abs(st.vx) * 0.012);
        const targetSy =
          1 -
          Math.min(0.04, Math.abs(st.x) * 0.002) +
          Math.min(0.055, Math.abs(st.y) * 0.004 + Math.abs(st.vy) * 0.01);
        const targetSkew = Math.max(-1.6, Math.min(1.6, st.vx * 0.32));

        st.sx += (targetSx - st.sx) * 0.22;
        st.sy += (targetSy - st.sy) * 0.22;
        st.skew += (targetSkew - st.skew) * 0.22;

        el.dataset.proxActive = "1";
        el.style.setProperty("--btn-mx", `${st.mx.toFixed(1)}%`);
        el.style.setProperty("--btn-my", `${st.my.toFixed(1)}%`);
        el.style.setProperty("--btn-prox", st.prox.toFixed(3));
        el.classList.toggle("is-approaching", st.prox > 0.1);
        el.classList.toggle("is-inverted", st.prox >= 0.54);
        el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) scale(${st.sx.toFixed(3)}, ${st.sy.toFixed(3)}) skewX(${st.skew.toFixed(2)}deg)`;

        const settled =
          !st.active &&
          Math.abs(st.x) < 0.06 &&
          Math.abs(st.y) < 0.06 &&
          Math.abs(st.vx) < 0.04 &&
          Math.abs(st.vy) < 0.04 &&
          st.prox < 0.01;

        if (settled) {
          el.dataset.proxActive = "0";
          el.classList.remove("is-approaching", "is-inverted");
          el.style.setProperty("--btn-prox", "0");
          el.style.transform = "";
          activeSet.delete(el);
        } else {
          needsAnotherFrame = true;
        }
      });

      if (needsAnotherFrame) {
        rafId = requestAnimationFrame(stepPhysics);
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(stepPhysics);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      kick();
    };

    const onLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      kick();
    };

    const onTouchStart = () => {
      pointerX = -9999;
      pointerY = -9999;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clearAll();
    };

    const mo = new MutationObserver(() => {
      rectsDirty = true;
    });
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", invalidateRects, { passive: true });
    window.addEventListener("resize", invalidateRects, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      mo.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", invalidateRects);
      window.removeEventListener("resize", invalidateRects);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("touchstart", onTouchStart);
      clearAll();
    };
  }, [tier, isFinePointer, reducedMotion]);
}
