import React, { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
import { usePerformance } from "../../context/PerformanceContext";
import { usePortfolio } from "../../context/PortfolioContext";

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  spin: number;
  hue: "violet" | "cyan" | "rose";
  x: number;
  y: number;
}

export const AmbientFieldCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const { tier, reducedMotion } = usePerformance();
  const { fieldMode } = usePortfolio();

  const useCanvas = !reducedMotion && tier !== "eco";

  useEffect(() => {
    if (!useCanvas) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isLight = theme === "light";
    const isBalanced = tier === "balanced";
    // Cap DPR to 1.5 on ultra, 1.0 on balanced to slash pixel fill rate on low-end GPUs!
    const dpr = Math.min(window.devicePixelRatio || 1, isBalanced ? 1 : 1.5);
    const frameIntervalMs = isBalanced ? 33 : 16; // 30fps on Balanced, 60fps on Ultra

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastDrawTs = 0;
    let t = 0;

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    const particleCount = isBalanced ? 48 : 88;
    const particles: Particle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    for (let i = 0; i < particleCount; i++) {
      const hue = i % 3 === 0 ? "violet" : i % 3 === 1 ? "cyan" : "rose";
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * Math.max(width, height) * 0.62,
        speed: Math.random() * 0.36 + 0.08,
        size: Math.random() * 1.9 + 0.8,
        spin: (Math.random() - 0.5) * 0.0008,
        hue,
        x: 0,
        y: 0,
      });
    }

    const onMove = (e: PointerEvent) => {
      pointer.vx = e.clientX - pointer.x;
      pointer.vy = e.clientY - pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });

    const drawElectricArc = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 22) return;
      const nx = -dy / dist;
      const ny = dx / dist;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      for (let s = 1; s < 5; s++) {
        const f = s / 5;
        const j = (Math.random() - 0.5) * Math.min(14, dist * 0.14);
        ctx.lineTo(x1 + dx * f + nx * j, y1 + dy * f + ny * j);
      }
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = isLight
        ? `rgba(8, 145, 178, ${alpha})`
        : `rgba(125, 249, 255, ${alpha})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;
      if (now - lastDrawTs < frameIntervalMs) return;
      lastDrawTs = now;
      t += 0.014;

      ctx.clearRect(0, 0, width, height);

      if (fieldMode === "vortex") {
        const cx = width * 0.5;
        const cy = height * 0.48;
        const maxR = Math.max(width, height) * 0.68;
        const near: Particle[] = [];

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.radius += p.speed;
          p.angle += p.spin;
          if (p.radius > maxR) {
            p.radius = Math.random() * 60;
            p.angle = Math.random() * Math.PI * 2;
          }
          p.x = cx + Math.cos(p.angle) * p.radius;
          p.y = cy + Math.sin(p.angle) * p.radius;

          const alpha = Math.min(0.85, (p.radius / 180) * 0.72);
          ctx.fillStyle =
            p.hue === "violet"
              ? isLight
                ? `rgba(109,40,217,${alpha * 0.75})`
                : `rgba(167,139,250,${alpha})`
              : p.hue === "cyan"
              ? isLight
                ? `rgba(8,145,178,${alpha * 0.75})`
                : `rgba(34,211,238,${alpha})`
              : isLight
              ? `rgba(219,39,119,${alpha * 0.65})`
              : `rgba(244,114,182,${alpha * 0.85})`;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          if (pointer.active && near.length < 18) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            if (dx * dx + dy * dy < 24000) near.push(p);
          }
        }

        if (near.length > 1) {
          ctx.lineWidth = 0.75;
          for (let i = 0; i < near.length; i++) {
            const a = near[i];
            const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
            if (dp < 140) {
              ctx.beginPath();
              ctx.moveTo(pointer.x, pointer.y);
              ctx.lineTo(a.x, a.y);
              ctx.strokeStyle = isLight
                ? `rgba(8,145,178,${(1 - dp / 140) * 0.22})`
                : `rgba(34,211,238,${(1 - dp / 140) * 0.3})`;
              ctx.stroke();
            }
          }
          const speed = Math.hypot(pointer.vx, pointer.vy);
          if (!isBalanced && speed > 8) {
            drawElectricArc(pointer.x, pointer.y, near[0].x, near[0].y, Math.min(0.65, speed * 0.035));
          }
        }
      } else if (fieldMode === "mesh") {
        const cols = isBalanced ? 10 : 15;
        const rows = isBalanced ? 7 : 10;
        const stepX = width / (cols - 1);
        const stepY = height / (rows - 1);

        ctx.lineWidth = 0.8;
        ctx.strokeStyle = isLight ? "rgba(109, 40, 217, 0.14)" : "rgba(167, 139, 250, 0.16)";
        for (let r = 0; r < rows; r++) {
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            let x = c * stepX + Math.sin(t + r * 0.7) * 8;
            let y = r * stepY + Math.cos(t + c * 0.7) * 8;
            if (pointer.active) {
              const d = Math.hypot(x - pointer.x, y - pointer.y);
              if (d < 180 && d > 1) {
                const push = (1 - d / 180) * 28;
                x += ((x - pointer.x) / d) * push;
                y += ((y - pointer.y) / d) * push;
              }
            }
            if (c === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else {
        // Quantum Flux Waves (ultra-lightweight sine ribbons)
        const lines = isBalanced ? 5 : 8;
        for (let i = 0; i < lines; i++) {
          const baseY = (height / (lines + 1)) * (i + 1);
          ctx.beginPath();
          for (let x = 0; x <= width; x += 36) {
            let y = baseY + Math.sin(x * 0.005 + t * 1.4 + i) * 26;
            if (pointer.active) {
              const d = Math.hypot(x - pointer.x, y - pointer.y);
              if (d < 170) y += (1 - d / 170) * 24;
            }
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle =
            i % 2 === 0
              ? isLight
                ? "rgba(8, 145, 178, 0.16)"
                : "rgba(34, 211, 238, 0.18)"
              : isLight
              ? "rgba(109, 40, 217, 0.14)"
              : "rgba(167, 139, 250, 0.16)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [useCanvas, theme, tier, fieldMode]);

  if (!useCanvas) {
    return <div className="eco-aurora-bg" aria-hidden="true" />;
  }

  return (
    <canvas
      ref={canvasRef}
      id="antigravity-canvas"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
};
