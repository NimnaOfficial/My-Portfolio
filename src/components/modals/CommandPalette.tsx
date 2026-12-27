import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useTheme } from "../../context/ThemeContext";
import { usePerformance } from "../../context/PerformanceContext";
import { PROJECTS } from "../../data/projects";

interface CmdItem {
  id: string;
  label: string;
  category: string;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    cmdOpen,
    openCmd,
    closeCmd,
    scrollToSection,
    openDemoWindow,
    openResumeModal,
    setActiveProjectIndex,
    cycleFieldMode,
    showToast,
  } = usePortfolio();
  const { toggleTheme } = useTheme();
  const { cyclePreference } = usePerformance();

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdOpen) closeCmd();
        else openCmd();
      } else if (e.key === "Escape" && cmdOpen) {
        closeCmd();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [cmdOpen, openCmd, closeCmd]);

  useEffect(() => {
    if (cmdOpen) {
      setQuery("");
      setSelected(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [cmdOpen]);

  const commands = useMemo<CmdItem[]>(
    () => [
      { id: "nav-about", label: "Jump to About & Philosophy", category: "Section", run: () => scrollToSection("#about") },
      { id: "nav-proof", label: "Jump to Live Proof Lab", category: "Section", run: () => scrollToSection("#proof") },
      { id: "nav-journey", label: "Jump to Engineering Journey", category: "Section", run: () => scrollToSection("#journey") },
      { id: "nav-skills", label: "Jump to Core Focus Skills", category: "Section", run: () => scrollToSection("#skills") },
      { id: "nav-projects", label: "Jump to Flagship Systems (13)", category: "Section", run: () => scrollToSection("#projects") },
      { id: "nav-research", label: "Jump to CSx-PEDIA Portal", category: "Section", run: () => scrollToSection("#research") },
      { id: "nav-contact", label: "Jump to Contact & Form", category: "Section", run: () => scrollToSection("#contact") },
      { id: "act-demo", label: "Open Dedicated Live Demo Window", category: "Action", run: () => openDemoWindow({ key: "hyperii" }) },
      { id: "act-cv", label: "Open Official Curriculum Vitae", category: "Action", run: openResumeModal },
      { id: "act-theme", label: "Toggle Dark / Light Theme", category: "Action", run: toggleTheme },
      { id: "act-field", label: "Switch Interactive Background Field", category: "Action", run: cycleFieldMode },
      {
        id: "act-perf",
        label: "Switch Graphics Performance Mode (Auto / Eco / Ultra)",
        category: "Action",
        run: () => {
          const next = cyclePreference();
          showToast(`PERFORMANCE // ${next.toUpperCase()}`);
        },
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: `${p.title} — ${p.shortSubtitle}`,
        category: "System",
        run: () => {
          setActiveProjectIndex(p.index);
          scrollToSection("#projects");
        },
      })),
    ],
    [scrollToSection, openDemoWindow, openResumeModal, toggleTheme, cycleFieldMode, cyclePreference, showToast, setActiveProjectIndex]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 12);
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (!cmdOpen) return null;

  return (
    <div
      id="cmd-palette"
      role="dialog"
      aria-modal="true"
      aria-label="System Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCmd();
      }}
      className="fixed inset-0 z-[2300] flex items-start justify-center pt-[12vh] px-4 bg-black/70 backdrop-blur-md"
    >
      <div
        className="w-full max-w-[580px] rounded-2xl overflow-hidden border border-[var(--hairline-strong)] shadow-2xl"
        style={{ backgroundColor: "var(--bg-canvas)" }}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--hairline)]">
          <span className="font-mono-code text-sm text-[var(--accent-cyan)]">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((s) => (s + 1) % Math.max(filtered.length, 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((s) => (s - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
              } else if (e.key === "Enter" && filtered[selected]) {
                e.preventDefault();
                closeCmd();
                filtered[selected].run();
              }
            }}
            placeholder="Jump to project, section, CV, or performance mode..."
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
          />
          <kbd className="font-mono-code text-[11px] px-1.5 py-0.5 rounded bg-[var(--bg-wash)] text-[var(--text-muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto overscroll-contain p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--text-muted)]">
              No matching command for "{query}".
            </p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  closeCmd();
                  item.run();
                }}
                onMouseEnter={() => setSelected(idx)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors ${
                  idx === selected
                    ? "bg-[var(--bg-wash-strong)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-wash)]"
                }`}
              >
                <span className="truncate">{item.label}</span>
                <span className="font-mono-code text-[11px] text-[var(--accent-cyan)] shrink-0">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
