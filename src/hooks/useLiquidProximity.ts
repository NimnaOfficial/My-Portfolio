import { useEffect } from "react";
import { usePerformance } from "../context/PerformanceContext";

const PROXIMITY_RADIUS = 136;

interface MercurySpringState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
  skew: number;
  rx3d: number;
  ry3d: number;
  prox: number;
  mx: number;
  my: number;
  tx: number;
  ty: number;
  tRx3d: number;
  tRy3d: number;
  tProx: number;
  tMx: number;
  tMy: number;
  bulgeL: number;
  bulgeR: number;
  tBulgeL: number;
  tBulgeR: number;
  active: boolean;
}

export function useLiquidProximity(): void {
  const { tier, isFinePointer, reducedMotion } = usePerformance();

  useEffect(() => {
    const enabled = isFinePointer && !reducedMotion && tier !== "eco";
    const states = new WeakMap<HTMLElement, MercurySpringState>();
    const activeSet = new Set<HTMLElement>();

    const clearBtn = (btn: HTMLElement) => {
      btn.dataset.proxActive = "0";
      btn.classList.remove("is-approaching", "is-inverted");
      btn.style.removeProperty("--btn-prox");
      btn.style.removeProperty("--btn-r");
      btn.style.transform = "";
    };

    const clearAll = () => {
      document.querySelectorAll<HTMLElement>(".liquid-btn[data-prox-active='1']").forEach(clearBtn);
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

    const ensureState = (el: HTMLElement): MercurySpringState => {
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
          rx3d: 0,
          ry3d: 0,
          prox: 0,
          mx: 50,
          my: 50,
          tx: 0,
          ty: 0,
          tRx3d: 0,
          tRy3d: 0,
          tProx: 0,
          tMx: 50,
          tMy: 50,
          bulgeL: 0,
          bulgeR: 0,
          tBulgeL: 0,
          tBulgeR: 0,
          active: false,
        };
        states.set(el, st);
      }
      return st;
    };

    const stepPhysics = () => {
      rafId = 0;
      if (rectsDirty) refreshRects();

      for (let i = 0; i < cachedBtns.length; i++) {
        const { el, rect } = cachedBtns[i];
        if (!el.isConnected) continue;

        const dxEdge = Math.max(rect.left - pointerX, 0, pointerX - rect.right);
        const dyEdge = Math.max(rect.top - pointerY, 0, pointerY - rect.bottom);
        const dist = Math.hypot(dxEdge, dyEdge);

        if (dist < PROXIMITY_RADIUS) {
          const st = ensureState(el);
          const prox = Math.max(0, Math.min(1, 1 - dist / PROXIMITY_RADIUS));
          const relX = Math.max(0, Math.min(1, (pointerX - rect.left) / Math.max(rect.width, 1)));
          const relY = Math.max(0, Math.min(1, (pointerY - rect.top) / Math.max(rect.height, 1)));

          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const pull = prox * 0.21;

          st.tx = Math.max(-18, Math.min(18, (pointerX - cx) * pull));
          st.ty = Math.max(-12, Math.min(12, (pointerY - cy) * pull));
          // Subtle 3D liquid droplet tilt following the cursor
          st.tRx3d = (0.5 - relY) * 11 * prox;
          st.tRy3d = (relX - 0.5) * 12 * prox;
          st.tProx = prox;
          st.tMx = relX * 100;
          st.tMy = relY * 100;
          // Asymmetric mercury surface-tension bulge toward whichever side the cursor approaches
          st.tBulgeL = (1 - relX) * prox;
          st.tBulgeR = relX * prox;
          st.active = true;
          activeSet.add(el);
        } else if (activeSet.has(el)) {
          const st = ensureState(el);
          st.tx = 0;
          st.ty = 0;
          st.tRx3d = 0;
          st.tRy3d = 0;
          st.tProx = 0;
          st.tBulgeL = 0;
          st.tBulgeR = 0;
          st.active = false;
        }
      }

      let needsAnotherFrame = false;
      const stiffness = 0.14;
      const damping = 0.7;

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

        st.rx3d += (st.tRx3d - st.rx3d) * 0.18;
        st.ry3d += (st.tRy3d - st.ry3d) * 0.18;
        st.prox += (st.tProx - st.prox) * 0.2;
        st.mx += (st.tMx - st.mx) * 0.22;
        st.my += (st.tMy - st.my) * 0.22;
        st.bulgeL += (st.tBulgeL - st.bulgeL) * 0.18;
        st.bulgeR += (st.tBulgeR - st.bulgeR) * 0.18;

        // Fluid mercury squash/stretch + velocity shear
        const speed = Math.hypot(st.vx, st.vy);
        const targetSx = 1 + Math.min(0.095, Math.abs(st.x) * 0.0046 + Math.abs(st.vx) * 0.015);
        const targetSy =
          1 -
          Math.min(0.052, Math.abs(st.x) * 0.0024) +
          Math.min(0.068, Math.abs(st.y) * 0.0048 + Math.abs(st.vy) * 0.014);
        const targetSkew = Math.max(-2.2, Math.min(2.2, st.vx * 0.38));

        st.sx += (targetSx - st.sx) * 0.22;
        st.sy += (targetSy - st.sy) * 0.22;
        st.skew += (targetSkew - st.skew) * 0.22;

        // Asymmetric liquid mercury contour deformation toward the pointer
        const tl = (28 + st.bulgeL * 14 - st.bulgeR * 6).toFixed(1);
        const tr = (28 + st.bulgeR * 14 - st.bulgeL * 6).toFixed(1);
        const br = (24 + st.bulgeR * 12 + speed * 0.8).toFixed(1);
        const bl = (24 + st.bulgeL * 12 + speed * 0.8).toFixed(1);
        const vtl = (24 + st.bulgeL * 9).toFixed(1);
        const vtr = (24 + st.bulgeR * 9).toFixed(1);

        el.dataset.proxActive = "1";
        el.style.setProperty("--btn-mx", `${st.mx.toFixed(1)}%`);
        el.style.setProperty("--btn-my", `${st.my.toFixed(1)}%`);
        el.style.setProperty("--btn-prox", st.prox.toFixed(3));
        el.style.setProperty(
          "--btn-r",
          `${tl}px ${tr}px ${br}px ${bl}px / ${vtl}px ${vtr}px ${vtl}px ${vtr}px`
        );
        el.classList.toggle("is-approaching", st.prox > 0.1);
        el.classList.toggle("is-inverted", st.prox >= 0.52);
        el.style.transform = `perspective(700px) translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotateX(${st.rx3d.toFixed(2)}deg) rotateY(${st.ry3d.toFixed(2)}deg) scale(${st.sx.toFixed(3)}, ${st.sy.toFixed(3)}) skewX(${st.skew.toFixed(2)}deg)`;

        const settled =
          !st.active &&
          Math.abs(st.x) < 0.06 &&
          Math.abs(st.y) < 0.06 &&
          Math.abs(st.vx) < 0.04 &&
          Math.abs(st.vy) < 0.04 &&
          Math.abs(st.rx3d) < 0.05 &&
          Math.abs(st.ry3d) < 0.05 &&
          st.prox < 0.01;

        if (settled) {
          clearBtn(el);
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
