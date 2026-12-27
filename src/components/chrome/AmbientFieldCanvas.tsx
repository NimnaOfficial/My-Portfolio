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

interface MeshNode {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
  hue: "cyan" | "violet";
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
    const dpr = Math.min(window.devicePixelRatio || 1, isBalanced ? 1 : 1.5);
    const frameIntervalMs = isBalanced ? 28 : 16;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastDrawTs = 0;
    let t = 0;

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    const ripples: Ripple[] = [];
    const particles: Particle[] = [];
    let meshNodes: MeshNode[] = [];
    let meshCols = 0;
    let meshRows = 0;
    let lastAmbientSparkTs = 0;
    let ambientSpark: { a: Particle; b: Particle; start: number; life: number } | null = null;

    const buildMesh = () => {
      meshCols = isBalanced ? 11 : 16;
      meshRows = isBalanced ? 7 : 10;
      meshNodes = [];
      const sx = width / (meshCols - 1);
      const sy = height / (meshRows - 1);
      for (let r = 0; r < meshRows; r++) {
        for (let c = 0; c < meshCols; c++) {
          const bx = c * sx;
          const by = r * sy;
          meshNodes.push({ bx, by, x: bx, y: by, vx: 0, vy: 0 });
        }
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMesh();
    };
    resize();

    const particleCount = isBalanced ? 62 : 115;
    for (let i = 0; i < particleCount; i++) {
      const hue = i % 3 === 0 ? "violet" : i % 3 === 1 ? "cyan" : "rose";
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * Math.max(width, height) * 0.62,
        speed: Math.random() * 0.42 + 0.08,
        size: Math.random() * 2.1 + 0.75,
        spin: (Math.random() - 0.5) * 0.0009,
        hue,
        x: 0,
        y: 0,
      });
    }

    const spawnRipple = (x: number, y: number) => {
      ripples.push({ x, y, r: 8, alpha: 0.62, hue: "cyan" });
      ripples.push({ x, y, r: 2, alpha: 0.42, hue: "violet" });
      if (ripples.length > 8) ripples.splice(0, ripples.length - 8);
    };

    const updatePointer = (x: number, y: number) => {
      if (pointer.active) {
        pointer.vx = Math.max(-28, Math.min(28, x - pointer.x));
        pointer.vy = Math.max(-28, Math.min(28, y - pointer.y));
      }
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };

    const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY);
    const onClick = (e: MouseEvent) => spawnRipple(e.clientX, e.clientY);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        spawnRipple(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("mouseout", onLeave, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onLeave, { passive: true });

    const drawElectricArc = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) return;
      const nx = -dy / dist;
      const ny = dx / dist;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      for (let s = 1; s < 5; s++) {
        const f = s / 5;
        const jitter = (Math.random() - 0.5) * Math.min(18, dist * 0.16);
        ctx.lineTo(x1 + dx * f + nx * jitter, y1 + dy * f + ny * jitter);
      }
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = isLight ? `rgba(8, 145, 178, ${alpha})` : `rgba(125, 249, 255, ${alpha})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.strokeStyle = isLight ? `rgba(109, 40, 217, ${alpha * 0.65})` : `rgba(255, 255, 255, ${alpha * 0.85})`;
      ctx.lineWidth = 0.55;
      ctx.stroke();
    };

    const drawAmbientAura = () => {
      const ax1 = width * 0.22 + Math.sin(t * 0.45) * 48;
      const ay1 = height * 0.24 + Math.cos(t * 0.35) * 34;
      const g1 = ctx.createRadialGradient(ax1, ay1, 0, ax1, ay1, Math.min(width, height) * 0.52);
      g1.addColorStop(0, isLight ? "rgba(109, 40, 217, 0.08)" : "rgba(139, 92, 246, 0.14)");
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const ax2 = width * 0.8 + Math.cos(t * 0.4) * 52;
      const ay2 = height * 0.68 + Math.sin(t * 0.32) * 38;
      const g2 = ctx.createRadialGradient(ax2, ay2, 0, ax2, ay2, Math.min(width, height) * 0.5);
      g2.addColorStop(0, isLight ? "rgba(8, 145, 178, 0.08)" : "rgba(34, 211, 238, 0.12)");
      g2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      if (pointer.active) {
        const gp = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
        gp.addColorStop(0, isLight ? "rgba(8, 145, 178, 0.10)" : "rgba(34, 211, 238, 0.12)");
        gp.addColorStop(0.55, isLight ? "rgba(109, 40, 217, 0.04)" : "rgba(139, 92, 246, 0.05)");
        gp.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gp;
        ctx.fillRect(pointer.x - 190, pointer.y - 190, 380, 380);
      }
    };

    const drawRipples = () => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.6;
        rp.alpha *= 0.945;
        if (rp.alpha < 0.015 || rp.r > 320) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle =
          rp.hue === "cyan"
            ? isLight
              ? `rgba(8, 145, 178, ${rp.alpha * 0.75})`
              : `rgba(34, 211, 238, ${rp.alpha})`
            : isLight
            ? `rgba(109, 40, 217, ${rp.alpha * 0.7})`
            : `rgba(167, 139, 250, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;
      if (now - lastDrawTs < frameIntervalMs) return;
      lastDrawTs = now;
      t += 0.015;
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;

      ctx.clearRect(0, 0, width, height);
      drawAmbientAura();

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
            p.radius = Math.random() * 75;
            p.angle = Math.random() * Math.PI * 2;
          }
          p.x = cx + Math.cos(p.angle) * p.radius;
          p.y = cy + Math.sin(p.angle) * p.radius;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d > 1 && d < 175) {
              const f = (1 - d / 175) * 18;
              p.x += (dx / d) * f;
              p.y += (dy / d) * f;
            }
          }

          const alpha = Math.min(0.9, (p.radius / 180) * 0.78);
          ctx.fillStyle =
            p.hue === "violet"
              ? isLight ? `rgba(109,40,217,${alpha * 0.78})` : `rgba(167,139,250,${alpha})`
              : p.hue === "cyan"
              ? isLight ? `rgba(8,145,178,${alpha * 0.78})` : `rgba(34,211,238,${alpha})`
              : isLight ? `rgba(219,39,119,${alpha * 0.68})` : `rgba(244,114,182,${alpha * 0.88})`;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          if (pointer.active && near.length < 24) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            if (dx * dx + dy * dy < 32400) near.push(p);
          }
        }

        // Full constellation triangulation + pointer electric arcs
        if (near.length > 1) {
          for (let i = 0; i < near.length; i++) {
            const a = near[i];
            const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
            if (dp < 150) {
              ctx.beginPath();
              ctx.moveTo(pointer.x, pointer.y);
              ctx.lineTo(a.x, a.y);
              ctx.strokeStyle = isLight
                ? `rgba(8,145,178,${(1 - dp / 150) * 0.24})`
                : `rgba(34,211,238,${(1 - dp / 150) * 0.34})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
            for (let j = i + 1; j < near.length; j++) {
              const b = near[j];
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < 120) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = isLight
                  ? `rgba(109,40,217,${(1 - d / 120) * 0.26})`
                  : `rgba(167,139,250,${(1 - d / 120) * 0.34})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
              }
            }
          }

          const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
          if (pointerSpeed > 6 && near.length >= 2) {
            drawElectricArc(pointer.x, pointer.y, near[0].x, near[0].y, Math.min(0.75, pointerSpeed * 0.04));
          }
        }

        // Periodic ambient electric micro-lightning spark
        if (now - lastAmbientSparkTs > 3200 && particles.length > 8) {
          lastAmbientSparkTs = now;
          const idxA = Math.floor(Math.random() * particles.length);
          const pA = particles[idxA];
          let bestB: Particle | null = null;
          let bestD = 190;
          for (let k = 0; k < particles.length; k++) {
            if (k === idxA) continue;
            const d = Math.hypot(particles[k].x - pA.x, particles[k].y - pA.y);
            if (d > 48 && d < bestD) {
              bestD = d;
              bestB = particles[k];
            }
          }
          if (bestB) ambientSpark = { a: pA, b: bestB, start: now, life: 240 };
        }
        if (ambientSpark) {
          const age = now - ambientSpark.start;
          if (age < ambientSpark.life) {
            drawElectricArc(
              ambientSpark.a.x,
              ambientSpark.a.y,
              ambientSpark.b.x,
              ambientSpark.b.y,
              (1 - age / ambientSpark.life) * 0.72
            );
          } else {
            ambientSpark = null;
          }
        }
      } else if (fieldMode === "mesh") {
        // Spring-elastic 2D horizontal + vertical interactive mesh
        for (let i = 0; i < meshNodes.length; i++) {
          const n = meshNodes[i];
          let tx = n.bx + Math.sin(t * 1.1 + n.by * 0.012) * 7;
          let ty = n.by + Math.cos(t * 0.95 + n.bx * 0.012) * 7;
          if (pointer.active) {
            const dx = tx - pointer.x;
            const dy = ty - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.001 && dist < 210) {
              const f = (1 - dist / 210) * (1 - dist / 210);
              tx += (dx / dist) * f * 48 + pointer.vx * f * 0.55;
              ty += (dy / dist) * f * 48 + pointer.vy * f * 0.55;
            }
          }
          for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
            const rp = ripples[rIdx];
            const rdx = tx - rp.x;
            const rdy = ty - rp.y;
            const rDist = Math.hypot(rdx, rdy);
            if (rDist > 0.001 && Math.abs(rDist - rp.r) < 42) {
              const push = (1 - Math.abs(rDist - rp.r) / 42) * rp.alpha * 30;
              tx += (rdx / rDist) * push;
              ty += (rdy / rDist) * push;
            }
          }
          n.vx = (n.vx + (tx - n.x) * 0.14) * 0.78;
          n.vy = (n.vy + (ty - n.y) * 0.14) * 0.78;
          n.x += n.vx;
          n.y += n.vy;
        }

        ctx.lineWidth = 0.85;
        for (let r = 0; r < meshRows; r++) {
          for (let c = 0; c < meshCols; c++) {
            const idx = r * meshCols + c;
            const n = meshNodes[idx];
            const near = pointer.active
              ? Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 220)
              : 0;
            const strokeColor = near > 0.05
              ? isLight ? `rgba(8,145,178,${0.14 + near * 0.44})` : `rgba(34,211,238,${0.16 + near * 0.48})`
              : isLight ? "rgba(109,40,217,0.12)" : "rgba(167,139,250,0.13)";
            ctx.strokeStyle = strokeColor;
            if (c + 1 < meshCols) {
              const right = meshNodes[idx + 1];
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(right.x, right.y);
              ctx.stroke();
            }
            if (r + 1 < meshRows) {
              const down = meshNodes[idx + meshCols];
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(down.x, down.y);
              ctx.stroke();
            }
          }
        }
      } else {
        // Quantum Flux Waves
        const lines = isBalanced ? 6 : 9;
        for (let i = 0; i < lines; i++) {
          const baseY = (height / (lines + 1)) * (i + 1);
          ctx.beginPath();
          for (let x = 0; x <= width; x += 30) {
            let y = baseY + Math.sin(x * 0.005 + t * 1.4 + i) * 28;
            if (pointer.active) {
              const d = Math.hypot(x - pointer.x, y - pointer.y);
              if (d < 180) y += (1 - d / 180) * 28;
            }
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle =
            i % 2 === 0
              ? isLight ? "rgba(8, 145, 178, 0.2)" : "rgba(34, 211, 238, 0.22)"
              : isLight ? "rgba(109, 40, 217, 0.16)" : "rgba(167, 139, 250, 0.2)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      drawRipples();
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onLeave);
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
