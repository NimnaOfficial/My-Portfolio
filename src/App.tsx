import React, { Suspense, lazy, useState } from "react";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { ThemeProvider } from "./context/ThemeContext";
import { PerformanceProvider } from "./context/PerformanceContext";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import { useSmoothWheel } from "./hooks/useSmoothWheel";
import { useLiquidProximity } from "./hooks/useLiquidProximity";

import { PagePreloader } from "./components/chrome/PagePreloader";
import { AmbientFieldCanvas } from "./components/chrome/AmbientFieldCanvas";
import { HudCursor } from "./components/chrome/HudCursor";
import { LiquidNavbar } from "./components/chrome/LiquidNavbar";
import { MobileDrawer } from "./components/chrome/MobileDrawer";
import { FloatingControls } from "./components/chrome/FloatingControls";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";

// Code-split below-the-fold sections & modals for rapid first paint on low-end devices
const ProofLabSection = lazy(() =>
  import("./components/sections/ProofLabSection").then((m) => ({ default: m.ProofLabSection }))
);
const JourneySection = lazy(() =>
  import("./components/sections/JourneySection").then((m) => ({ default: m.JourneySection }))
);
const SkillsSection = lazy(() =>
  import("./components/sections/SkillsSection").then((m) => ({ default: m.SkillsSection }))
);
const ProjectsSection = lazy(() =>
  import("./components/sections/ProjectsSection").then((m) => ({ default: m.ProjectsSection }))
);
const ResearchPortal = lazy(() =>
  import("./components/sections/ResearchPortal").then((m) => ({ default: m.ResearchPortal }))
);
const ContactSection = lazy(() =>
  import("./components/sections/ContactSection").then((m) => ({ default: m.ContactSection }))
);
const SmokedFooter = lazy(() =>
  import("./components/sections/SmokedFooter").then((m) => ({ default: m.SmokedFooter }))
);
const LiveDemoModal = lazy(() =>
  import("./components/modals/LiveDemoModal").then((m) => ({ default: m.LiveDemoModal }))
);
const ResumeModal = lazy(() =>
  import("./components/modals/ResumeModal").then((m) => ({ default: m.ResumeModal }))
);
const CommandPalette = lazy(() =>
  import("./components/modals/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);

const PortfolioShell: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { demoModalOpen, resumeModalOpen, cmdOpen } = usePortfolio();

  useSmoothWheel(mobileMenuOpen || demoModalOpen || resumeModalOpen || cmdOpen);
  useLiquidProximity();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-5 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-violet-600 focus:text-white focus:font-mono-code focus:text-xs"
      >
        Skip to main content
      </a>

      <PagePreloader />
      <AmbientFieldCanvas />
      <HudCursor />

      <LiquidNavbar
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />
      <MobileDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main id="main-content" className="relative z-[1]">
        <HeroSection />
        <AboutSection />

        <Suspense fallback={<div className="min-h-[40vh]" />}>
          <ProofLabSection />
          <JourneySection />
          <SkillsSection />
          <ProjectsSection />
          <ResearchPortal />
          <ContactSection />
        </Suspense>
      </main>

      <div className="relative z-[1]">
        <Suspense fallback={null}>
          <SmokedFooter />
        </Suspense>
      </div>

      <FloatingControls />

      <Suspense fallback={null}>
        <LiveDemoModal />
        <ResumeModal />
        <CommandPalette />
      </Suspense>
    </>
  );
};

export const App: React.FC = () => (
  <LazyMotion features={domMax} strict>
    <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.35, bounce: 0 }}>
      <ThemeProvider>
        <PerformanceProvider>
          <PortfolioProvider>
            <PortfolioShell />
          </PortfolioProvider>
        </PerformanceProvider>
      </ThemeProvider>
    </MotionConfig>
  </LazyMotion>
);

export default App;
