import React, { useEffect, useRef } from "react";
import { usePerformance } from "../../context/PerformanceContext";

export const HudCursor: React.FC = () => {
  const { tier, isFinePointer, reducedMotion } = usePerformance();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const dataRef = useRef<HTMLDivElement | null>(null);

  const enabled = isFinePointer && !reducedMotion && tier !== "eco";

  useEffect(() => {
    if (!enabled || !cursorRef.current || !dataRef.current) return;

    const hudCursor = cursorRef.current;
    const hudData = dataRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let currentRotation = 0;
    let rotationVelocity = 0;
    let ready = false;
    let idleTimeout: number | null = null;
    let rafId = 0;
    const hudSpeed = 0.52;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!ready) {
        cursorX = mouseX;
        cursorY = mouseY;
        ready = true;
        hudCursor.classList.add("is-ready");
      }

      hudCursor.classList.remove("is-idle");
      if (idleTimeout) window.clearTimeout(idleTimeout);
      idleTimeout = window.setTimeout(() => {
        hudCursor.classList.add("is-idle");
      }, 2200);

      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, input, textarea, [role='tab'], [role='button']"
      );

      if (target) {
        hudCursor.classList.add("active-target");
        let label = "[ EXECUTE_ACTION ]";
        if (target.id === "demo-launcher-btn" || target.id === "csx-portal-orb" || target.id === "csx-window-btn") {
          label = "[ LAUNCH_LIVE_DEMO ]";
        } else if (target.id === "bg-pattern-btn") {
          label = "[ SWITCH_FIELD_PATTERN ]";
        } else if (target.id === "perf-mode-btn") {
          label = "[ TOGGLE_GPU_TIER ]";
        } else if (target.tagName === "A") {
          label = "[ NAV_LINK_DETECTED ]";
        } else if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
          label = "[ INPUT_FIELD_ACTIVE ]";
        }
        hudData.textContent = label;
      } else {
        hudCursor.classList.remove("active-target");
        hudData.textContent = `SYS.ONLINE // X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`;
      }
    };

    const onLeave = () => {
      hudCursor.classList.remove("is-ready");
    };

    const animate = () => {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      cursorX += dx * hudSpeed;
      cursorY += dy * hudSpeed;

      const vel = Math.hypot(dx, dy);
      rotationVelocity += Math.min(vel * 0.16, 12);
      rotationVelocity *= 0.88;
      currentRotation = (currentRotation + rotationVelocity) % 360;

      hudCursor.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0)`;
      hudCursor.style.setProperty("--vx", `${(dx * 0.14).toFixed(1)}px`);
      hudCursor.style.setProperty("--vy", `${(dy * 0.14).toFixed(1)}px`);
      hudCursor.style.setProperty("--rot", `${currentRotation.toFixed(1)}deg`);

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (idleTimeout) window.clearTimeout(idleTimeout);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} id="hud-cursor" className="hud-cursor" aria-hidden="true">
      <div className="hud-crosshair">
        <div className="hud-pulse" />
      </div>
      <div ref={dataRef} className="hud-data" id="hud-data">
        SYS.ONLINE
      </div>
    </div>
  );
};
