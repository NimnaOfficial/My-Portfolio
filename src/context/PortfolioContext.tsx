import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import type { VisitorLensKey } from "../data/profile";
import { LENS_PROFILES } from "../data/profile";
import type { ProofTabKey } from "../data/research";
import { LIVE_DEMOS } from "../data/projects";

export type FieldMode = "vortex" | "mesh" | "flux";

export interface DemoLaunchConfig {
  key?: string;
  url?: string;
  title?: string;
  note?: string;
}

interface PortfolioContextValue {
  activeLens: VisitorLensKey;
  setActiveLens: (lens: VisitorLensKey) => void;
  activeProofTab: ProofTabKey;
  setActiveProofTab: (tab: ProofTabKey) => void;
  activeProjectIndex: number;
  setActiveProjectIndex: (idx: number) => void;
  fieldMode: FieldMode;
  cycleFieldMode: () => void;
  demoModalOpen: boolean;
  activeDemo: { key?: string; url: string; title: string; note: string };
  openDemoWindow: (config?: DemoLaunchConfig) => void;
  closeDemoWindow: () => void;
  resumeModalOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
  cmdOpen: boolean;
  openCmd: () => void;
  closeCmd: () => void;
  toastMessage: string;
  toastVisible: boolean;
  showToast: (msg: string) => void;
  scrollToSection: (selector: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const FIELD_ORDER: { mode: FieldMode; toast: string }[] = [
  { mode: "vortex", toast: "BACKGROUND // INTERACTIVE VORTEX FIELD" },
  { mode: "mesh", toast: "BACKGROUND // TOUCHABLE ELASTIC MESH" },
  { mode: "flux", toast: "BACKGROUND // QUANTUM FLUX WAVES" },
];

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeLens, setActiveLensState] = useState<VisitorLensKey>("all");
  const [activeProofTab, setActiveProofTab] = useState<ProofTabKey>("hyperii");
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [fieldMode, setFieldMode] = useState<FieldMode>("vortex");

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState<{
    key?: string;
    url: string;
    title: string;
    note: string;
  }>({
    key: LIVE_DEMOS[0].key,
    url: LIVE_DEMOS[0].url,
    title: LIVE_DEMOS[0].title,
    note: LIVE_DEMOS[0].note,
  });

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastVisible(false), 2600);
  }, []);

  const setActiveLens = useCallback(
    (lens: VisitorLensKey) => {
      const profile = LENS_PROFILES[lens];
      if (!profile) return;
      setActiveLensState(lens);
      setActiveProofTab(profile.proofTab);
      setActiveProjectIndex(profile.projectIndex);
      showToast(profile.toast);
    },
    [showToast]
  );

  const cycleFieldMode = useCallback(() => {
    setFieldMode((prev) => {
      const idx = FIELD_ORDER.findIndex((f) => f.mode === prev);
      const next = FIELD_ORDER[(idx + 1) % FIELD_ORDER.length];
      showToast(next.toast);
      return next.mode;
    });
  }, [showToast]);

  const openDemoWindow = useCallback(
    (config: DemoLaunchConfig = { key: "hyperii" }) => {
      const found = config.key ? LIVE_DEMOS.find((d) => d.key === config.key) : undefined;
      setActiveDemo({
        key: found?.key ?? config.key,
        url: config.url || found?.url || LIVE_DEMOS[0].url,
        title: config.title || found?.title || "Live Deployment Preview",
        note: config.note || found?.note || "Live production deployment rendered inside portfolio viewport.",
      });
      setResumeModalOpen(false);
      setCmdOpen(false);
      setDemoModalOpen(true);
      showToast("LIVE VIEWPORT // DEDICATED DEMO WINDOW OPEN");
    },
    [showToast]
  );

  const closeDemoWindow = useCallback(() => setDemoModalOpen(false), []);

  const openResumeModal = useCallback(() => {
    setDemoModalOpen(false);
    setCmdOpen(false);
    setResumeModalOpen(true);
  }, []);
  const closeResumeModal = useCallback(() => setResumeModalOpen(false), []);

  const openCmd = useCallback(() => {
    setDemoModalOpen(false);
    setResumeModalOpen(false);
    setCmdOpen(true);
  }, []);
  const closeCmd = useCallback(() => setCmdOpen(false), []);

  const scrollToSection = useCallback((selector: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    if (!selector || selector === "#") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.querySelector(selector);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 74;
    window.scrollTo({ top, behavior });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        activeLens,
        setActiveLens,
        activeProofTab,
        setActiveProofTab,
        activeProjectIndex,
        setActiveProjectIndex,
        fieldMode,
        cycleFieldMode,
        demoModalOpen,
        activeDemo,
        openDemoWindow,
        closeDemoWindow,
        resumeModalOpen,
        openResumeModal,
        closeResumeModal,
        cmdOpen,
        openCmd,
        closeCmd,
        toastMessage,
        toastVisible,
        showToast,
        scrollToSection,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used within PortfolioProvider");
  return ctx;
}
