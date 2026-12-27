import React, { useEffect, useRef, useState, useCallback } from "react";
import { AppWindow, Search, FileText, Moon, Sun, Send, Menu, X } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";

const NAV_ITEMS = [
  { href: "#about", label: "About", id: "about" },
  { href: "#proof", label: "Proof Lab", id: "proof" },
  { href: "#journey", label: "Journey", id: "journey" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#projects", label: "Systems", id: "projects" },
  { href: "#research", label: "Research", id: "research" },
  { href: "#contact", label: "Contact", id: "contact" },
];

interface LiquidNavbarProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const LiquidNavbar: React.FC<LiquidNavbarProps> = ({
  mobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { openDemoWindow, openResumeModal, openCmd, scrollToSection, showToast } = usePortfolio();
  const { reducedMotion, tier } = usePerformance();

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("about");
  const [dragging, setDragging] = useState(false);
  const [dragHoverId, setDragHoverId] = useState<string | null>(null);

  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const pointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const justDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const lastXRef = useRef(0);
  const targetIdRef = useRef<string>("about");

  const snapPillToId = useCallback((id: string) => {
    const pill = pillRef.current;
    const link = linkRefs.current[id] || linkRefs.current.about;
    if (!pill || !link || isDraggingRef.current) return;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translate3d(${link.offsetLeft}px, -50%, 0) scaleX(1) scaleY(1)`;
    pill.style.opacity = "1";
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 42);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    snapPillToId(activeId);
    const onResize = () => snapPillToId(activeId);
    window.addEventListener("resize", onResize);
    const t = window.setTimeout(() => snapPillToId(activeId), 150);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(t);
    };
  }, [activeId, snapPillToId]);

  const findNearestId = (localX: number) => {
    let best = NAV_ITEMS[0].id;
    let bestDist = Infinity;
    NAV_ITEMS.forEach((item) => {
      const el = linkRefs.current[item.id];
      if (!el) return;
      const cx = el.offsetLeft + el.offsetWidth / 2;
      const d = Math.abs(cx - localX);
      if (d < bestDist) {
        bestDist = d;
        best = item.id;
      }
    });
    return best;
  };

  const onCapsulePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !capsuleRef.current) return;
    pointerDownRef.current = true;
    isDraggingRef.current = false;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    const rect = capsuleRef.current.getBoundingClientRect();
    targetIdRef.current = findNearestId(e.clientX - rect.left);
    try {
      capsuleRef.current.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onCapsulePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const cap = capsuleRef.current;
    const pill = pillRef.current;
    if (!cap || !pill) return;
    const rect = cap.getBoundingClientRect();

    // Always drive Apple iOS 26 3D Liquid Glass tilt & caustic specular glint on hover
    if (e.pointerType !== "touch") {
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      cap.style.setProperty("--nav-x", `${(relX * 100).toFixed(1)}%`);
      cap.style.setProperty("--nav-y", `${(relY * 100).toFixed(1)}%`);
      if (!reducedMotion && tier !== "eco") {
        const rx = (0.5 - relY) * 7.5;
        const ry = (relX - 0.5) * 6.5;
        cap.style.setProperty("--nav-rx", `${rx.toFixed(2)}deg`);
        cap.style.setProperty("--nav-ry", `${ry.toFixed(2)}deg`);
      }
    }

    if (!pointerDownRef.current) return;
    if (!isDraggingRef.current && Math.abs(e.clientX - startXRef.current) > 5) {
      isDraggingRef.current = true;
      setDragging(true);
    }

    if (isDraggingRef.current) {
      const localX = e.clientX - rect.left;
      const velX = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      const nearestId = findNearestId(localX);
      targetIdRef.current = nearestId;
      setDragHoverId(nearestId);

      const el = linkRefs.current[nearestId];
      const w = el ? el.offsetWidth : 72;
      const minX = 5;
      const maxX = Math.max(minX, rect.width - w - 5);
      const clampedX = Math.min(maxX, Math.max(minX, localX - w / 2));
      const sx = reducedMotion ? 1 : 1 + Math.min(0.26, Math.abs(velX) * 0.015);
      const sy = reducedMotion ? 1 : 1 - Math.min(0.13, Math.abs(velX) * 0.007);

      pill.style.width = `${w}px`;
      pill.style.transform = `translate3d(${clampedX.toFixed(1)}px, -50%, 0) scaleX(${sx.toFixed(3)}) scaleY(${sy.toFixed(3)})`;
      pill.style.opacity = "1";
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    pointerDownRef.current = false;
    try {
      if (capsuleRef.current?.hasPointerCapture(e.pointerId)) {
        capsuleRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      justDraggedRef.current = true;
      window.setTimeout(() => {
        justDraggedRef.current = false;
      }, 120);
      setDragging(false);
      setDragHoverId(null);
      const destId = targetIdRef.current;
      setActiveId(destId);
      snapPillToId(destId);
      scrollToSection(`#${destId}`);
    }
  };

  const onCapsulePointerLeave = () => {
    const cap = capsuleRef.current;
    if (!cap) return;
    cap.style.setProperty("--nav-x", "50%");
    cap.style.setProperty("--nav-y", "50%");
    cap.style.setProperty("--nav-rx", "0deg");
    cap.style.setProperty("--nav-ry", "0deg");
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-[1000] pointer-events-none transition-[padding,background-color] duration-300 [perspective:1200px] ${
        scrolled ? "pt-[calc(10px+env(safe-area-inset-top,0px))]" : "pt-[calc(14px+env(safe-area-inset-top,0px))]"
      } px-[clamp(16px,3.6vw,48px)] max-[900px]:pb-2.5`}
      style={
        scrolled
          ? {
              background:
                theme === "light"
                  ? "linear-gradient(180deg, rgba(247,246,242,0.88) 0%, rgba(247,246,242,0.5) 70%, transparent 100%)"
                  : "linear-gradient(180deg, rgba(5,5,10,0.82) 0%, rgba(5,5,10,0.44) 70%, transparent 100%)",
            }
          : undefined
      }
    >
      <div className="pointer-events-auto max-w-[1380px] h-[58px] mx-auto flex items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#");
          }}
          className="font-display font-extrabold text-[1.06rem] tracking-[0.04em] whitespace-nowrap shrink-0"
        >
          SANDANIMNE<span className="text-spectral">.</span>
        </a>

        {/* True Apple iOS 26 Ultra-Clear Crystal Liquid Glass Draggable Capsule */}
        <div
          ref={capsuleRef}
          id="nav-links"
          onPointerDown={onCapsulePointerDown}
          onPointerMove={onCapsulePointerMove}
          onPointerLeave={onCapsulePointerLeave}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (justDraggedRef.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className={`hidden min-[901px]:flex items-center gap-0.5 px-1.5 py-1.5 rounded-full liquid-nav-capsule ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <span
            ref={pillRef}
            id="nav-active-pill"
            aria-hidden="true"
            className={`liquid-nav-droplet absolute top-1/2 left-0 rounded-full pointer-events-none z-[1] ${
              dragging
                ? "is-dragging h-[37px] transition-[height,box-shadow] duration-150"
                : "h-[33px] transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
            }`}
            style={{ width: 0, opacity: 0 }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id || dragHoverId === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(item.id);
                  scrollToSection(item.href);
                }}
                className={`relative z-[2] px-3 py-1.5 text-[0.82rem] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5">
          <LiquidButton
            variant="ghost"
            id="demo-launcher-btn"
            onClick={() => openDemoWindow({ key: "hyperii" })}
            className="hidden min-[901px]:inline-flex px-3 py-1.5 text-[0.8rem]"
            aria-label="Open Live Demos Window"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 status-led-pulse shrink-0" aria-hidden="true" />
            <AppWindow className="w-3.5 h-3.5 shrink-0 ic-lift" />
            <span>Demos</span>
          </LiquidButton>

          <button
            id="cmd-palette-trigger"
            type="button"
            onClick={openCmd}
            className="hidden min-[901px]:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[0.8rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Open Command Palette (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="font-mono-code text-[0.68rem] px-1.5 py-0.5 rounded bg-[var(--bg-wash)] text-[var(--accent-cyan)]">
              ⌘K
            </kbd>
          </button>

          <button
            id="resume-btn"
            type="button"
            onClick={openResumeModal}
            className="hidden min-[901px]:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[0.8rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Open Curriculum Vitae"
          >
            <FileText className="w-3.5 h-3.5 shrink-0 ic-lift" />
            <span>CV</span>
          </button>

          <button
            id="theme-toggle"
            type="button"
            onClick={() => {
              toggleTheme();
              showToast(
                theme === "dark"
                  ? "GRADING // ALABASTER PEARL LIGHT"
                  : "GRADING // OBSIDIAN AURORA DARK"
              );
            }}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] min-[901px]:min-w-[36px] min-[901px]:min-h-[36px] rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-wash)] transition-colors"
            aria-label="Toggle Dark and Light Theme"
          >
            {theme === "dark" ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
          </button>

          <LiquidButton
            variant="primary"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#contact");
            }}
            className="hidden min-[901px]:inline-flex px-4 py-2 text-[0.82rem]"
          >
            <Send className="w-3.5 h-3.5 shrink-0 ic-send" />
            <span>Let's Talk</span>
          </LiquidButton>

          <button
            id="hamburger"
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileMenuOpen}
            className="min-[901px]:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </nav>
  );
};
