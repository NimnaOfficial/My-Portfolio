document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = () =>
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    window.innerWidth > 900;

  // =========================================================
  // // 0. EVOLVED TACTICAL HUD (FINE-POINTER DESKTOP ONLY)
  // =========================================================
  const hudCursor = document.getElementById("hud-cursor");
  const hudData = document.getElementById("hud-data");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let currentRotation = 0;
  let rotationVelocity = 0;
  let hudHasMoved = false;
  let idleTimeout = null;
  const hudSpeed = 0.52;

  if (hudCursor && hudData && isFinePointer() && !prefersReducedMotion) {
    const interactiveElements = document.querySelectorAll(
      "a, button, .thumb-card, .timeline-card, .accordion-header, .paper-card, .archive-card, input, textarea, .hamburger",
    );

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!hudHasMoved) {
          cursorX = mouseX;
          cursorY = mouseY;
          hudHasMoved = true;
          hudCursor.classList.add("is-ready");
        }

        hudCursor.classList.remove("is-idle");

        clearTimeout(idleTimeout);
        idleTimeout = setTimeout(() => {
          if (!hudCursor.classList.contains("active-target")) {
            hudCursor.classList.add("is-idle");
          }
        }, 180);

        if (!hudCursor.classList.contains("active-target")) {
          hudData.textContent = `SYS.ONLINE // X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`;
        }
      },
      { passive: true },
    );

    document.documentElement.addEventListener("mouseleave", () => {
      hudCursor.classList.remove("is-ready");
    });

    document.documentElement.addEventListener("mouseenter", () => {
      if (hudHasMoved) hudCursor.classList.add("is-ready");
    });

    function animateHUD() {
      if (!document.hidden && hudHasMoved && isFinePointer()) {
        const velX = mouseX - cursorX;
        const velY = mouseY - cursorY;

        cursorX += velX * hudSpeed;
        cursorY += velY * hudSpeed;

        hudCursor.style.transform = `translate3d(calc(${cursorX}px - 12px), calc(${cursorY}px - 12px), 0)`;

        const dragX = velX * -0.15;
        const dragY = velY * -0.15;
        const targetSpinSpeed = velX * -0.4;
        rotationVelocity += (targetSpinSpeed - rotationVelocity) * 0.15;
        currentRotation += rotationVelocity;

        hudCursor.style.setProperty("--vx", `${dragX}px`);
        hudCursor.style.setProperty("--vy", `${dragY}px`);
        hudCursor.style.setProperty("--rot", `${currentRotation}deg`);
      }
      requestAnimationFrame(animateHUD);
    }

    requestAnimationFrame(animateHUD);

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        hudCursor.classList.add("active-target");
        hudCursor.classList.remove("is-idle");

        let actionText = "[ TARGET_LOCKED ]";
        if (el.tagName === "A") actionText = "[ NAV_LINK_DETECTED ]";
        if (el.classList.contains("thumb-card"))
          actionText = "[ ACCESS_PROJECT_DB ]";
        if (el.classList.contains("archive-card"))
          actionText = "[ REPOSITORY_NODE ]";
        if (el.classList.contains("paper-card"))
          actionText = "[ CSx_RESEARCH_NODE ]";
        if (
          el.classList.contains("bridge-quick-link") ||
          el.classList.contains("bridge-primary-btn")
        )
          actionText = "[ CSx_GATEWAY_HANDSHAKE ]";
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA")
          actionText = "[ AWAITING_KEYSTROKES ]";
        if (el.classList.contains("accordion-header"))
          actionText = "[ EXPAND_MODULE ]";

        hudData.textContent = actionText;
      });

      el.addEventListener("mouseleave", () => {
        hudCursor.classList.remove("active-target");
        hudData.textContent = `SYS.ONLINE // X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`;
      });
    });
  }

  // =========================================================
  // // 1. SMOOTH SCROLL REVEAL ENGINE (GLITCH-FREE + JUMP-SAFE)
  // =========================================================
  const hiddenElements = Array.from(document.querySelectorAll(".reveal-up"));
  const revealAboveOrInView = () => {
    const thresholdY = window.innerHeight + 40;
    for (let i = hiddenElements.length - 1; i >= 0; i--) {
      const el = hiddenElements[i];
      if (el.classList.contains("is-visible")) {
        hiddenElements.splice(i, 1);
        continue;
      }
      if (el.getBoundingClientRect().top <= thresholdY) {
        el.classList.add("is-visible");
        hiddenElements.splice(i, 1);
      }
    }
  };

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const scrollObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px 40px 0px",
      },
    );

    hiddenElements.forEach((el) => scrollObserver.observe(el));
    revealAboveOrInView();
    window.addEventListener("scroll", revealAboveOrInView, { passive: true });
  } else {
    hiddenElements.forEach((el) => el.classList.add("is-visible"));
  }

  // =========================================================
  // // 2. PHYSICS-BASED SMOOTH SCROLLING ENGINE (LENIS)
  // =========================================================
  let lenis = null;
  if (typeof Lenis !== "undefined" && !prefersReducedMotion) {
    try {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 1.8,
      });
      document.documentElement.classList.add("lenis");

      function raf(time) {
        if (!document.hidden && lenis) {
          lenis.raf(time);
        }
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    } catch (err) {
      console.warn("Lenis initialization bypassed:", err);
    }
  }

  function smoothScrollToTarget(selector) {
    if (!selector || selector === "#") {
      if (lenis) lenis.scrollTo(0, { duration: 1.1 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetEl = document.querySelector(selector);
    if (!targetEl) return;
    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -72, duration: 1.15 });
    } else {
      const top =
        targetEl.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  // Intercept internal hash anchor links so they sync smoothly with Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        smoothScrollToTarget(href);
      }
    });
  });

  // =========================================================
  // // 3. SCROLL PROGRESS, STICKY NAVBAR, SLIDING SPY & TIMELINE BEAM
  // =========================================================
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const navbar = document.getElementById("navbar");
  const navLinksWrap = document.getElementById("nav-links");
  const navActivePill = document.getElementById("nav-active-pill");
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const observedSections = document.querySelectorAll("section[id]");
  const timelineContainer = document.getElementById("timeline-container");
  const timelineLineProgress = document.getElementById("timeline-line-progress");
  const timelineDots = document.querySelectorAll(".timeline-dot");

  function moveNavActivePill(activeLink) {
    if (!navActivePill || !navLinksWrap) return;
    if (!activeLink || window.innerWidth <= 900) {
      navActivePill.style.opacity = "0";
      return;
    }
    const left = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;
    navActivePill.style.width = `${width}px`;
    navActivePill.style.transform = `translate3d(${left}px, 0, 0)`;
    navActivePill.style.opacity = "1";
  }

  function updateTimelineBeam() {
    if (!timelineContainer || !timelineLineProgress) return;
    const rect = timelineContainer.getBoundingClientRect();
    const triggerPoint = window.innerHeight * 0.58;
    const rawPct = ((triggerPoint - rect.top) / Math.max(rect.height, 1)) * 100;
    const clampedPct = Math.min(100, Math.max(0, rawPct));
    timelineLineProgress.style.height = `${clampedPct}%`;

    const beamY = rect.top + (rect.height * clampedPct) / 100;
    timelineDots.forEach((dot) => {
      const dotY = dot.getBoundingClientRect().top + 9;
      dot.classList.toggle("lit", dotY <= beamY + 12);
    });
  }

  function updateScrollState() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    if (navbar) {
      if (scrollY > 50) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    }

    if (backToTopBtn) {
      if (scrollY > 400) backToTopBtn.classList.add("visible");
      else backToTopBtn.classList.remove("visible");
    }

    updateTimelineBeam();
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", () => {
    const current = document.querySelector(".nav-links a.active");
    moveNavActivePill(current);
    updateTimelineBeam();
  });
  updateScrollState();

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            let matched = null;
            navAnchors.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("active", isMatch);
              if (isMatch) matched = link;
            });
            moveNavActivePill(matched);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    observedSections.forEach((sec) => spyObserver.observe(sec));
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => smoothScrollToTarget("#"));
  }

  // =========================================================
  // // 4. TACTICAL HUD TOAST NOTIFICATION
  // =========================================================
  const hudToast = document.getElementById("hud-toast");
  const toastText = document.getElementById("toast-text");
  let toastTimer = null;

  function showToast(message) {
    if (!hudToast || !toastText) return;
    toastText.textContent = message;
    hudToast.classList.add("active");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hudToast.classList.remove("active");
    }, 2800);
  }

  // =========================================================
  // // 5. RESUME / CV MODAL ENGINE (WITH SCROLL LOCK)
  // =========================================================
  const resumeModal = document.getElementById("resume-modal");
  const resumeBtn = document.getElementById("resume-btn");
  const heroResumeBtn = document.getElementById("hero-resume-btn");
  const mobileResumeBtn = document.getElementById("mobile-resume-btn");
  const modalClose = document.getElementById("modal-close");
  const modalCopyEmail = document.getElementById("modal-copy-email");

  function openResume() {
    if (!resumeModal) return;
    resumeModal.classList.add("active");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (lenis) lenis.stop();
    showToast("SYS.ACCESS // RESUME MATRIX LOADED");
  }

  function closeResume() {
    if (!resumeModal) return;
    resumeModal.classList.remove("active");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lenis) lenis.start();
  }

  if (resumeBtn) resumeBtn.addEventListener("click", openResume);
  if (heroResumeBtn) heroResumeBtn.addEventListener("click", openResume);
  if (modalClose) modalClose.addEventListener("click", closeResume);

  if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) closeResume();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && resumeModal.classList.contains("active")) {
        closeResume();
      }
    });
  }

  // =========================================================
  // // 6. SAFE STORAGE & UNIVERSAL CLIPBOARD ENGINE
  // =========================================================
  function getSafeStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function setSafeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage unavailable in private mode
    }
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const primaryEmail = "sandanimne01@gmail.com";
  let copyBtnResetTimer = null;

  function markEmailCopied() {
    showToast("SYS.CLIPBOARD // EMAIL COPIED");
    if (copyEmailBtn) {
      const span = copyEmailBtn.querySelector("span");
      if (span) span.textContent = "Copied ✓";
      copyEmailBtn.classList.add("is-copied");
      clearTimeout(copyBtnResetTimer);
      copyBtnResetTimer = setTimeout(() => {
        if (span) span.textContent = "Copy ⧉";
        copyEmailBtn.classList.remove("is-copied");
      }, 1900);
    }
  }

  function fallbackCopyText(text) {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      textarea.setAttribute("readonly", "");
      document.body.appendChild(textarea);
      textarea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (successful) markEmailCopied();
      else showToast(`EMAIL: ${primaryEmail}`);
    } catch {
      showToast(`EMAIL: ${primaryEmail}`);
    }
  }

  function copyEmailAction() {
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(primaryEmail)
        .then(markEmailCopied)
        .catch(() => fallbackCopyText(primaryEmail));
    } else {
      fallbackCopyText(primaryEmail);
    }
  }

  if (copyEmailBtn) copyEmailBtn.addEventListener("click", copyEmailAction);
  if (modalCopyEmail) modalCopyEmail.addEventListener("click", copyEmailAction);

  // =========================================================
  // // 7. THEME TOGGLE (ZERO-SMEAR TRANSITION SUPPRESSION)
  // =========================================================
  const themeBtn = document.getElementById("theme-toggle");
  const htmlEl = document.documentElement;
  const themeColorMeta = document.getElementById("theme-color-meta");

  function applyTheme(isLight, suppressTransitions = false) {
    if (suppressTransitions) {
      htmlEl.classList.add("theme-switching");
    }
    if (isLight) {
      htmlEl.setAttribute("data-theme", "light");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#f8fafc");
      setSafeStorage("theme", "light");
    } else {
      htmlEl.removeAttribute("data-theme");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#000000");
      setSafeStorage("theme", "dark");
    }
    if (suppressTransitions) {
      void htmlEl.offsetHeight;
      requestAnimationFrame(() => {
        htmlEl.classList.remove("theme-switching");
      });
    }
  }

  if (getSafeStorage("theme") === "light") {
    applyTheme(true, false);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isCurrentlyLight = htmlEl.getAttribute("data-theme") === "light";
      applyTheme(!isCurrentlyLight, true);
    });
  }

  // =========================================================
  // // 8. MOBILE FLOATING GLASS MENU
  // =========================================================
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("active");
    mobileMenu.setAttribute("aria-hidden", "true");
  }

  if (mobileResumeBtn) {
    mobileResumeBtn.addEventListener("click", () => {
      closeMobileMenu();
      openResume();
    });
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("active");
      mobileMenu.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (e) => {
      if (
        mobileMenu.classList.contains("active") &&
        !mobileMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
        closeMobileMenu();
      }
    });
  }

  // =========================================================
  // // 9. MAGNETIC BUTTONS & 3D TILT (FINE POINTER ONLY)
  // =========================================================
  if (isFinePointer() && !prefersReducedMotion) {
    const magneticBtns = document.querySelectorAll(".magnetic-btn");
    magneticBtns.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;

        btn.style.setProperty("--mx", `${x * 0.25}px`);
        btn.style.setProperty("--my", `${y * 0.35}px`);
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });

    const tiltCard = document.querySelector(".tilt-card");
    if (tiltCard) {
      tiltCard.addEventListener("mousemove", (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      tiltCard.addEventListener("mouseleave", () => {
        tiltCard.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      });
    }

    const paperCards = document.querySelectorAll(".paper-card");
    paperCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform =
          "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      });
    });
  }

  // =========================================================
  // // 10. ACCESSIBLE ACCORDION LOGIC (WITH RESIZE RECALC)
  // =========================================================
  const accordionItems = document.querySelectorAll(".accordion-item");
  if (accordionItems.length > 0) {
    const syncActiveAccordionHeight = () => {
      accordionItems.forEach((item) => {
        const body = item.querySelector(".accordion-body");
        if (!body) return;
        if (item.classList.contains("active")) {
          body.style.maxHeight = body.scrollHeight + "px";
        } else {
          body.style.maxHeight = "0px";
        }
      });
    };

    syncActiveAccordionHeight();
    window.addEventListener("resize", syncActiveAccordionHeight);

    accordionItems.forEach((item) => {
      const header = item.querySelector(".accordion-header");
      if (!header) return;

      const toggleItem = () => {
        const isActive = item.classList.contains("active");

        accordionItems.forEach((acc) => {
          acc.classList.remove("active");
          const accHeader = acc.querySelector(".accordion-header");
          const accBody = acc.querySelector(".accordion-body");
          if (accHeader) accHeader.setAttribute("aria-expanded", "false");
          if (accBody) accBody.style.maxHeight = "0px";
        });

        if (!isActive) {
          item.classList.add("active");
          header.setAttribute("aria-expanded", "true");
          const body = item.querySelector(".accordion-body");
          if (body) body.style.maxHeight = body.scrollHeight + "px";
        }
      };

      header.addEventListener("click", toggleItem);
      header.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleItem();
        }
      });
    });
  }

  // =========================================================
  // // 11. ENGINEERING JOURNEY CHRONOLOGY FILTER (ISOLATED)
  // =========================================================
  const timelineItems = document.querySelectorAll(".timeline-item");
  const timelineFilterChips = document.querySelectorAll(
    ".timeline-filter-chip",
  );

  if (timelineFilterChips.length > 0) {
    timelineFilterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.getAttribute("data-tfilter");
        timelineFilterChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");

        timelineItems.forEach((item) => {
          const cat = item.getAttribute("data-tcategory");
          if (filter === "all" || cat === filter) {
            item.classList.remove("dimmed");
          } else {
            item.classList.add("dimmed");
          }
        });

        showToast(`CHRONICLE // ${chip.textContent.trim()}`);
      });
    });
  }

  // =========================================================
  // // 12. 13-SYSTEM FLAGSHIP CAROUSEL & FILTER MATRIX
  // =========================================================
  const projectDatabase = [
    {
      title: "HyperII v3.0 Protocol",
      desc: "Unified Identity-First, Post-Quantum, Zero-Copy Binary Communication Architecture. Designed and led a 12-crate memory-safe Rust protocol workspace featuring X-Wing hybrid KEM (ML-KEM-768 + X25519), ChaCha20-Poly1305 AEAD, 64-packet anti-replay + BLAKE3 FLIP idempotency, capability tokens, wire-level AI Tainted provenance barriers, and a browser WebAssembly/TypeScript SDK published v3.0.0 GA on crates.io & npm with a Windows installer.",
      tags: [
        "Rust (12 Crates)",
        "Post-Quantum X-Wing",
        "WebAssembly SDK",
        "Zero-Copy",
        "TypeScript",
        "SLSA L3",
      ],
      repoLink: "https://github.com/hyperii-protocol/hyperii",
      liveLink: "https://hyperii.pages.dev/",
      liveLabel: "Open Docs Portal ↗",
    },
    {
      title: "AgentGate",
      desc: "Enterprise Policy-Gated AI Agent Tool & Identity Gateway enforcing a fail-closed execution boundary with 6-point OIDC/JWKS cryptographic JWT verification (Choreo IAM / ThunderID PKCE), Choreo Cloud API Gateway governance, deterministic risk-tiered RBAC + OAuth2 scopes, per-subject 429 sliding-window quotas, forensic audit isolation, and a real-time 1,750-dot 3D Orbital Policy Core HUD.",
      tags: [
        "Zero-Trust OIDC",
        "Choreo IAM",
        "RS256 JWKS",
        "OpenAPI 3.0.3",
        "React 19",
        "TypeScript",
      ],
      repoLink: "https://github.com/NimnaOfficial/agentgate",
      liveLink: "https://agentgatex.vercel.app",
      liveLabel: "Launch Live HUD ↗",
    },
    {
      title: "Sinhala ASR Enterprise Suite",
      desc: "100% offline, zero-cloud-dependency Automatic Speech Recognition & Translation production ecosystem (v1.0-gold). Trained across a 6-round progressive curriculum (Whisper + Fused LoRA, 0.1225 loss, 0.00% CER/WER) and quantized to a 90.5 MB INT8 ONNX engine (0.18x CPU RTF). Ships with native C++20/Lua plugins for DaVinci Resolve OpenFX, Adobe AE/Premiere, Final Cut Pro, OBS (<500ms), DAW VST3 (2.48 us), and C# .NET 10 Studio.",
      tags: [
        "INT8 ONNX",
        "Whisper LoRA",
        "C++20 Plugins",
        "OpenFX / VST3",
        "Python",
        "C# .NET 10",
      ],
      repoLink: "https://github.com/NimnaOfficial/Sinhala-asr-plugin",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "AquaIntel IoT v13.0",
      desc: "Edge-first Dual-Core FreeRTOS ESP32 automated water management & mobile SCADA platform (NIBM HNDSE Capstone). Core 1 executes an offline 8-state FSM reading 3.3V pulsed BC547 conductive probes (~98% less electrolysis) and a YF-S201 flow meter with bidirectional Dead-Head pump guards and 60s dry-run lockout; Core 0 bridges Firebase Cloud Firestore and Local LAN WebSockets to a pure-black OLED Kotlin 2.2 Jetpack Compose Material 3 app.",
      tags: [
        "ESP32 FreeRTOS",
        "Kotlin 2.2",
        "Jetpack Compose",
        "Firebase Firestore",
        "WebSockets",
        "Room DB",
      ],
      repoLink: "https://github.com/NimnaOfficial/Smart-WaterTank",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "PixMath Studio",
      desc: "Industrial-grade bidirectional cyber-physical workstation mediated by RabbitMQ AMQP job queues, Redis Pub/Sub telemetry, MinIO S3, and a FastAPI / Strawberry GraphQL gateway. Compiles algebraic formulas into secure GPU fragment shaders for 60–120 FPS WebGL2 rendering, and reverse-extracts symbolic equations from pixels via PyTorch SIREN/KAN neural fields and PySR distillation.",
      tags: [
        "React 19",
        "WebGL2",
        "PyTorch SIREN/KAN",
        "RabbitMQ",
        "Redis",
        "FastAPI / GraphQL",
      ],
      repoLink: "https://github.com/NimnaOfficial/PixMath",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "CSx-PEDIA Matrix",
      desc: "Next-generation cybersecurity intelligence portal and Quad-Protocol API Command Center (REST, GraphQL, gRPC-Web, SOAP 1.2) built with Next.js 14, Three.js / React Three Fiber, Express 5, Prisma 7, and Turso Cloud libSQL. Features DEFCON-1 platform lockdown, live IP threat filtering, database connection quarantine, Port 443 HTTPS cloud mail relays, and sub-20ms Discord mobile alerts.",
      tags: [
        "Next.js 14",
        "Three.js R3F",
        "GraphQL / gRPC / SOAP",
        "Turso libSQL",
        "Express 5",
        "DEFCON-1",
      ],
      repoLink: "https://github.com/NimnaOfficial/CSx-PEDIA",
      liveLink: "https://csx-pedia.vercel.app",
      liveLabel: "Launch Matrix ↗",
    },
    {
      title: "SmartMove Transit Platform",
      desc: "Enterprise distributed transit intelligence platform engineered for Sri Lanka's national bus network. Powered by Spring Cloud API Gateway routing, Netflix Eureka service discovery, and polyglot persistence uniting an ACID-compliant Oracle 21c XE relational core with MongoDB Atlas for real-time unstructured fleet telemetry.",
      tags: [
        "Spring Boot 3.x",
        "Spring Cloud",
        "Netflix Eureka",
        "Oracle 21c",
        "MongoDB Atlas",
        "TypeScript",
      ],
      repoLink: "https://github.com/NimnaOfficial/SmartMove",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "GhostPort OS",
      desc: "High-performance C++20 multi-threaded systems utility engineered for zero-copy port reaping, thread-level application stasis, and Docker container subsystem control. Bypasses standard task managers by hooking directly into native Windows Kernel APIs (Toolhelp32/PDH), Linux /proc, and macOS Mach APIs to resolve runaway processes instantly.",
      tags: [
        "C++20",
        "Windows Kernel",
        "Linux /proc",
        "Docker Hooks",
        "Zero-Copy",
        "Systems Telemetry",
      ],
      repoLink: "https://github.com/NimnaOfficial/GhostPort",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "TechFix Mobile Edge",
      desc: "Enterprise device repair lifecycle Android application powered by Cloudflare's serverless edge computing (Cloudflare Workers + Cloudflare D1 Edge SQLite). Implements Haversine geospatial auto-routing to match customers to optimal branches, stateless edge JWT RBAC, Room DB offline caching, and Cloudinary evidence storage.",
      tags: [
        "Android Java/Kotlin",
        "Cloudflare Workers",
        "Cloudflare D1",
        "Haversine Routing",
        "Room DB",
        "Cloudinary",
      ],
      repoLink: "https://github.com/NimnaOfficial/TECHFIX",
      liveLink: "https://streamable.com/x1kgdd",
      liveLabel: "Watch Demo ↗",
    },
    {
      title: "CropAssist Enterprise",
      desc: "Scalable open-source agricultural management platform architected on four decoupled Spring Boot microservices (User, Crop, Comms, Mail) behind a centralized API Gateway with isolated MySQL databases and a 3D-accelerated Next.js + Framer Motion client bridging farmers and agricultural managers.",
      tags: [
        "Spring Boot",
        "Microservices",
        "API Gateway",
        "Next.js",
        "MySQL",
        "Framer Motion",
      ],
      repoLink: "https://github.com/NimnaOfficial/CropAssist-webApp",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "AnyGPA Global SaaS",
      desc: "Edge-native academic SaaS Progressive Web App running on Wasmer Edge WebAssembly (WASI) containers. Empowers students worldwide to architect custom grading frameworks, backed by a Google Gemini 1.5 Flash AI Vision transcript extractor with 5-key automated failover rotation and GPU-accelerated GSAP physics.",
      tags: [
        "Wasmer WASI",
        "WebAssembly",
        "Gemini 1.5 Flash",
        "GSAP 3D",
        "PWA",
        "JavaScript",
      ],
      repoLink: "https://github.com/NimnaOfficial/AnyGPA",
      liveLink: "https://anygpa.wasmer.app/",
      liveLabel: "Launch WebApp ↗",
    },
    {
      title: "Data Storm: Beverage Potential",
      desc: "Enterprise Medallion Lakehouse machine learning pipeline predicting latent beverage demand across 20,000 Sri Lankan retail outlets for OCTAVE (John Keells Group). Treated historical sales as a left-censored constraint problem using Parquet columnar storage and dynamic geospatial intelligence.",
      tags: [
        "Python 3",
        "Medallion Lakehouse",
        "Parquet",
        "Geospatial ML",
        "Left-Censored Demand",
      ],
      repoLink: "https://github.com/NimnaOfficial/BaveragePotential",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "EDU. 0 Engine",
      desc: "Asynchronous cloud-native Telegram engine containerized with Docker. Extracts H5P interactive educational modules and dynamically compiles them entirely in RAM into 16:9 widescreen PPTX slides and typography-rich ReportLab PDF handouts with zero physical disk footprint.",
      tags: [
        "Python 3.11",
        "AsyncIO",
        "Docker",
        "Telegram Bot API",
        "In-RAM Compiler",
        "ReportLab",
      ],
      repoLink: "https://github.com/NimnaOfficial/EDU.-0-project",
      liveLink: "https://t.me/edu_0_bot",
      liveLabel: "Open Telegram Bot ↗",
    },
  ];

  const slider = document.querySelector(".proj-thumbnails");
  const thumbCards = document.querySelectorAll(".thumb-card");
  const bgLayers = document.querySelectorAll(".proj-bg-layer");
  const projTitle = document.getElementById("proj-title");
  const projDesc = document.getElementById("proj-desc");
  const projTags = document.getElementById("proj-tags");
  const projCounter = document.getElementById("proj-counter");
  const projProgressFill = document.getElementById("proj-progress-fill");
  const repoBtn = document.getElementById("proj-repo-btn");
  const liveBtn = document.getElementById("proj-live-btn");

  // Sliding FLIP Pill Engine for Filter Groups
  const slidingGroups = document.querySelectorAll("[data-sliding-group]");
  function syncSlidingPills() {
    slidingGroups.forEach((group) => {
      const pill = group.querySelector(".sliding-pill");
      const activeBtn = group.querySelector(".filter-chip.active");
      if (!pill || !activeBtn || window.innerWidth <= 900) {
        if (pill) pill.style.opacity = "0";
        return;
      }
      pill.style.width = `${activeBtn.offsetWidth}px`;
      pill.style.height = `${activeBtn.offsetHeight}px`;
      pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
      pill.style.opacity = "1";
    });
  }
  window.addEventListener("resize", syncSlidingPills);
  window.addEventListener("load", syncSlidingPills);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(syncSlidingPills));
  }
  requestAnimationFrame(syncSlidingPills);

  let swapTimer = null;
  let transitionToken = 0;
  let isDown = false;
  let hasDragged = false;
  let dragStartY = 0;
  let dragStartScrollTop = 0;

  // Center thumbnail ONLY inside .proj-thumbnails container (never jumps page scroll)
  function centerThumbInContainer(card) {
    if (!slider || !card) return;
    if (window.innerWidth <= 900) {
      const targetLeft =
        card.offsetLeft - slider.clientWidth / 2 + card.offsetWidth / 2;
      slider.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    } else {
      const targetTop =
        card.offsetTop - slider.clientHeight / 2 + card.offsetHeight / 2;
      slider.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  }

  // Drag-to-scroll engine for desktop thumbnail column (with drag-vs-click guard)
  if (slider) {
    slider.addEventListener("mousedown", (e) => {
      if (window.innerWidth <= 900) return;
      isDown = true;
      hasDragged = false;
      slider.classList.add("active-drag");
      dragStartY = e.pageY - slider.offsetTop;
      dragStartScrollTop = slider.scrollTop;
    });

    const stopDrag = () => {
      isDown = false;
      slider.classList.remove("active-drag");
    };

    slider.addEventListener("mouseleave", stopDrag);
    slider.addEventListener("mouseup", stopDrag);

    slider.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const y = e.pageY - slider.offsetTop;
      const delta = y - dragStartY;
      if (Math.abs(delta) > 6) {
        hasDragged = true;
        e.preventDefault();
        slider.scrollTop = dragStartScrollTop - delta * 1.6;
      }
    });
  }

  function selectProject(card, force = false) {
    if (!card || card.classList.contains("dimmed")) return;
    if (!force && card.classList.contains("active")) return;

    const index = parseInt(card.getAttribute("data-index"), 10);
    if (Number.isNaN(index) || !projectDatabase[index]) return;

    centerThumbInContainer(card);

    thumbCards.forEach((t) => t.classList.remove("active"));
    bgLayers.forEach((bg) => bg.classList.remove("active"));

    card.classList.add("active");
    if (bgLayers[index]) bgLayers[index].classList.add("active");

    if (projCounter) {
      const num = String(index + 1).padStart(2, "0");
      const total = String(projectDatabase.length).padStart(2, "0");
      projCounter.textContent = `${num} / ${total}`;
    }
    if (projProgressFill) {
      const pct = ((index + 1) / projectDatabase.length) * 100;
      projProgressFill.style.width = `${pct}%`;
    }

    const animatedElements = [
      projTags,
      projTitle,
      projDesc,
      document.querySelector(".proj-action-btns"),
    ].filter(Boolean);

    transitionToken++;
    const currentToken = transitionToken;
    clearTimeout(swapTimer);

    const swapContent = () => {
      if (currentToken !== transitionToken) return;
      const currentProject = projectDatabase[index];

      if (projTitle) projTitle.textContent = currentProject.title;
      if (projDesc) projDesc.textContent = currentProject.desc;

      if (projTags) {
        projTags.innerHTML = "";
        currentProject.tags.forEach((tagText) => {
          const span = document.createElement("span");
          span.classList.add("tag");
          span.textContent = tagText;
          projTags.appendChild(span);
        });
      }

      if (repoBtn) {
        if (currentProject.repoLink) {
          repoBtn.href = currentProject.repoLink;
          repoBtn.style.display = "inline-flex";
          repoBtn.classList.remove("hidden-btn");
        } else {
          repoBtn.style.display = "none";
        }
      }

      if (liveBtn) {
        if (currentProject.liveLink) {
          liveBtn.href = currentProject.liveLink;
          liveBtn.textContent = currentProject.liveLabel || "Visit Website ↗";
          liveBtn.style.display = "inline-flex";
          liveBtn.classList.remove("hidden-btn");
        } else {
          liveBtn.style.display = "none";
          liveBtn.classList.add("hidden-btn");
        }
      }

      animatedElements.forEach((el, i) => {
        if (typeof el.getAnimations === "function") {
          el.getAnimations().forEach((a) => a.cancel());
        }
        if (typeof el.animate === "function" && !prefersReducedMotion) {
          el.animate(
            [
              { opacity: 0, transform: "translateY(12px)", filter: "blur(4px)" },
              { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
            ],
            {
              duration: 320,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              delay: i * 40,
            },
          );
        }
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
      });
    };

    if (prefersReducedMotion) {
      swapContent();
      return;
    }

    animatedElements.forEach((el, i) => {
      if (typeof el.getAnimations === "function") {
        el.getAnimations().forEach((a) => a.cancel());
      }
      if (typeof el.animate === "function") {
        el.animate(
          [
            { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
            { opacity: 0, transform: "translateY(-10px)", filter: "blur(4px)" },
          ],
          {
            duration: 145,
            easing: "ease-out",
            fill: "forwards",
            delay: i * 20,
          },
        );
      } else {
        el.style.opacity = "0";
      }
    });

    swapTimer = setTimeout(swapContent, 195);
  }

  thumbCards.forEach((card) => {
    card.addEventListener("click", () => {
      if (hasDragged) {
        hasDragged = false;
        return;
      }
      selectProject(card);
    });
  });

  // Project discipline filters (STRICTLY isolated via .project-filter-chip)
  const projectFilterChips = document.querySelectorAll(".project-filter-chip");
  if (projectFilterChips.length > 0) {
    projectFilterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.getAttribute("data-filter");

        projectFilterChips.forEach((c) => {
          c.classList.toggle("active", c.getAttribute("data-filter") === filter);
        });

        let firstMatch = null;
        thumbCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          if (filter === "all" || category === filter) {
            card.classList.remove("dimmed");
            if (!firstMatch) firstMatch = card;
          } else {
            card.classList.add("dimmed");
          }
        });

        if (firstMatch) {
          selectProject(firstMatch, true);
        }

        syncSlidingPills();
        showToast(`FILTER.APPLIED // ${chip.textContent.trim()}`);
      });
    });
  }

  // Prev / Next carousel navigation controls
  const thumbPrevBtn = document.getElementById("thumb-prev-btn");
  const thumbNextBtn = document.getElementById("thumb-next-btn");

  const cycleProject = (direction) => {
    const visibleCards = Array.from(thumbCards).filter(
      (card) => !card.classList.contains("dimmed"),
    );
    if (visibleCards.length === 0) return;

    const currentActiveCard = document.querySelector(".thumb-card.active");
    const currentIndex = visibleCards.indexOf(currentActiveCard);
    const nextIndex =
      direction === "prev"
        ? currentIndex <= 0
          ? visibleCards.length - 1
          : currentIndex - 1
        : currentIndex >= visibleCards.length - 1
          ? 0
          : currentIndex + 1;

    if (visibleCards[nextIndex]) {
      selectProject(visibleCards[nextIndex]);
    }
  };

  if (thumbPrevBtn) {
    thumbPrevBtn.addEventListener("click", () => cycleProject("prev"));
  }
  if (thumbNextBtn) {
    thumbNextBtn.addEventListener("click", () => cycleProject("next"));
  }

  // =========================================================
  // // 13. ASYNC CONTACT FORM SUBMISSION (WEB3FORMS)
  // =========================================================
  const contactForm = document.getElementById("contact-form");
  const contactSubmitBtn = document.getElementById("contact-submit-btn");

  if (contactForm && contactSubmitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const originalText = contactSubmitBtn.textContent;
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "Transmitting...";

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        const data = await response.json();

        if (response.ok && data.success) {
          showToast("SYS.TRANSMISSION // MESSAGE DELIVERED");
          contactForm.reset();
        } else {
          showToast("SYS.WARN // TRANSMISSION FAILED — RETRY");
        }
      } catch {
        showToast("SYS.ERROR // NETWORK UNREACHABLE");
      } finally {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = originalText;
      }
    });
  }

  // =========================================================
  // // 14. HERO TYPEWRITER TEXT REVEAL
  // =========================================================
  const heroText = document.getElementById("hero-text");
  if (heroText && !prefersReducedMotion) {
    const rawHTML = heroText.innerHTML;
    heroText.innerHTML = "";

    const textContainer = document.createElement("span");
    const cursorSpan = document.createElement("span");

    cursorSpan.classList.add("type-cursor");
    cursorSpan.textContent = "_";

    heroText.appendChild(textContainer);
    heroText.appendChild(cursorSpan);

    const parts = rawHTML.split(/(<[^>]*>)/g);
    const allChars = [];

    parts.forEach((part) => {
      if (part.startsWith("<")) {
        allChars.push({ type: "tag", content: part });
      } else {
        part.split("").forEach((char) => {
          allChars.push({ type: "char", content: char });
        });
      }
    });

    let currentIndex = 0;

    function typeNext() {
      if (currentIndex < allChars.length) {
        const current = allChars[currentIndex];
        currentIndex++;

        if (current.type === "tag") {
          const temp = document.createElement("div");
          temp.innerHTML = current.content;
          while (temp.firstChild) {
            textContainer.appendChild(temp.firstChild);
          }
          setTimeout(typeNext, 0);
        } else if (current.content === " ") {
          textContainer.appendChild(document.createTextNode(" "));
          setTimeout(typeNext, 0);
        } else {
          const charSpan = document.createElement("span");
          charSpan.classList.add("char-span");
          charSpan.textContent = current.content;
          textContainer.appendChild(charSpan);

          setTimeout(() => charSpan.classList.add("revealed"), 10);
          setTimeout(typeNext, 120);
        }
      } else {
        cursorSpan.classList.add("blinking");
      }
    }

    setTimeout(typeNext, 350);
  }

  // =========================================================
  // // 15. INTERACTIVE NEURAL-PACKET CONSTELLATION CANVAS
  // =========================================================
  const canvas = document.getElementById("antigravity-canvas");
  if (
    canvas &&
    typeof canvas.getContext === "function" &&
    !prefersReducedMotion
  ) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let dpr = 1;
      let particles = [];
      const ripples = [];
      const mouse = { x: -1000, y: -1000, radius: 155 };

      window.addEventListener(
        "mousemove",
        (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
        },
        { passive: true },
      );

      window.addEventListener("mouseout", () => {
        mouse.x = -1000;
        mouse.y = -1000;
      });

      window.addEventListener(
        "click",
        (e) => {
          if (ripples.length < 4) {
            ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.42 });
          }
        },
        { passive: true },
      );

      window.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches && e.touches.length > 0) {
            mouse.x = e.touches[0].clientX;
            mouse.y = e.touches[0].clientY;
          }
        },
        { passive: true },
      );

      window.addEventListener(
        "touchmove",
        (e) => {
          if (e.touches && e.touches.length > 0) {
            mouse.x = e.touches[0].clientX;
            mouse.y = e.touches[0].clientY;
          }
        },
        { passive: true },
      );

      window.addEventListener("touchend", () => {
        mouse.x = -1000;
        mouse.y = -1000;
      });

      class VortexParticle {
        constructor() {
          this.reset();
        }

        reset() {
          this.angle = Math.random() * Math.PI * 2;
          this.radius = Math.random() * 100;
          this.speed = Math.random() * 0.32 + 0.04;
          this.size = Math.random() * 1.8 + 0.55;
          this.spin = (Math.random() - 0.5) * 0.0004;
          this.x = 0;
          this.y = 0;
        }

        update() {
          this.radius += this.speed;
          this.angle += this.spin;
          this.speed = Math.min(this.speed * 1.0016, 2.0);

          const centerX = width / 2;
          const centerY = height / 2;

          let targetX = centerX + Math.cos(this.angle) * this.radius;
          let targetY = centerY + Math.sin(this.angle) * this.radius;

          const dx = mouse.x - targetX;
          const dy = mouse.y - targetY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 0.001 && distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            targetX -= (dx / distance) * force * 13;
            targetY -= (dy / distance) * force * 13;
          }

          this.x = targetX;
          this.y = targetY;

          if (this.x < -10 || this.x > width + 10 || this.y < -10 || this.y > height + 10) {
            this.reset();
          }
        }

        draw(isLight) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          const opacity = Math.min(isLight ? 0.5 : 0.88, this.radius / 320);
          ctx.fillStyle = isLight
            ? `rgba(126, 34, 206, ${opacity})`
            : `rgba(168, 85, 247, ${opacity})`;
          ctx.fill();
        }
      }

      function initCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        particles = [];

        const count = width < 900 ? 85 : 260;
        for (let i = 0; i < count; i++) {
          const p = new VortexParticle();
          p.radius = Math.random() * (Math.max(width, height) / 2);
          particles.push(p);
        }
      }

      function animateCanvas() {
        if (!document.hidden) {
          ctx.clearRect(0, 0, width, height);
          const isLight = htmlEl.getAttribute("data-theme") === "light";
          const nearCursor = [];

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.update();
            p.draw(isLight);

            if (mouse.x > 0 && nearCursor.length < 22) {
              const mdx = p.x - mouse.x;
              const mdy = p.y - mouse.y;
              if (mdx * mdx + mdy * mdy < 19600) {
                nearCursor.push(p);
              }
            }
          }

          // Delicate constellation synapse links strictly around pointer
          if (nearCursor.length > 1) {
            ctx.lineWidth = 0.75;
            for (let i = 0; i < nearCursor.length; i++) {
              for (let j = i + 1; j < nearCursor.length; j++) {
                const dx = nearCursor[i].x - nearCursor[j].x;
                const dy = nearCursor[i].y - nearCursor[j].y;
                const d2 = dx * dx + dy * dy;
                if (d2 < 12100) {
                  const alpha = (1 - Math.sqrt(d2) / 110) * (isLight ? 0.2 : 0.32);
                  ctx.strokeStyle = isLight
                    ? `rgba(126, 34, 206, ${alpha})`
                    : `rgba(168, 85, 247, ${alpha})`;
                  ctx.beginPath();
                  ctx.moveTo(nearCursor[i].x, nearCursor[i].y);
                  ctx.lineTo(nearCursor[j].x, nearCursor[j].y);
                  ctx.stroke();
                }
              }
            }
          }

          // Click signal packet ripples
          for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += 3.2;
            rp.alpha *= 0.94;
            if (rp.alpha < 0.015) {
              ripples.splice(i, 1);
              continue;
            }
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.strokeStyle = isLight
              ? `rgba(126, 34, 206, ${rp.alpha})`
              : `rgba(168, 85, 247, ${rp.alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        requestAnimationFrame(animateCanvas);
      }

      initCanvas();
      requestAnimationFrame(animateCanvas);

      let resizeTimer = null;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (
            Math.abs(window.innerWidth - width) > 20 ||
            Math.abs(window.innerHeight - height) > 160
          ) {
            initCanvas();
          }
        }, 150);
      });
    }
  }

  // =========================================================
  // // 16. SPECULAR CURSOR GLASS SPOTLIGHT (FINE POINTER)
  // =========================================================
  if (isFinePointer() && !prefersReducedMotion) {
    const spotSelector =
      ".timeline-card, .archive-card, .paper-card, .about-stat, .arsenal-matrix";
    document.addEventListener(
      "mousemove",
      (e) => {
        const card = e.target && e.target.closest ? e.target.closest(spotSelector) : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      },
      { passive: true },
    );
  }

  // =========================================================
  // // 17. INTERACTIVE CS COMMAND PALETTE (CTRL+K / CMD+K)
  // =========================================================
  const cmdOverlay = document.getElementById("cmd-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  const cmdTrigger = document.getElementById("cmd-palette-trigger");
  const heroCmdBtn = document.getElementById("hero-cmd-btn");

  if (cmdOverlay && cmdInput && cmdResults) {
    const commandCatalog = [
      { group: "Navigation", badge: "SEC", title: "About & Telemetry", meta: "#about", run: () => smoothScrollToTarget("#about") },
      { group: "Navigation", badge: "SEC", title: "Engineering Journey (11 Milestones)", meta: "#journey", run: () => smoothScrollToTarget("#journey") },
      { group: "Navigation", badge: "SEC", title: "Core Focus & Tech Arsenal", meta: "#skills", run: () => smoothScrollToTarget("#skills") },
      { group: "Navigation", badge: "SEC", title: "Flagship Systems Matrix (13)", meta: "#projects", run: () => smoothScrollToTarget("#projects") },
      { group: "Navigation", badge: "SEC", title: "CSx-PEDIA Scientific Research Bridge", meta: "#research", run: () => smoothScrollToTarget("#research") },
      { group: "Navigation", badge: "SEC", title: "Contact & Direct Transmission", meta: "#contact", run: () => smoothScrollToTarget("#contact") },
      { group: "Actions", badge: "CV", title: "Open Curriculum Vitae Modal", meta: "Resume", run: openResume },
      {
        group: "Actions",
        badge: "PDF",
        title: "Download Official CV PDF (Dec 2026)",
        meta: "ResumeFNL.pdf",
        run: () => {
          const a = document.createElement("a");
          a.href = "K_G_L_Sandanimne_ResumeFNL.pdf";
          a.download = "K_G_L_Sandanimne_ResumeFNL.pdf";
          a.click();
          showToast("SYS.DOWNLOAD // CV PDF INITIATED");
        },
      },
      {
        group: "Actions",
        badge: "UI",
        title: "Toggle Dark / Light Appearance",
        meta: "Theme",
        run: () => {
          const isLight = htmlEl.getAttribute("data-theme") === "light";
          applyTheme(!isLight, true);
          showToast(`THEME.SET // ${isLight ? "DARK MODE" : "LIGHT MODE"}`);
        },
      },
      { group: "Actions", badge: "COPY", title: "Copy Primary Email Address", meta: primaryEmail, run: copyEmailAction },
      ...projectDatabase.map((proj, idx) => ({
        group: "Flagship Projects",
        badge: String(idx + 1).padStart(2, "0"),
        title: proj.title,
        meta: proj.tags.slice(0, 2).join(" • "),
        run: () => {
          smoothScrollToTarget("#projects");
          const allChip = document.querySelector('.project-filter-top .project-filter-chip[data-filter="all"]');
          if (allChip && !allChip.classList.contains("active")) allChip.click();
          const targetCard = document.querySelector(`.thumb-card[data-index="${idx}"]`);
          if (targetCard) selectProject(targetCard, true);
        },
      })),
      { group: "External Platforms", badge: "LIVE", title: "HyperII v3.0 Documentation Portal", meta: "hyperii.pages.dev", run: () => window.open("https://hyperii.pages.dev/", "_blank", "noopener,noreferrer") },
      { group: "External Platforms", badge: "LIVE", title: "AgentGate Zero-Trust Tactical HUD", meta: "agentgatex.vercel.app", run: () => window.open("https://agentgatex.vercel.app", "_blank", "noopener,noreferrer") },
      { group: "External Platforms", badge: "LIVE", title: "CSx-PEDIA Cyber Warfare Research Lab", meta: "csx-pedia.vercel.app", run: () => window.open("https://csx-pedia.vercel.app", "_blank", "noopener,noreferrer") },
      { group: "External Platforms", badge: "GIT", title: "GitHub Profile (@NimnaOfficial)", meta: "github.com", run: () => window.open("https://github.com/NimnaOfficial", "_blank", "noopener,noreferrer") },
      { group: "External Platforms", badge: "GIT", title: "GitLab Profile (@nimna9c)", meta: "gitlab.com", run: () => window.open("https://gitlab.com/nimna9c", "_blank", "noopener,noreferrer") },
    ];

    let filteredCommands = [...commandCatalog];
    let selectedCmdIdx = 0;
    let lastFocusedEl = null;

    function renderCommands(query = "") {
      const q = query.trim().toLowerCase();
      filteredCommands = q
        ? commandCatalog.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              c.meta.toLowerCase().includes(q) ||
              c.group.toLowerCase().includes(q) ||
              c.badge.toLowerCase().includes(q),
          )
        : [...commandCatalog];

      selectedCmdIdx = 0;
      cmdResults.innerHTML = "";

      if (filteredCommands.length === 0) {
        cmdResults.innerHTML =
          '<div class="cmd-empty">NO MATCHING SYSTEM COMMANDS FOUND</div>';
        return;
      }

      let currentGroup = "";
      filteredCommands.forEach((cmd, idx) => {
        if (cmd.group !== currentGroup) {
          currentGroup = cmd.group;
          const label = document.createElement("div");
          label.className = "cmd-group-label";
          label.textContent = currentGroup;
          cmdResults.appendChild(label);
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cmd-item${idx === 0 ? " selected" : ""}`;
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.dataset.cmdIdx = String(idx);
        btn.innerHTML = `<span class="cmd-item-left"><span class="cmd-item-badge">${cmd.badge}</span><span class="cmd-item-title">${cmd.title}</span></span><span class="cmd-item-meta">${cmd.meta}</span>`;

        btn.addEventListener("mouseenter", () => setSelectedCmd(idx));
        btn.addEventListener("click", () => executeCmd(idx));
        cmdResults.appendChild(btn);
      });
    }

    function setSelectedCmd(idx) {
      const items = cmdResults.querySelectorAll(".cmd-item");
      if (items.length === 0) return;
      selectedCmdIdx = (idx + items.length) % items.length;
      items.forEach((el, i) => {
        const active = i === selectedCmdIdx;
        el.classList.toggle("selected", active);
        el.setAttribute("aria-selected", String(active));
        if (active) el.scrollIntoView({ block: "nearest" });
      });
    }

    function executeCmd(idx) {
      const target = filteredCommands[idx];
      closeCmdPalette();
      if (target && typeof target.run === "function") {
        target.run();
      }
    }

    function openCmdPalette() {
      lastFocusedEl = document.activeElement;
      if (resumeModal && resumeModal.classList.contains("active")) closeResume();
      cmdOverlay.classList.add("active");
      cmdOverlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (lenis) lenis.stop();
      cmdInput.value = "";
      renderCommands("");
      requestAnimationFrame(() => cmdInput.focus());
    }

    function closeCmdPalette() {
      if (!cmdOverlay.classList.contains("active")) return;
      cmdOverlay.classList.remove("active");
      cmdOverlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lenis) lenis.start();
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    if (cmdTrigger) cmdTrigger.addEventListener("click", openCmdPalette);
    if (heroCmdBtn) heroCmdBtn.addEventListener("click", openCmdPalette);
    cmdOverlay.addEventListener("click", (e) => {
      if (e.target === cmdOverlay) closeCmdPalette();
    });
    cmdInput.addEventListener("input", () => renderCommands(cmdInput.value));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdOverlay.classList.contains("active")) closeCmdPalette();
        else openCmdPalette();
        return;
      }
      if (!cmdOverlay.classList.contains("active")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeCmdPalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedCmd(selectedCmdIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedCmd(selectedCmdIdx - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCmd(selectedCmdIdx);
      }
    });
  }

  // Sync timeline sliding pill when clicking timeline filter chips
  timelineFilterChips.forEach((chip) => {
    chip.addEventListener("click", () => requestAnimationFrame(syncSlidingPills));
  });
});
