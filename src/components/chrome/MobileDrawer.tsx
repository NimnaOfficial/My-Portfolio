import React, { useEffect } from "react";
import { AppWindow, FileText, Send } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { LiquidButton } from "../ui/LiquidButton";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#proof", label: "Proof Lab" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Systems" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ open, onClose }) => {
  const { openDemoWindow, openResumeModal, scrollToSection } = usePortfolio();
  const { reducedMotion } = usePerformance();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="mobile-drawer"
          id="mobile-menu"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[990] flex items-center justify-center overflow-y-auto overscroll-contain backdrop-blur-xl px-6 py-24"
          style={{ backgroundColor: "var(--bg-overlay)" }}
        >
      <div className="flex flex-col items-center gap-5 w-full max-w-xs text-center">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              scrollToSection(link.href);
            }}
            className="font-display text-2xl font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors min-h-[44px] flex items-center"
          >
            {link.label}
          </a>
        ))}

        <button
          type="button"
          onClick={() => {
            onClose();
            openDemoWindow({ key: "hyperii" });
          }}
          className="inline-flex items-center gap-2 font-mono-code text-sm text-[var(--accent-cyan)] min-h-[44px]"
        >
          <AppWindow className="w-4 h-4" />
          <span>Open Live Demos</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onClose();
            openResumeModal();
          }}
          className="inline-flex items-center gap-2 font-mono-code text-sm text-[var(--accent-cyan)] min-h-[44px]"
        >
          <FileText className="w-4 h-4" />
          <span>Open Official CV</span>
        </button>

        <LiquidButton
          variant="primary"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            scrollToSection("#contact");
          }}
          className="mt-2 px-7 py-3.5 text-sm min-h-[48px]"
        >
          <Send className="w-4 h-4" />
          <span>Start a project</span>
        </LiquidButton>
      </div>
    </m.div>
      )}
    </AnimatePresence>
  );
};
