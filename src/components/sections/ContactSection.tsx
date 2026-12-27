import React, { useRef, useState } from "react";
import { MapPin, Mail, Phone, Clock, Globe, Copy, Check, Send } from "lucide-react";
import { useInView } from "motion/react";
import { CONTACT_INFO } from "../../data/profile";
import { usePortfolio } from "../../context/PortfolioContext";
import { LiquidButton } from "../ui/LiquidButton";
import { KineticHeading } from "../ui/KineticHeading";
import {
  GitHubIcon,
  GitLabIcon,
  LinkedInIcon,
  StackOverflowIcon,
} from "../icons/BrandIcons";

export const ContactSection: React.FC = () => {
  const { showToast } = usePortfolio();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.1 });
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = CONTACT_INFO.email;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
    setCopied(true);
    showToast(`COPIED // ${CONTACT_INFO.email}`);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setFeedback({ text: "Enter your name, email address, and message before sending.", ok: false });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      if (res.ok) {
        form.reset();
        setFeedback({ text: "Message sent. Expect a direct reply within 24 hours (IST).", ok: true });
        showToast("TRANSMISSION CONFIRMED");
      } else {
        setFeedback({ text: "Unable to send right now. Email sandanimne01@gmail.com directly.", ok: false });
      }
    } catch {
      setFeedback({ text: "Connection interrupted. Check your network or email directly.", ok: false });
    } finally {
      setSubmitting(false);
    }
  };

  const renderBrandIcon = (icon: (typeof CONTACT_INFO.socials)[number]["icon"]) => {
    switch (icon) {
      case "github":
        return <GitHubIcon className="w-4 h-4 ic-gh" />;
      case "gitlab":
        return <GitLabIcon className="w-4 h-4 ic-gh" />;
      case "linkedin":
        return <LinkedInIcon className="w-4 h-4 ic-lift" />;
      default:
        return <StackOverflowIcon className="w-4 h-4 ic-lift" />;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative py-[clamp(70px,10vh,128px)] cv-auto ${!inView ? "anim-paused" : ""}`}
    >
      <div className="max-w-[1360px] mx-auto px-[clamp(18px,4.5vw,56px)]">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 items-start mb-16 max-[900px]:text-center">
          <div className="min-w-0 max-[900px]:flex max-[900px]:flex-col max-[900px]:items-center">
            <span className="sparkle-orbit text-2xl text-[var(--accent-violet)] mb-3" aria-hidden="true">
              ✦
            </span>
            <KineticHeading
              lines={["Let's Start Work", "Together."]}
              className="font-display font-extrabold text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.04] tracking-[-0.03em] [text-wrap:balance]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 min-w-0">
            <div className="flex flex-col max-[900px]:items-center gap-2 min-w-0">
              <h4 className="inline-flex items-center gap-2 font-mono-code text-[0.72rem] tracking-[0.16em] text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>LOCATION:</span>
              </h4>
              <p className="text-[0.94rem] text-[var(--text-secondary)]">
                {CONTACT_INFO.locationLines[0]}
                <br />
                {CONTACT_INFO.locationLines[1]}
              </p>
            </div>

            <div className="flex flex-col max-[900px]:items-center gap-2 min-w-0">
              <h4 className="inline-flex items-center gap-2 font-mono-code text-[0.72rem] tracking-[0.16em] text-[var(--text-muted)]">
                <Mail className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>EMAIL &amp; PHONE:</span>
              </h4>
              <div className="flex flex-wrap items-center max-[900px]:justify-center gap-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[0.92rem] text-[var(--accent-cyan)] hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 ic-lift" />
                  <span>{CONTACT_INFO.email} ↗</span>
                </a>
                <LiquidButton
                  variant="ghost"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className="px-3 py-1 text-[0.74rem] font-mono-code min-h-[34px]"
                  aria-label="Copy Email to Clipboard"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 ic-lift" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </LiquidButton>
              </div>
              <p className="text-[0.82rem] text-[var(--text-muted)] flex flex-wrap items-center max-[900px]:justify-center gap-1.5">
                <a href={CONTACT_INFO.phoneHref} className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]">
                  <Phone className="w-3.5 h-3.5 ic-phone" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
                <span>•</span>
                <a href={`mailto:${CONTACT_INFO.secondaryEmail}`} className="hover:text-[var(--text-primary)]">
                  {CONTACT_INFO.secondaryEmail}
                </a>
              </p>
            </div>

            <div className="flex flex-col max-[900px]:items-center gap-2 min-w-0">
              <h4 className="inline-flex items-center gap-2 font-mono-code text-[0.72rem] tracking-[0.16em] text-[var(--text-muted)]">
                <Clock className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>AVAILABILITY:</span>
              </h4>
              <p className="text-[0.94rem] text-[var(--text-secondary)]">
                {CONTACT_INFO.availability[0]}
                <br />
                {CONTACT_INFO.availability[1]}
              </p>
            </div>

            <div className="flex flex-col max-[900px]:items-center gap-2 min-w-0">
              <h4 className="inline-flex items-center gap-2 font-mono-code text-[0.72rem] tracking-[0.16em] text-[var(--text-muted)]">
                <Globe className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>NETWORKS:</span>
              </h4>
              <div className="flex flex-col max-[900px]:items-center gap-2">
                {CONTACT_INFO.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[0.9rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {renderBrandIcon(soc.icon)}
                    <span>{soc.label} ↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Map + Overlap Contact Form */}
      <div className="max-w-[1360px] mx-auto px-[clamp(14px,4vw,56px)]">
        <div className="w-full h-[300px] min-[901px]:h-[420px] rounded-3xl overflow-hidden border border-[var(--hairline)]">
          <iframe
            src={CONTACT_INFO.mapEmbedUrl}
            title="Western Province Sri Lanka Location Map"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-0 grayscale-[0.45] contrast-[1.08] opacity-85"
          />
        </div>

        <div
          className="relative z-10 w-[94%] min-[901px]:w-[78%] max-w-[820px] mx-auto -mt-20 min-[901px]:-mt-28 rounded-3xl p-7 min-[901px]:p-12 border border-[var(--hairline)] text-center"
          style={{
            backgroundColor: "var(--bg-overlay)",
            boxShadow: "0 24px 64px -18px rgba(0, 0, 0, 0.45)",
          }}
        >
          <div className="sparkle-orbit text-xl text-[var(--accent-violet)] mb-2" aria-hidden="true">
            ✦
          </div>
          <KineticHeading
            as="h3"
            lines={["Let's Bring Your Vision", "Into Reality"]}
            className="font-display font-extrabold text-[clamp(1.5rem,3vw,2.2rem)] leading-tight mb-2 [text-wrap:balance]"
          />
          <p className="text-[0.86rem] text-[var(--text-muted)] mb-8">
            Your email address will not be published. Required fields are marked *
          </p>

          <form id="contact-form" onSubmit={handleSubmit} className="space-y-6 text-left" noValidate>
            <input type="hidden" name="access_key" value={CONTACT_INFO.web3FormsKey} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="input-beam-wrap">
                <label htmlFor="contact-name" className="sr-only">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your Name *"
                  className="w-full bg-transparent border-b border-[var(--hairline-strong)] py-3 text-[0.95rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors"
                />
                <span className="input-beam-line" aria-hidden="true">
                  <span className="lava-bar-flow" />
                </span>
              </div>
              <div className="input-beam-wrap">
                <label htmlFor="contact-email" className="sr-only">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Your Email *"
                  className="w-full bg-transparent border-b border-[var(--hairline-strong)] py-3 text-[0.95rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors"
                />
                <span className="input-beam-line" aria-hidden="true">
                  <span className="lava-bar-flow" />
                </span>
              </div>
            </div>

            <div className="input-beam-wrap">
              <label htmlFor="contact-website" className="sr-only">Website or Portfolio Link</label>
              <input
                id="contact-website"
                name="website"
                type="url"
                autoComplete="url"
                placeholder="Website / Portfolio Link (Optional)"
                className="w-full bg-transparent border-b border-[var(--hairline-strong)] py-3 text-[0.95rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors"
              />
              <span className="input-beam-line" aria-hidden="true">
                <span className="lava-bar-flow" />
              </span>
            </div>

            <div className="input-beam-wrap">
              <label htmlFor="contact-message" className="sr-only">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about your project or role *"
                className="w-full bg-transparent border-b border-[var(--hairline-strong)] py-3 text-[0.95rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors resize-y"
              />
              <span className="input-beam-line" aria-hidden="true">
                <span className="lava-bar-flow" />
              </span>
            </div>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`text-center font-mono-code text-[0.8rem] ${
                  feedback.ok ? "text-emerald-400" : "text-pink-400"
                }`}
              >
                {feedback.text}
              </p>
            )}

            <div className="flex justify-center pt-2">
              <LiquidButton
                variant="primary"
                type="submit"
                id="contact-submit-btn"
                disabled={submitting}
                className="px-8 py-3.5 text-[0.94rem] min-h-[48px]"
              >
                <Send className="w-4 h-4 ic-send" />
                <span>{submitting ? "Sending..." : "Get In Touch"}</span>
              </LiquidButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
