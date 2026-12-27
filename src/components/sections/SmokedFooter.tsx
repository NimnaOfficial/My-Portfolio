import React, { useRef } from "react";
import { MapPin, Phone, Mail, ShieldCheck, Orbit, LockKeyhole } from "lucide-react";
import { useInView } from "motion/react";
import { CONTACT_INFO, FOOTER_DISCIPLINES, FOOTER_PLATFORMS } from "../../data/profile";
import { usePerformance } from "../../context/PerformanceContext";
import { GitHubIcon, GitLabIcon } from "../icons/BrandIcons";

export const SmokedFooter: React.FC = () => {
  const { tier, reducedMotion } = usePerformance();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { amount: 0.1 });

  const renderPlatformIcon = (icon: (typeof FOOTER_PLATFORMS)[number]["icon"]) => {
    switch (icon) {
      case "github":
        return <GitHubIcon className="w-4 h-4" />;
      case "gitlab":
        return <GitLabIcon className="w-4 h-4" />;
      case "shield":
        return <ShieldCheck className="w-4 h-4" />;
      case "orbit":
        return <Orbit className="w-4 h-4" />;
      default:
        return <LockKeyhole className="w-4 h-4" />;
    }
  };

  return (
    <footer
      ref={ref}
      className={`relative overflow-hidden mega-footer-surface pt-28 pb-[calc(92px+env(safe-area-inset-bottom,0px))] min-[901px]:pb-10 ${
        !inView ? "anim-paused" : ""
      }`}
    >
      {/* Billowing Volumetric Smoked Mist (GPU translate3d only, paused off-screen & Eco) */}
      <div
        aria-hidden="true"
        className="eco-pause pointer-events-none absolute -inset-x-[18%] top-0 bottom-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 44% at 22% 45%, rgba(88,28,135,0.32) 0%, rgba(4,4,12,0.58) 48%, transparent 74%), radial-gradient(ellipse 40% 48% at 78% 58%, rgba(8,145,178,0.24) 0%, rgba(4,4,12,0.6) 48%, transparent 74%)",
          animation: reducedMotion || tier === "eco" ? "none" : "gpuSmokeDrift 22s ease-in-out infinite alternate",
        }}
      />

      <div className="relative z-[2] max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)]">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-10 mb-14 max-[900px]:text-center">
          <div className="flex flex-col max-[900px]:items-center">
            <h4 className="font-mono-code text-[0.72rem] tracking-[0.16em] uppercase text-slate-400 mb-4">
              Disciplines
            </h4>
            <ul className="space-y-2.5 text-[0.94rem] text-slate-300">
              {FOOTER_DISCIPLINES.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col max-[900px]:items-center">
            <h4 className="font-mono-code text-[0.72rem] tracking-[0.16em] uppercase text-slate-400 mb-4">
              Coordinates
            </h4>
            <div className="space-y-2.5 text-[0.94rem] text-slate-300 flex flex-col max-[900px]:items-center">
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{CONTACT_INFO.shortLocation}</span>
              </p>
              <a href={CONTACT_INFO.phoneHref} className="inline-flex items-center gap-2 text-white hover:text-cyan-300 transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="inline-flex items-center gap-2 text-white hover:text-cyan-300 transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col max-[900px]:items-center">
            <h4 className="font-mono-code text-[0.72rem] tracking-[0.16em] uppercase text-slate-400 mb-4">
              Live Platforms
            </h4>
            <div className="flex flex-col max-[900px]:items-center gap-2.5 text-[0.94rem] text-slate-300">
              {FOOTER_PLATFORMS.map((p) => (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  {renderPlatformIcon(p.icon)}
                  <span>{p.label} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <p className="font-mono-code text-[0.73rem] text-slate-400 mb-4">
            Copyright © 2026 K.G.L. Sandanimne. Engineered with React 19, TypeScript, Tailwind v4 &amp; Motion.
          </p>
          <div className="footer-wordmark-faded" aria-hidden="true">
            SANDANIMNE.
          </div>
        </div>
      </div>
    </footer>
  );
};
