import React, { useEffect } from "react";
import { X, Download, Copy } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePerformance } from "../../context/PerformanceContext";
import { CONTACT_INFO } from "../../data/profile";
import { LiquidButton } from "../ui/LiquidButton";
import { GitHubIcon } from "../icons/BrandIcons";

export const ResumeModal: React.FC = () => {
  const { resumeModalOpen, closeResumeModal, showToast } = usePortfolio();
  const { reducedMotion } = usePerformance();

  useEffect(() => {
    if (!resumeModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeResumeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [resumeModalOpen, closeResumeModal]);

  return (
    <AnimatePresence>
      {resumeModalOpen && (
        <m.div
          key="resume-backdrop"
          id="resume-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeResumeModal();
          }}
          className="fixed inset-0 z-[2200] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md overscroll-contain"
        >
          <m.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99, y: -8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[820px] max-h-[90vh] max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl p-5 sm:p-7 min-[901px]:p-10 border border-[var(--hairline-strong)]"
            style={{ backgroundColor: "var(--bg-canvas)" }}
          >
            <button
              id="resume-close-btn"
              type="button"
              onClick={closeResumeModal}
              aria-label="Close Resume Modal"
              className="absolute top-4 right-4 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full hover:bg-[var(--bg-wash)] active:scale-[0.96]"
            >
              <X className="w-5 h-5" />
            </button>

        <div className="mb-7 pb-6 border-b border-[var(--hairline)]">
          <div className="font-mono-code text-[11px] tracking-[0.16em] text-[var(--accent-cyan)] mb-2">
            CURRICULUM VITAE // UPDATED DEC 2026
          </div>
          <h2 id="resume-modal-title" className="font-display font-extrabold text-2xl sm:text-3xl mb-1">
            K. G. L. SANDANIMNE
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mb-3">
            Software Engineering Undergraduate · Systems &amp; Full-Stack Developer
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono-code text-xs text-[var(--text-muted)]">
            <span>{CONTACT_INFO.shortLocation}</span>
            <span>{CONTACT_INFO.phone}</span>
            <span>{CONTACT_INFO.email}</span>
            <span>GitHub: NimnaOfficial · GitLab: nimna9c</span>
          </div>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h3 className="font-mono-code text-xs tracking-[0.14em] uppercase text-[var(--accent-violet)] mb-2">
              Summary
            </h3>
            <p>
              Software Engineering undergraduate at the National Institute of Business Management (NIBM) with hands-on experience building Java/Spring Boot backends, React/TypeScript applications, and Rust/C++ systems projects. Experienced in REST API development, distributed architectures, SQL/NoSQL databases, and AI integration.
            </p>
          </section>

          <section>
            <h3 className="font-mono-code text-xs tracking-[0.14em] uppercase text-[var(--accent-violet)] mb-2">
              Education
            </h3>
            <ul className="space-y-3">
              <li>
                <strong className="text-[var(--text-primary)]">Higher National Diploma in Software Engineering</strong> — NIBM Colombo 07 (04/2026 – Present · ID: COHNDSE26.1F-004)
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Diploma in Software Engineering</strong> — NIBM Colombo 07 (02/2025 – 02/2026)
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Foundation Course in Software Engineering</strong> — NIBM Colombo (08/2024 – 11/2024)
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Intensive General English &amp; Leadership (50-Day Residential Camp)</strong> — British Way English Academy (06/2024 – 07/2024)
              </li>
            </ul>
          </section>

          <section>
            <h3 className="font-mono-code text-xs tracking-[0.14em] uppercase text-[var(--accent-violet)] mb-2">
              Experience &amp; Highlights
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong className="text-[var(--text-primary)]">Associate — MD Computers (Pvt) Ltd (08/2024 – 01/2025):</strong> Built, stress-tested, and diagnosed custom desktop workstations, BIOS/UEFI, drivers, and OS faults.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">HyperII v3.0 Protocol:</strong> 12-crate quantum-safe Rust protocol &amp; WebAssembly SDK published on crates.io and npm.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">AgentGate &amp; Sinhala ASR Suite:</strong> Choreo IAM AI agent security gateway and 90.5 MB 100% offline Sinhala speech-to-text plugin suite.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">IEEE &amp; CSSL Member · IEEEXtreme 20.0:</strong> 1,111.73 global points (Team DarkModeDevs).
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--hairline)] flex flex-wrap items-center gap-4">
          <LiquidButton
            variant="primary"
            href="K_G_L_Sandanimne_ResumeFNL.pdf"
            download="K_G_L_Sandanimne_ResumeFNL.pdf"
            className="px-6 py-3 text-sm min-h-[46px]"
          >
            <Download className="w-4 h-4" />
            <span>Download Official CV PDF</span>
          </LiquidButton>

          <a
            href="https://github.com/NimnaOfficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub Profile ↗</span>
          </a>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(CONTACT_INFO.email).catch(() => {});
              showToast(`COPIED // ${CONTACT_INFO.email}`);
            }}
            className="inline-flex items-center gap-2 text-sm min-h-[44px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Email</span>
          </button>
        </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
};
