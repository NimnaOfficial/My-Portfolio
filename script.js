/* ==========================================================================
   K.G.L. SANDANIMNE — VOLUMETRIC BORDERLESS SPATIAL PORTFOLIO ENGINE
   Automated Kinetic Components · Volumetric Canvas · Zero Dependencies
   100% Static Vanilla ES6+ (GitHub Pages Native)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer =
    !window.matchMedia ||
    window.matchMedia("(any-pointer: fine)").matches ||
    !window.matchMedia("(pointer: coarse)").matches;

  // =========================================================
  // 1. ZERO-SMEAR THEME ENGINE (DARK OBSIDIAN / ALABASTER PEARL)
  // =========================================================
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeColorMeta = document.getElementById("theme-color-meta");
  const rootEl = document.documentElement;

  function applyTheme(theme, animateSuppression = false) {
    if (animateSuppression) {
      rootEl.classList.add("theme-switching");
    }
    if (theme === "light") {
      rootEl.setAttribute("data-theme", "light");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#f7f6f2");
    } else {
      rootEl.removeAttribute("data-theme");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#05050a");
    }
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (_) {
      // Storage unavailable
    }
    if (animateSuppression) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          rootEl.classList.remove("theme-switching");
        });
      });
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch (_) {
    savedTheme = null;
  }
  applyTheme(savedTheme === "light" ? "light" : "dark", false);

  function toggleTheme() {
    const next = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next, true);
    showToast(
      next === "light"
        ? "GRADING // ALABASTER PEARL LIGHT"
        : "GRADING // OBSIDIAN AURORA DARK"
    );
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
  }

  // =========================================================
  // 2. FLOATING TOAST SYSTEM
  // =========================================================
  const hudToast = document.getElementById("hud-toast");
  const toastText = document.getElementById("toast-text");
  let toastTimer = null;

  function showToast(message) {
    if (!hudToast || !toastText) return;
    toastText.textContent = message;
    hudToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hudToast.classList.remove("show");
    }, 2600);
  }

  // =========================================================
  // 3. HERO KINETIC DISPLAY CARET + AUTOMATED ROLE REEL
  // =========================================================
  const heroText = document.getElementById("hero-text");
  if (heroText && !heroText.querySelector(".cursor-caret")) {
    const caret = document.createElement("span");
    caret.className = "cursor-caret";
    caret.setAttribute("aria-hidden", "true");
    caret.textContent = "_";
    heroText.appendChild(caret);
  }

  const roleReel = document.getElementById("role-reel");
  if (roleReel) {
    const slides = Array.from(roleReel.querySelectorAll(".role-slide"));
    let roleIdx = 0;
    let rolePaused = false;

    if (slides.length > 1 && !prefersReducedMotion) {
      roleReel.addEventListener("mouseenter", () => {
        rolePaused = true;
      });
      roleReel.addEventListener("mouseleave", () => {
        rolePaused = false;
      });

      setInterval(() => {
        if (rolePaused || document.hidden) return;
        const current = slides[roleIdx];
        const nextIdx = (roleIdx + 1) % slides.length;
        const next = slides[nextIdx];

        current.classList.remove("active");
        current.classList.add("exit");

        next.classList.remove("exit");
        // Force reflow so entry starts from bottom
        void next.offsetWidth;
        next.classList.add("active");

        setTimeout(() => {
          current.classList.remove("exit");
        }, 620);

        roleIdx = nextIdx;
      }, 2900);
    }
  }

  // =========================================================
  // 4. SCROLL-JUMP-SAFE REVEAL OBSERVER
  // =========================================================
  const revealEls = Array.from(document.querySelectorAll(".reveal-up"));

  function revealAboveOrInView() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll(".reveal-up:not(.revealed)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 64) {
        el.classList.add("revealed");
      }
    });
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 64px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
    revealAboveOrInView();
    window.addEventListener("scroll", revealAboveOrInView, { passive: true });
    window.addEventListener("resize", revealAboveOrInView, { passive: true });
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  // =========================================================
  // 5. AUTOMATED COUNT-UP TELEMETRY NUMERALS (#open-metrics)
  // =========================================================
  const metricsRow = document.getElementById("open-metrics");
  if (metricsRow) {
    const countTargets = Array.from(
      metricsRow.querySelectorAll(".metric-num[data-count-to]")
    );
    let metricsAnimated = false;

    function runCountUp() {
      if (metricsAnimated) return;
      metricsAnimated = true;

      if (prefersReducedMotion) return;

      const duration = 1250;
      const startTime = performance.now();

      function formatValue(val, decimals, suffix) {
        if (decimals > 0) {
          return (
            val.toLocaleString("en-US", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            }) + suffix
          );
        }
        return Math.round(val).toLocaleString("en-US") + suffix;
      }

      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        // Cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);

        countTargets.forEach((el) => {
          const target = parseFloat(el.getAttribute("data-count-to") || "0");
          const suffix = el.getAttribute("data-suffix") || "";
          const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
          el.textContent = formatValue(target * eased, decimals, suffix);
        });

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          countTargets.forEach((el) => {
            const target = parseFloat(el.getAttribute("data-count-to") || "0");
            const suffix = el.getAttribute("data-suffix") || "";
            const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
            el.textContent = formatValue(target, decimals, suffix);
          });
        }
      }

      requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const mObs = new IntersectionObserver(
        (entries, obs) => {
          if (entries.some((e) => e.isIntersecting)) {
            runCountUp();
            obs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      mObs.observe(metricsRow);
    }
  }

  // =========================================================
  // 6. PURE NATIVE ZERO-LAG SCROLL & SMOOTH ANCHOR JUMPS
  // =========================================================
  // Native browser wheel/touchpad momentum is untouched (zero scroll-jacking lag).
  const lenis = null;

  function smoothScrollToTarget(selector) {
    const behavior = prefersReducedMotion ? "auto" : "smooth";
    if (!selector || selector === "#") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const targetEl = document.querySelector(selector);
    if (!targetEl) return;
    const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 74;
    window.scrollTo({ top, behavior });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      if (document.querySelector(href)) {
        e.preventDefault();
        smoothScrollToTarget(href);
      }
    });
  });

  // =========================================================
  // 7. NAVBAR SCROLLSPY, SLIDING BARS & TIMELINE PLASMA BEAM
  // =========================================================
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const navbar = document.getElementById("navbar");
  const navActivePill = document.getElementById("nav-active-pill");
  const navAnchors = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );
  const observedSections = document.querySelectorAll("section[id]");
  const timelineContainer = document.getElementById("timeline-container");
  const timelineLineProgress = document.getElementById("timeline-line-progress");
  const timelineDots = Array.from(document.querySelectorAll(".timeline-dot"));

  let isBubbleDragging = false;
  let bubbleJustDragged = false;

  function moveNavActivePill(activeLink) {
    if (!navActivePill || isBubbleDragging) return;
    if (window.innerWidth <= 900) {
      navActivePill.style.opacity = "0";
      return;
    }
    const target = activeLink || navAnchors[0];
    if (!target) return;
    navActivePill.style.width = `${target.offsetWidth}px`;
    navActivePill.style.setProperty("--bubble-x", `${target.offsetLeft}px`);
    navActivePill.style.setProperty("--bubble-sx", "1");
    navActivePill.style.setProperty("--bubble-sy", "1");
    navActivePill.style.opacity = "1";
  }

  // Draggable & Flexible Apple Liquid Glass Droplet Bubble + 3D Caustic Tilt
  const navLinksLens = document.getElementById("nav-links");
  if (navLinksLens && navActivePill) {
    let pointerDown = false;
    let startClientX = 0;
    let lastClientX = 0;
    let currentDragTarget = null;

    function findNearestNavLink(localCenterX) {
      let best = navAnchors[0];
      let bestDist = Infinity;
      navAnchors.forEach((a) => {
        const cx = a.offsetLeft + a.offsetWidth / 2;
        const d = Math.abs(cx - localCenterX);
        if (d < bestDist) {
          bestDist = d;
          best = a;
        }
      });
      return best;
    }

    navLinksLens.addEventListener("pointerdown", (e) => {
      if (window.innerWidth <= 900 || e.button !== 0) return;
      pointerDown = true;
      isBubbleDragging = false;
      startClientX = e.clientX;
      lastClientX = e.clientX;
      currentDragTarget = findNearestNavLink(
        e.clientX - navLinksLens.getBoundingClientRect().left
      );
      try {
        navLinksLens.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore capture failure on unsupported pointer types
      }
    });

    navLinksLens.addEventListener("pointermove", (e) => {
      if (window.innerWidth <= 900) return;
      const rect = navLinksLens.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const relY = (e.clientY - rect.top) / Math.max(rect.height, 1);

      if (!prefersReducedMotion) {
        const rotY = (relX - 0.5) * 6.5;
        const rotX = (0.5 - relY) * 7.5;
        navLinksLens.style.setProperty("--nav-x", `${(relX * 100).toFixed(1)}%`);
        navLinksLens.style.setProperty("--nav-y", `${(relY * 100).toFixed(1)}%`);
        navLinksLens.style.setProperty("--nav-rx", `${rotX.toFixed(2)}deg`);
        navLinksLens.style.setProperty("--nav-ry", `${rotY.toFixed(2)}deg`);
      }

      if (!pointerDown) return;

      const deltaFromStart = Math.abs(e.clientX - startClientX);
      if (!isBubbleDragging && deltaFromStart > 5) {
        isBubbleDragging = true;
        navActivePill.classList.add("is-dragging");
        navLinksLens.classList.add("is-dragging");
      }

      if (isBubbleDragging) {
        const localX = e.clientX - rect.left;
        const velX = e.clientX - lastClientX;
        lastClientX = e.clientX;

        const nearest = findNearestNavLink(localX);
        currentDragTarget = nearest;
        navAnchors.forEach((a) => a.classList.toggle("drag-hover", a === nearest));

        const bubbleW = nearest ? nearest.offsetWidth : 74;
        const minX = 5;
        const maxX = Math.max(minX, rect.width - bubbleW - 5);
        const clampedX = Math.min(maxX, Math.max(minX, localX - bubbleW / 2));

        // Flexible liquid surface-tension stretch & squish proportional to drag speed
        const sx = prefersReducedMotion
          ? 1
          : 1 + Math.min(0.28, Math.abs(velX) * 0.016);
        const sy = prefersReducedMotion
          ? 1
          : 1 - Math.min(0.14, Math.abs(velX) * 0.008);

        navActivePill.style.opacity = "1";
        navActivePill.style.width = `${bubbleW}px`;
        navActivePill.style.setProperty("--bubble-x", `${clampedX.toFixed(1)}px`);
        navActivePill.style.setProperty("--bubble-sx", sx.toFixed(3));
        navActivePill.style.setProperty("--bubble-sy", sy.toFixed(3));
      }
    });

    function endBubbleDrag(e) {
      if (!pointerDown) return;
      pointerDown = false;
      try {
        if (navLinksLens.hasPointerCapture(e.pointerId)) {
          navLinksLens.releasePointerCapture(e.pointerId);
        }
      } catch (_) {
        // Ignore
      }

      if (isBubbleDragging) {
        isBubbleDragging = false;
        bubbleJustDragged = true;
        setTimeout(() => {
          bubbleJustDragged = false;
        }, 120);

        navActivePill.classList.remove("is-dragging");
        navLinksLens.classList.remove("is-dragging");
        navAnchors.forEach((a) => a.classList.remove("drag-hover"));

        if (currentDragTarget) {
          navAnchors.forEach((a) =>
            a.classList.toggle("active-link", a === currentDragTarget)
          );
          moveNavActivePill(currentDragTarget);
          const href = currentDragTarget.getAttribute("href");
          if (href) smoothScrollToTarget(href);
        }
      }
    }

    navLinksLens.addEventListener("pointerup", endBubbleDrag);
    navLinksLens.addEventListener("pointercancel", endBubbleDrag);

    navLinksLens.addEventListener("click", (e) => {
      if (bubbleJustDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    });

    navLinksLens.addEventListener("pointerleave", () => {
      if (!isBubbleDragging) {
        navLinksLens.style.setProperty("--nav-x", "50%");
        navLinksLens.style.setProperty("--nav-y", "50%");
        navLinksLens.style.setProperty("--nav-rx", "0deg");
        navLinksLens.style.setProperty("--nav-ry", "0deg");
      }
    });
  }

  // Sliding underline bar helper for [data-sliding-group]
  function positionSlidingBar(groupEl) {
    if (!groupEl) return;
    const bar = groupEl.querySelector(".sliding-bar");
    const activeBtn = groupEl.querySelector(".tab-btn.active");
    if (!bar || !activeBtn) return;
    bar.style.width = `${activeBtn.offsetWidth}px`;
    bar.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
    bar.style.opacity = "1";
  }

  const slidingGroups = Array.from(
    document.querySelectorAll("[data-sliding-group]")
  );

  function refreshAllSlidingBars() {
    slidingGroups.forEach(positionSlidingBar);
    const activeNav = document.querySelector(".nav-links a.active-link");
    moveNavActivePill(activeNav);
  }

  function updateTimelineBeam() {
    if (!timelineContainer || !timelineLineProgress) return;
    const rect = timelineContainer.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.58;
    const pct = Math.min(
      100,
      Math.max(0, ((triggerY - rect.top) / Math.max(rect.height, 1)) * 100)
    );
    timelineLineProgress.style.height = `${pct}%`;

    const beamY = rect.top + (rect.height * pct) / 100;
    timelineDots.forEach((dot) => {
      const dotY = dot.getBoundingClientRect().top + 6;
      dot.classList.toggle("lit", dotY <= beamY + 14);
    });
  }

  function updateScrollState() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 42);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("show", scrollY > 420);
    }
    updateTimelineBeam();
  }

  let scrollRafPending = false;
  function onNativeScroll() {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      updateScrollState();
      revealAboveOrInView();
      scrollRafPending = false;
    });
  }

  window.addEventListener("scroll", onNativeScroll, { passive: true });
  window.addEventListener("resize", () => {
    refreshAllSlidingBars();
    updateTimelineBeam();
  });
  refreshAllSlidingBars();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshAllSlidingBars);
  }
  setTimeout(refreshAllSlidingBars, 120);
  updateScrollState();

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            let matched = null;
            navAnchors.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("active-link", isMatch);
              if (isMatch) matched = link;
            });
            moveNavActivePill(matched);
          }
        });
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: 0 }
    );
    observedSections.forEach((sec) => spyObs.observe(sec));
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => smoothScrollToTarget("#"));
  }

  // =========================================================
  // 8. MOBILE DRAWER
  // =========================================================
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenuOpen(isOpen) {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.classList.toggle("open", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (lenis) {
      if (isOpen) lenis.stop();
      else lenis.start();
    }
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      setMobileMenuOpen(!mobileMenu.classList.contains("open"));
    });
    mobileMenu.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });
  }

  // =========================================================
  // 9. JOURNEY DISCIPLINE FILTERING
  // =========================================================
  const timelineFilterGroup = document.getElementById("timeline-filters");
  const timelineFilterChips = document.querySelectorAll(".timeline-filter-chip");
  const timelineItems = document.querySelectorAll(".timeline-item");

  timelineFilterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.getAttribute("data-tfilter");
      timelineFilterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      positionSlidingBar(timelineFilterGroup);

      timelineItems.forEach((item) => {
        const cat = item.getAttribute("data-tcategory");
        const visible = filter === "all" || cat === filter;
        item.classList.toggle("filtered-out", !visible);
        if (visible) item.classList.add("revealed");
      });

      requestAnimationFrame(updateTimelineBeam);
      showToast(`CHRONOLOGY // ${chip.textContent.trim().toUpperCase()}`);
    });
  });

  // =========================================================
  // 10. AUTOMATED SEQUENTIAL CORE FOCUS ACCORDION (SLOW BREATHE)
  // =========================================================
  const skillsSection = document.getElementById("skills");
  const accordionWrap = document.querySelector("#skills .accordion");
  const accordionItems = Array.from(document.querySelectorAll(".accordion-item"));
  const skillsCycleToggle = document.getElementById("skills-cycle-toggle");
  const skillsCycleLabel = document.getElementById("skills-cycle-label");

  let activeAccordionIdx = 0;
  let skillsAutoEnabled = !prefersReducedMotion;
  let skillsInView = false;
  let skillsHovered = false;
  let skillsAutoTimer = null;
  const SKILLS_STEP_MS = 4800;

  function setAccordionState(targetIdx, shouldSweep = false) {
    accordionItems.forEach((other, idx) => {
      const isOpen = idx === targetIdx;
      other.classList.toggle("active", isOpen);
      other.classList.remove("auto-sweeping");
      const oh = other.querySelector(".accordion-header");
      if (oh) oh.setAttribute("aria-expanded", String(isOpen));
      if (isOpen && shouldSweep && !prefersReducedMotion) {
        void other.offsetWidth;
        other.classList.add("auto-sweeping");
      }
    });
    if (targetIdx >= 0) activeAccordionIdx = targetIdx;
  }

  function scheduleSkillsAutoCycle() {
    clearTimeout(skillsAutoTimer);
    accordionItems.forEach((it) => it.classList.remove("auto-sweeping"));

    if (
      !skillsAutoEnabled ||
      !skillsInView ||
      skillsHovered ||
      prefersReducedMotion ||
      accordionItems.length < 2
    ) {
      return;
    }

    const activeItem = accordionItems[activeAccordionIdx];
    if (activeItem && activeItem.classList.contains("active")) {
      void activeItem.offsetWidth;
      activeItem.classList.add("auto-sweeping");
    }

    skillsAutoTimer = setTimeout(() => {
      if (!document.hidden && skillsAutoEnabled && skillsInView && !skillsHovered) {
        const nextIdx = (activeAccordionIdx + 1) % accordionItems.length;
        setAccordionState(nextIdx, true);
      }
      scheduleSkillsAutoCycle();
    }, SKILLS_STEP_MS);
  }

  accordionItems.forEach((item, idx) => {
    const header = item.querySelector(".accordion-header");
    if (!header) return;

    function toggleAccordion() {
      const willOpen = !item.classList.contains("active");
      setAccordionState(willOpen ? idx : -1, false);
      scheduleSkillsAutoCycle();
    }

    header.addEventListener("click", toggleAccordion);
    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleAccordion();
      }
    });
  });

  if (skillsCycleToggle) {
    skillsCycleToggle.addEventListener("click", () => {
      skillsAutoEnabled = !skillsAutoEnabled;
      skillsCycleToggle.classList.toggle("paused", !skillsAutoEnabled);
      skillsCycleToggle.setAttribute("aria-pressed", String(skillsAutoEnabled));
      if (skillsCycleLabel) {
        skillsCycleLabel.textContent = skillsAutoEnabled
          ? "AUTO-EXPAND: ON"
          : "AUTO-EXPAND: MANUAL";
      }
      if (skillsAutoEnabled) {
        const anyOpen = accordionItems.some((it) => it.classList.contains("active"));
        if (!anyOpen) setAccordionState(activeAccordionIdx, true);
      }
      scheduleSkillsAutoCycle();
      showToast(
        skillsAutoEnabled
          ? "CORE FOCUS // SEQUENTIAL AUTO-EXPAND ON"
          : "CORE FOCUS // MANUAL EXPANSION"
      );
    });
  }

  if (accordionWrap) {
    accordionWrap.addEventListener("mouseenter", () => {
      skillsHovered = true;
      scheduleSkillsAutoCycle();
    });
    accordionWrap.addEventListener("mouseleave", () => {
      skillsHovered = false;
      scheduleSkillsAutoCycle();
    });
  }

  if (skillsSection && "IntersectionObserver" in window) {
    const skillsObs = new IntersectionObserver(
      (entries) => {
        skillsInView = entries.some((e) => e.isIntersecting);
        scheduleSkillsAutoCycle();
      },
      { threshold: 0.2 }
    );
    skillsObs.observe(skillsSection);
  }

  // =========================================================
  // 11. 13-SYSTEM AUTOMATED FULL-BLEED CINEMA SHOWCASE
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

  const projectsSection = document.getElementById("projects");
  const projInfoWrapper = document.querySelector(".proj-info-wrapper");
  const slider = document.getElementById("proj-thumbnails");
  const thumbCards = Array.from(document.querySelectorAll(".thumb-card"));
  const bgLayers = Array.from(document.querySelectorAll(".proj-bg-layer"));
  const projTitle = document.getElementById("proj-title");
  const projDesc = document.getElementById("proj-desc");
  const projTags = document.getElementById("proj-tags");
  const projRepoBtn = document.getElementById("proj-repo-btn");
  const projLiveBtn = document.getElementById("proj-live-btn");
  const projCounter = document.getElementById("proj-counter");
  const projProgressFill = document.getElementById("proj-progress-fill");
  const projCycleSweep = document.getElementById("proj-cycle-sweep");
  const autoplayToggle = document.getElementById("autoplay-toggle");
  const autoplayLabel = document.getElementById("autoplay-label");
  const thumbPrevBtn = document.getElementById("thumb-prev-btn");
  const thumbNextBtn = document.getElementById("thumb-next-btn");
  const projectFilterGroup = document.querySelector(".project-filters");
  const projectFilterChips = document.querySelectorAll(".project-filter-chip");

  let currentProjIndex = 0;
  let swapTimeout = null;
  let autoplayEnabled = !prefersReducedMotion;
  let isProjectsInView = false;
  let isProjectsHovered = false;
  let autoplayTimer = null;
  const AUTOPLAY_INTERVAL_MS = 6500;

  function getVisibleCards() {
    return thumbCards.filter((c) => !c.classList.contains("filtered-out"));
  }

  function scrollThumbIntoContainer(card) {
    if (!slider || !card) return;
    if (window.innerWidth <= 900) {
      const targetLeft =
        card.offsetLeft - slider.clientWidth / 2 + card.offsetWidth / 2;
      slider.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    } else {
      const targetTop =
        card.offsetTop - slider.clientHeight / 2 + card.offsetHeight / 2;
      slider.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  function restartCycleSweep() {
    if (!projCycleSweep) return;
    projCycleSweep.classList.remove("running");
    if (autoplayEnabled && isProjectsInView && !isProjectsHovered && !prefersReducedMotion) {
      void projCycleSweep.offsetWidth;
      projCycleSweep.classList.add("running");
    }
  }

  function scheduleAutoplay() {
    clearTimeout(autoplayTimer);
    if (!autoplayEnabled || !isProjectsInView || isProjectsHovered || prefersReducedMotion) {
      if (projCycleSweep) projCycleSweep.classList.remove("running");
      return;
    }
    restartCycleSweep();
    autoplayTimer = setTimeout(() => {
      if (!document.hidden && autoplayEnabled && isProjectsInView && !isProjectsHovered) {
        stepProject(1, true);
      } else {
        scheduleAutoplay();
      }
    }, AUTOPLAY_INTERVAL_MS);
  }

  function setAutoplayState(enabled, notify = false) {
    autoplayEnabled = enabled;
    if (autoplayToggle) {
      autoplayToggle.classList.toggle("paused", !enabled);
      autoplayToggle.setAttribute("aria-pressed", String(enabled));
    }
    if (autoplayLabel) {
      autoplayLabel.textContent = enabled ? "AUTO" : "PAUSED";
    }
    scheduleAutoplay();
    if (notify) {
      showToast(enabled ? "SHOWCASE // AUTOMATED CYCLE ON" : "SHOWCASE // MANUAL CONTROL");
    }
  }

  function selectProject(index, options = {}) {
    const { skipScrollThumb = false } = options;
    const data = projectDatabase[index];
    if (!data) return;

    currentProjIndex = index;

    // Crossfade full-bleed background immediately
    bgLayers.forEach((bg, idx) => bg.classList.toggle("active", idx === index));

    // Update filmstrip selection
    let activeCard = null;
    thumbCards.forEach((card) => {
      const isTarget = parseInt(card.getAttribute("data-index"), 10) === index;
      card.classList.toggle("active", isTarget);
      if (isTarget) activeCard = card;
    });

    if (activeCard && !skipScrollThumb) {
      scrollThumbIntoContainer(activeCard);
    }

    // Update counter & progress bar
    const visibleCards = getVisibleCards();
    const posInVisible = Math.max(
      0,
      visibleCards.findIndex(
        (c) => parseInt(c.getAttribute("data-index"), 10) === index
      )
    );
    const totalVisible = Math.max(1, visibleCards.length);
    const numStr = String(posInVisible + 1).padStart(2, "0");
    const totalStr = String(totalVisible).padStart(2, "0");
    if (projCounter) projCounter.textContent = `${numStr} / ${totalStr}`;
    if (projProgressFill) {
      projProgressFill.style.width = `${((posInVisible + 1) / totalVisible) * 100}%`;
    }

    // Race-condition-free blur+slide content swap
    clearTimeout(swapTimeout);
    if (projInfoWrapper && !prefersReducedMotion) {
      projInfoWrapper.classList.add("proj-swap-out");
    }

    const applyContent = () => {
      if (projTitle) projTitle.textContent = data.title;
      if (projDesc) projDesc.textContent = data.desc;
      if (projTags) {
        projTags.innerHTML = data.tags
          .map((t) => `<span class="tag">${t}</span>`)
          .join("");
      }
      if (projRepoBtn) {
        projRepoBtn.href = data.repoLink;
      }
      if (projLiveBtn) {
        if (data.liveLink) {
          projLiveBtn.href = data.liveLink;
          const isExternalOnly =
            data.liveLink.includes("t.me/") || data.liveLink.includes("streamable.com/");
          projLiveBtn.textContent = isExternalOnly
            ? data.liveLabel || "Launch Live ↗"
            : "Preview Live Demo ⧉";
          projLiveBtn.setAttribute("data-open-demo", isExternalOnly ? "false" : "true");
          projLiveBtn.style.display = "inline-flex";
        } else {
          projLiveBtn.style.display = "none";
        }
      }
      if (projInfoWrapper) {
        projInfoWrapper.classList.remove("proj-swap-out");
      }
    };

    if (prefersReducedMotion) {
      applyContent();
    } else {
      swapTimeout = setTimeout(applyContent, 145);
    }

    scheduleAutoplay();
  }

  function stepProject(delta, fromAutoplay = false) {
    const visible = getVisibleCards();
    if (visible.length === 0) return;
    let curPos = visible.findIndex(
      (c) => parseInt(c.getAttribute("data-index"), 10) === currentProjIndex
    );
    if (curPos === -1) curPos = 0;
    const nextPos = (curPos + delta + visible.length) % visible.length;
    const nextIndex = parseInt(visible[nextPos].getAttribute("data-index"), 10);
    selectProject(nextIndex, { skipScrollThumb: false });
    if (!fromAutoplay) {
      scheduleAutoplay();
    }
  }

  thumbCards.forEach((card) => {
    card.addEventListener("click", () => {
      const idx = parseInt(card.getAttribute("data-index"), 10);
      if (!Number.isNaN(idx)) {
        selectProject(idx);
      }
    });
  });

  if (thumbPrevBtn) {
    thumbPrevBtn.addEventListener("click", () => stepProject(-1));
  }
  if (thumbNextBtn) {
    thumbNextBtn.addEventListener("click", () => stepProject(1));
  }

  if (autoplayToggle) {
    setAutoplayState(autoplayEnabled, false);
    autoplayToggle.addEventListener("click", () => {
      setAutoplayState(!autoplayEnabled, true);
    });
  }

  // Filter chips (isolated from timeline filters)
  projectFilterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.getAttribute("data-filter");
      projectFilterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      positionSlidingBar(projectFilterGroup);

      thumbCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const visible = filter === "all" || cat === filter;
        card.classList.toggle("filtered-out", !visible);
      });

      const visible = getVisibleCards();
      if (visible.length > 0) {
        const stillVisible = visible.some(
          (c) => parseInt(c.getAttribute("data-index"), 10) === currentProjIndex
        );
        const targetIdx = stillVisible
          ? currentProjIndex
          : parseInt(visible[0].getAttribute("data-index"), 10);
        selectProject(targetIdx);
      }

      showToast(`SYSTEMS // ${chip.textContent.trim().toUpperCase()}`);
    });
  });

  // Pause autoplay when hovering the projects stage, resume on leave
  if (projectsSection) {
    projectsSection.addEventListener("mouseenter", () => {
      isProjectsHovered = true;
      scheduleAutoplay();
    });
    projectsSection.addEventListener("mouseleave", () => {
      isProjectsHovered = false;
      scheduleAutoplay();
    });

    if ("IntersectionObserver" in window) {
      const projObs = new IntersectionObserver(
        (entries) => {
          isProjectsInView = entries.some((e) => e.isIntersecting);
          scheduleAutoplay();
        },
        { threshold: 0.25 }
      );
      projObs.observe(projectsSection);
    }
  }

  // Keyboard navigation inside projects section
  document.addEventListener("keydown", (e) => {
    if (
      document.activeElement &&
      ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
      return;
    }
    if (
      (resumeModal && resumeModal.classList.contains("open")) ||
      (cmdPalette && cmdPalette.classList.contains("open"))
    ) {
      return;
    }
    if (isProjectsInView && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      if (e.key === "ArrowRight") stepProject(1);
      if (e.key === "ArrowLeft") stepProject(-1);
    }
  });

  // =========================================================
  // 12. CURSOR LIGHT-WASH SPOTLIGHT & SUBTLE MAGNETIC PULL
  // =========================================================
  if (isFinePointer && !prefersReducedMotion) {
    const washTargets = document.querySelectorAll(
      ".timeline-entry, .index-row, .pub-row, .accordion-item"
    );
    washTargets.forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    });

    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // =========================================================
  // 13. RESTORED SIGNATURE TACTICAL RGB CROSSHAIR HUD CURSOR
  // =========================================================
  const hudCursor = document.getElementById("hud-cursor");
  const hudData = document.getElementById("hud-data");

  if (hudCursor && hudData && isFinePointer && !prefersReducedMotion) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let currentRotation = 0;
    let rotationVelocity = 0;
    let hudHasMoved = false;
    let idleTimeout = null;
    const hudSpeed = 0.52;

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
      { passive: true }
    );

    document.documentElement.addEventListener("mouseleave", () => {
      hudCursor.classList.remove("is-ready");
    });

    document.documentElement.addEventListener("mouseenter", () => {
      if (hudHasMoved) hudCursor.classList.add("is-ready");
    });

    window.addEventListener(
      "touchstart",
      () => {
        hudCursor.classList.remove("is-ready");
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerover",
      (e) => {
        const el = e.target.closest(
          "a, button, .thumb-card, .accordion-header, .pub-row, .index-row, input, textarea, .hamburger"
        );
        if (!el) return;
        hudCursor.classList.add("active-target");
        hudCursor.classList.remove("is-idle");

        let actionText = "[ TARGET_LOCKED ]";
        if (el.tagName === "A") actionText = "[ NAV_LINK_DETECTED ]";
        if (el.classList.contains("thumb-card")) actionText = "[ ACCESS_PROJECT_DB ]";
        if (el.classList.contains("index-row")) actionText = "[ REPOSITORY_NODE ]";
        if (el.classList.contains("pub-row")) actionText = "[ CSx_RESEARCH_NODE ]";
        if (el.id === "csx-portal-orb" || el.classList.contains("csx-pillar"))
          actionText = "[ CSx_PORTAL_GATE ]";
        if (el.closest("#proof")) actionText = "[ LIVE_PROOF_TRACE ]";
        if (el.id === "bg-pattern-btn") actionText = "[ SWITCH_FIELD_PATTERN ]";
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA")
          actionText = "[ AWAITING_KEYSTROKES ]";
        if (el.classList.contains("accordion-header"))
          actionText = "[ EXPAND_MODULE ]";

        hudData.textContent = actionText;
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerout",
      (e) => {
        const fromEl = e.target.closest(
          "a, button, .thumb-card, .accordion-header, .pub-row, .index-row, input, textarea, .hamburger"
        );
        if (!fromEl) return;
        const toEl = e.relatedTarget
          ? e.relatedTarget.closest?.(
              "a, button, .thumb-card, .accordion-header, .pub-row, .index-row, input, textarea, .hamburger"
            )
          : null;
        if (!toEl) {
          hudCursor.classList.remove("active-target");
          hudData.textContent = `SYS.ONLINE // X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`;
        }
      },
      { passive: true }
    );

    function animateHUD() {
      if (!document.hidden && hudHasMoved) {
        const velX = mouseX - cursorX;
        const velY = mouseY - cursorY;

        cursorX += velX * hudSpeed;
        cursorY += velY * hudSpeed;

        hudCursor.style.transform = `translate3d(${(cursorX - 12).toFixed(1)}px, ${(cursorY - 12).toFixed(1)}px, 0)`;

        const dragX = velX * -0.15;
        const dragY = velY * -0.15;
        const targetSpinSpeed = velX * -0.4;
        rotationVelocity += (targetSpinSpeed - rotationVelocity) * 0.15;
        currentRotation += rotationVelocity;

        hudCursor.style.setProperty("--vx", `${dragX.toFixed(2)}px`);
        hudCursor.style.setProperty("--vy", `${dragY.toFixed(2)}px`);
        hudCursor.style.setProperty("--rot", `${currentRotation.toFixed(2)}deg`);
      }
      requestAnimationFrame(animateHUD);
    }

    requestAnimationFrame(animateHUD);
  }

  // =========================================================
  // 14. RESUME / CV MODAL ENGINE (FOCUS RESTORE + SCROLL LOCK)
  // =========================================================
  const resumeModal = document.getElementById("resume-modal");
  const resumeTriggers = [
    document.getElementById("resume-btn"),
    document.getElementById("hero-resume-btn"),
    document.getElementById("mobile-resume-btn"),
  ].filter(Boolean);
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusBeforeModal = null;

  function openResumeModal() {
    if (!resumeModal) return;
    lastFocusBeforeModal = document.activeElement;
    resumeModal.classList.add("open");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeResumeModal() {
    if (!resumeModal || !resumeModal.classList.contains("open")) return;
    resumeModal.classList.remove("open");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === "function") {
      lastFocusBeforeModal.focus();
    }
  }

  resumeTriggers.forEach((btn) => btn.addEventListener("click", openResumeModal));
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeResumeModal);
  if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }

  // =========================================================
  // 14B. DEDICATED LIVE DEMO VIEWPORT WINDOW (#demo-window-modal)
  // =========================================================
  const demoModal = document.getElementById("demo-window-modal");
  const demoIframe = document.getElementById("demo-iframe");
  const demoTitleEl = document.getElementById("demo-window-title");
  const demoUrlEl = document.getElementById("demo-url-display");
  const demoExtLink = document.getElementById("demo-external-link");
  const demoFallbackLink = document.getElementById("demo-fallback-link");
  const demoSummaryNote = document.getElementById("demo-summary-note");
  const demoLoader = document.getElementById("demo-loader");
  const demoLoaderText = document.getElementById("demo-loader-text");
  const demoCloseBtn = document.getElementById("demo-close-btn");
  const demoReloadBtn = document.getElementById("demo-reload-btn");
  const demoStageArea = document.getElementById("demo-stage-area");
  const demoSwitchChips = Array.from(document.querySelectorAll(".demo-switch-chip"));
  const demoVpBtns = Array.from(document.querySelectorAll(".demo-vp-btn"));
  const demoLauncherBtn = document.getElementById("demo-launcher-btn");
  const mobileDemoBtn = document.getElementById("mobile-demo-btn");
  const csxWindowBtn = document.getElementById("csx-window-btn");

  const liveDemoCatalog = {
    hyperii: {
      title: "HyperII v3.0 Protocol Docs",
      url: "https://hyperii.pages.dev/",
      note: "12-crate post-quantum Rust communication protocol & WASM SDK documentation.",
    },
    agentgate: {
      title: "AgentGate — Zero-Trust AI 3D HUD",
      url: "https://agentgatex.vercel.app",
      note: "Choreo IAM OIDC/JWKS policy-gated AI agent gateway & real-time 3D Orbital HUD.",
    },
    csxpedia: {
      title: "CSx-PEDIA Scientific Research Matrix",
      url: "https://csx-pedia.vercel.app",
      note: "Quad-Protocol cybersecurity research lab & Three.js Quantum WebGL viewport.",
    },
    anygpa: {
      title: "AnyGPA Global WASI SaaS",
      url: "https://anygpa.wasmer.app/",
      note: "Wasmer Edge WebAssembly GPA platform with Gemini 1.5 Flash AI transcript vision.",
    },
    autohub: {
      title: "AutoHub — Auto Parts Online",
      url: "https://autopartsonlinex.infinityfree.me/",
      note: "PHP 8.2 & MariaDB automotive aftermarket marketplace with live search & checkout.",
    },
    lankawashing: {
      title: "Lanka Washing Hybrid ERP Portal",
      url: "https://lankawashing.infinityfree.me",
      note: "Live customer & supplier web portal synced with Java 21 Swing ERP & Stripe.",
    },
  };

  let activeDemoUrl = "";
  let demoLoaderTimer = null;
  let lastFocusBeforeDemo = null;

  function loadDemoInViewport({ key, url, title, note }) {
    const entry = key && liveDemoCatalog[key] ? liveDemoCatalog[key] : null;
    const targetUrl = url || entry?.url || liveDemoCatalog.hyperii.url;
    const targetTitle = title || entry?.title || "Live Deployment Preview";
    const targetNote =
      note ||
      entry?.note ||
      "Live production deployment rendered inside dedicated portfolio viewport.";

    activeDemoUrl = targetUrl;

    if (demoTitleEl) demoTitleEl.textContent = targetTitle;
    if (demoUrlEl) demoUrlEl.textContent = targetUrl;
    if (demoExtLink) demoExtLink.href = targetUrl;
    if (demoFallbackLink) demoFallbackLink.href = targetUrl;
    if (demoSummaryNote) demoSummaryNote.textContent = targetNote;

    // Sync active quick-switcher chip
    demoSwitchChips.forEach((chip) => {
      const chipKey = chip.getAttribute("data-demo-key");
      const chipEntry = liveDemoCatalog[chipKey];
      const match =
        (key && chipKey === key) ||
        (chipEntry &&
          chipEntry.url.replace(/\/$/, "") === targetUrl.replace(/\/$/, ""));
      chip.classList.toggle("active", Boolean(match));
      chip.setAttribute("aria-selected", String(Boolean(match)));
    });

    // Show clean loader and dismiss on onload OR safe 3.2s fallback
    clearTimeout(demoLoaderTimer);
    if (demoLoader) demoLoader.classList.remove("hidden");
    if (demoLoaderText) {
      demoLoaderText.textContent = `LOADING // ${targetTitle.toUpperCase()}...`;
    }

    if (demoIframe) {
      demoIframe.src = targetUrl;
    }

    demoLoaderTimer = setTimeout(() => {
      if (demoLoader) demoLoader.classList.add("hidden");
    }, 3200);
  }

  function openDemoWindow(config = { key: "hyperii" }) {
    if (!demoModal) return;
    lastFocusBeforeDemo = document.activeElement;
    closeResumeModal();
    closeCmdPalette();
    setMobileMenuOpen(false);
    demoModal.classList.add("open");
    demoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    loadDemoInViewport(config);
    if (demoCloseBtn) demoCloseBtn.focus();
    showToast("LIVE VIEWPORT // DEDICATED DEMO WINDOW OPEN");
  }

  function closeDemoWindow() {
    if (!demoModal || !demoModal.classList.contains("open")) return;
    clearTimeout(demoLoaderTimer);
    demoModal.classList.remove("open");
    demoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // Release iframe resources cleanly when closed
    if (demoIframe) demoIframe.src = "about:blank";
    if (lastFocusBeforeDemo && typeof lastFocusBeforeDemo.focus === "function") {
      lastFocusBeforeDemo.focus();
    }
  }

  if (demoIframe) {
    demoIframe.addEventListener("load", () => {
      if (demoIframe.src && demoIframe.src !== "about:blank") {
        clearTimeout(demoLoaderTimer);
        if (demoLoader) demoLoader.classList.add("hidden");
      }
    });
  }

  if (demoCloseBtn) demoCloseBtn.addEventListener("click", closeDemoWindow);
  if (demoModal) {
    demoModal.addEventListener("click", (e) => {
      if (e.target === demoModal) closeDemoWindow();
    });
  }

  if (demoReloadBtn) {
    demoReloadBtn.addEventListener("click", () => {
      if (!activeDemoUrl) return;
      if (demoLoader) demoLoader.classList.remove("hidden");
      if (demoIframe) demoIframe.src = activeDemoUrl;
      clearTimeout(demoLoaderTimer);
      demoLoaderTimer = setTimeout(() => {
        if (demoLoader) demoLoader.classList.add("hidden");
      }, 3000);
      showToast("VIEWPORT // RELOADING LIVE DEPLOYMENT");
    });
  }

  demoSwitchChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-demo-key");
      if (key) loadDemoInViewport({ key });
    });
  });

  demoVpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const vp = btn.getAttribute("data-vp") || "desktop";
      demoVpBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (demoStageArea) demoStageArea.setAttribute("data-vp", vp);
    });
  });

  if (demoLauncherBtn) {
    demoLauncherBtn.addEventListener("click", () =>
      openDemoWindow({ key: "hyperii" })
    );
  }
  if (mobileDemoBtn) {
    mobileDemoBtn.addEventListener("click", () =>
      openDemoWindow({ key: "hyperii" })
    );
  }
  if (csxWindowBtn) {
    csxWindowBtn.addEventListener("click", () =>
      openDemoWindow({ key: "csxpedia" })
    );
  }

  // Interactive CSx-PEDIA Dimensional Portal Gate (#research)
  const csxApertureStage = document.getElementById("csx-aperture-stage");
  const csxPortalOrb = document.getElementById("csx-portal-orb");
  const csxPortalStat = document.getElementById("csx-portal-stat");
  const csxPortalSummary = document.getElementById("csx-portal-summary");
  const csxSourceLink = document.getElementById("csx-source-link");
  const csxPillarBtns = Array.from(document.querySelectorAll(".csx-pillar"));

  const csxPillarData = {
    security: {
      stat: ">90% MARKOV BIAS",
      summary:
        "Modeling human password creation via Cowan's 4-chunk memory limits, keyboard-walk spatial graphs, and zero-heap byte sanitization inside CSx-PEDIA.",
      source: "https://github.com/NimnaOfficial/CSx-PEDIA",
    },
    empirical: {
      stat: "R² = 0.518 · N=322",
      summary:
        "32-page NIBM sociotechnical computing study in IBM SPSS v27 validating algorithmic recommendation loops via OLS Regression (F = 85.009, p < 0.001).",
      source: "https://github.com/NimnaOfficial/StatisticsForComputing",
    },
    neural: {
      stat: "4 PROTOCOLS · INT8",
      summary:
        "Quad-Protocol REST / GraphQL / gRPC-Web / SOAP 1.2 command engine fused with air-gapped 90.5 MB INT8 ONNX ASR & PyTorch SIREN/KAN blueprints.",
      source: "https://github.com/NimnaOfficial/CSx-PEDIA",
    },
  };

  function selectCsxPillar(key) {
    const info = csxPillarData[key];
    if (!info) return;
    if (csxApertureStage) csxApertureStage.setAttribute("data-pillar", key);
    if (csxPortalStat) csxPortalStat.textContent = info.stat;
    if (csxPortalSummary) csxPortalSummary.textContent = info.summary;
    if (csxSourceLink) csxSourceLink.href = info.source;
    csxPillarBtns.forEach((btn) => {
      const active = btn.getAttribute("data-pillar") === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  csxPillarBtns.forEach((btn) => {
    const key = btn.getAttribute("data-pillar");
    btn.addEventListener("click", () => selectCsxPillar(key));
    btn.addEventListener("mouseenter", () => {
      if (isFinePointer) selectCsxPillar(key);
    });
  });

  if (csxPortalOrb) {
    csxPortalOrb.addEventListener("click", () =>
      openDemoWindow({ key: "csxpedia" })
    );
  }

  // Wire Projects Showcase Live Demo button to open inside dedicated window smoothly
  if (projLiveBtn) {
    projLiveBtn.addEventListener("click", (e) => {
      if (projLiveBtn.getAttribute("data-open-demo") === "true") {
        e.preventDefault();
        const proj = projectDatabase[currentProjIndex];
        if (proj && proj.liveLink) {
          openDemoWindow({
            url: proj.liveLink,
            title: proj.title,
            note: proj.desc.slice(0, 128) + "...",
          });
        }
      }
    });
  }

  // =========================================================
  // 15. COPY EMAIL ACTIONS
  // =========================================================
  const EMAIL_ADDR = "sandanimne01@gmail.com";
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const modalCopyEmailBtn = document.getElementById("modal-copy-email");

  async function copyEmail(sourceBtn) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDR);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = EMAIL_ADDR;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast("COPIED // sandanimne01@gmail.com");
      if (sourceBtn) {
        const span = sourceBtn.querySelector("span") || sourceBtn;
        const original = span.textContent;
        sourceBtn.classList.add("copied");
        span.textContent = "Copied ✓";
        setTimeout(() => {
          sourceBtn.classList.remove("copied");
          span.textContent = original;
        }, 2000);
      }
    } catch (_) {
      showToast("EMAIL // sandanimne01@gmail.com");
    }
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => copyEmail(copyEmailBtn));
  }
  if (modalCopyEmailBtn) {
    modalCopyEmailBtn.addEventListener("click", () => copyEmail(modalCopyEmailBtn));
  }

  // =========================================================
  // 16. ADAPTIVE VISITOR LENS ENGINE (#audience-lens)
  // =========================================================
  const lensGroup = document.getElementById("audience-lens");
  const lensButtons = Array.from(document.querySelectorAll(".lens-btn"));
  const heroSubtitle = document.getElementById("hero-subtitle");
  const lensSignals = document.getElementById("lens-signals");
  const heroPrimaryCta = document.getElementById("hero-primary-cta");

  const lensProfiles = {
    all: {
      subtitle:
        "Software Engineering undergraduate building memory-safe binary protocols, fail-closed AI identity boundaries, offline speech inference engines, embedded robotics, and high-throughput full-stack architectures.",
      signals: [
        "<strong>12-crate Rust</strong> post-quantum protocol (v3.0.0 GA)",
        "<strong>7+ live deployments</strong> across Vercel, Cloudflare &amp; Wasmer",
        "<strong>0.00% CER/WER</strong> air-gapped INT8 ONNX speech AI",
      ],
      ctaLabel: "Inspect live proof lab ↗",
      ctaHref: "#proof",
      proofTab: "hyperii",
      projectIndex: 0,
      toast: "VIEW // ALL ENGINEERING DISCIPLINES",
    },
    client: {
      subtitle:
        "I take products from architecture to live deployment—shipping fast full-stack web apps, zero-trust APIs, native Android tools, and IoT systems with clean code, clear milestones, and under-24h response times.",
      signals: [
        "<strong>7+ shipped web &amp; edge systems</strong> ready to inspect live",
        "<strong>End-to-end delivery</strong> from database schema to deployed UI",
        "<strong>Direct response &lt; 24h IST</strong> via scope brief or email",
      ],
      ctaLabel: "Start your project ↓",
      ctaHref: "#contact",
      proofTab: "agentgate",
      projectIndex: 1,
      toast: "VIEW // TAILORED FOR CLIENTS & FOUNDERS",
    },
    tech: {
      subtitle:
        "Systems-minded engineer comfortable across the entire stack—from X-Wing post-quantum Rust crates, C++20 OS kernel &amp; VST3 DSP hooks, and Dual-Core ESP32 FreeRTOS to Spring Cloud microservices and RS256 JWKS gateways.",
      signals: [
        "<strong>SLSA Level 3 CI</strong> &amp; 12-crate Rust workspace on crates.io",
        "<strong>IEEEXtreme 20.0</strong> global score 1,111.73 pts (IEEE · CSSL)",
        "<strong>Quad-Protocol</strong> REST, GraphQL, gRPC-Web &amp; SOAP 1.2",
      ],
      ctaLabel: "Run live architecture traces ↗",
      ctaHref: "#proof",
      proofTab: "hyperii",
      projectIndex: 0,
      toast: "VIEW // TAILORED FOR TECH LEADS & CTOS",
    },
    research: {
      subtitle:
        "Bridging empirical computing science and production engineering—spanning 6-round curriculum Whisper+LoRA INT8 quantization, PyTorch SIREN/KAN symbolic extraction, cognitive security NLP, and N = 322 SPSS regression.",
      signals: [
        "<strong>0.1225 loss · 90.5 MB</strong> offline INT8 ONNX speech engine",
        "<strong>R² = 0.518 (p &lt; 0.001)</strong> 32-page NIBM empirical study",
        "<strong>CSx-PEDIA</strong> live cybersecurity research platform",
      ],
      ctaLabel: "Explore CSx-PEDIA research ↗",
      ctaHref: "#research",
      proofTab: "asr",
      projectIndex: 2,
      toast: "VIEW // TAILORED FOR RESEARCH & R&D",
    },
  };

  let lensSwapTimer = null;

  function applyVisitorLens(lensKey, notify = true) {
    const profile = lensProfiles[lensKey];
    if (!profile) return;

    lensButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lens") === lensKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    positionSlidingBar(lensGroup);

    clearTimeout(lensSwapTimer);
    if (!prefersReducedMotion) {
      if (heroSubtitle) heroSubtitle.classList.add("lens-swap-out");
      if (lensSignals) lensSignals.classList.add("lens-swap-out");
    }

    const commitSwap = () => {
      if (heroSubtitle) heroSubtitle.innerHTML = profile.subtitle;
      if (lensSignals) {
        lensSignals.innerHTML = profile.signals
          .map((s) => `<span class="lens-signal-item">${s}</span>`)
          .join('<span class="lens-sep" aria-hidden="true">·</span>');
      }
      if (heroPrimaryCta) {
        heroPrimaryCta.textContent = profile.ctaLabel;
        heroPrimaryCta.setAttribute("href", profile.ctaHref);
      }
      if (heroSubtitle) heroSubtitle.classList.remove("lens-swap-out");
      if (lensSignals) lensSignals.classList.remove("lens-swap-out");
    };

    if (prefersReducedMotion) {
      commitSwap();
    } else {
      lensSwapTimer = setTimeout(commitSwap, 160);
    }

    if (typeof activateProofTab === "function" && profile.proofTab) {
      activateProofTab(profile.proofTab, false);
    }
    if (typeof selectProject === "function" && typeof profile.projectIndex === "number") {
      selectProject(profile.projectIndex, { skipScrollThumb: true });
    }
    if (notify) showToast(profile.toast);
  }

  lensButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      applyVisitorLens(btn.getAttribute("data-lens"), true);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % lensButtons.length
            : (idx - 1 + lensButtons.length) % lensButtons.length;
        lensButtons[nextIdx].focus();
        applyVisitorLens(lensButtons[nextIdx].getAttribute("data-lens"), true);
      }
    });
  });

  // =========================================================
  // 16B. INTERACTIVE LIVE ARCHITECTURE PROOF LAB (#proof)
  // =========================================================
  const proofSection = document.getElementById("proof");
  const proofTabsGroup = document.getElementById("proof-tabs");
  const proofTabBtns = Array.from(document.querySelectorAll(".proof-tab-btn"));
  const proofPanels = {
    hyperii: document.getElementById("proof-panel-hyperii"),
    asr: document.getElementById("proof-panel-asr"),
    agentgate: document.getElementById("proof-panel-agentgate"),
  };

  function activateProofTab(key, notify = false) {
    if (!proofPanels[key]) return;
    proofTabBtns.forEach((btn) => {
      const isTarget = btn.getAttribute("data-proof") === key;
      btn.classList.toggle("active", isTarget);
      btn.setAttribute("aria-selected", String(isTarget));
    });
    Object.entries(proofPanels).forEach(([panelKey, panelEl]) => {
      if (!panelEl) return;
      const show = panelKey === key;
      panelEl.hidden = !show;
      panelEl.classList.toggle("active", show);
    });
    positionSlidingBar(proofTabsGroup);
    if (notify) {
      showToast(`PROOF LAB // ${key.toUpperCase()} ARCHITECTURE`);
    }
  }

  proofTabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activateProofTab(btn.getAttribute("data-proof"), true);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % proofTabBtns.length
            : (idx - 1 + proofTabBtns.length) % proofTabBtns.length;
        proofTabBtns[nextIdx].focus();
        activateProofTab(proofTabBtns[nextIdx].getAttribute("data-proof"), true);
      }
    });
  });

  // HyperII v3.0 5-Stage Post-Quantum Wire Handshake Tracer
  const runHyperiiBtn = document.getElementById("run-hyperii-trace");
  const hyperiiWireFill = document.getElementById("hyperii-wire-fill");
  const hyperiiPacket = document.getElementById("hyperii-packet");
  const hyperiiStatus = document.getElementById("hyperii-status");
  const hyperiiNodes = Array.from(
    document.querySelectorAll("#hyperii-svg .svg-node")
  );
  let hyperiiTimers = [];
  let hyperiiAutoRan = false;

  const hyperiiStages = [
    {
      cx: 86,
      offset: 788,
      msg: "STAGE 01 // @hyperii/client WASM SDK serialized zero-copy binary header.",
    },
    {
      cx: 283,
      offset: 591,
      msg: "STAGE 02 // X-Wing Hybrid KEM completed ML-KEM-768 + X25519 shared secret.",
    },
    {
      cx: 480,
      offset: 394,
      msg: "STAGE 03 // ChaCha20-Poly1305 AEAD sealed frame payload & auth tag.",
    },
    {
      cx: 677,
      offset: 197,
      msg: "STAGE 04 // 64-packet sliding window & BLAKE3 FLIP verified non-replay.",
    },
    {
      cx: 874,
      offset: 0,
      msg: "VERIFIED // Capability token & AI Tainted provenance barrier cleared (SLSA L3).",
    },
  ];

  function runHyperiiTrace() {
    hyperiiTimers.forEach(clearTimeout);
    hyperiiTimers = [];
    if (!hyperiiWireFill || !hyperiiPacket || !hyperiiStatus) return;

    hyperiiStatus.classList.remove("status-ok", "status-blocked");
    hyperiiNodes.forEach((n) =>
      n.classList.remove("active", "passed", "final-ok")
    );

    if (prefersReducedMotion) {
      hyperiiWireFill.style.strokeDashoffset = "0";
      hyperiiPacket.setAttribute("cx", "874");
      hyperiiPacket.classList.add("active");
      hyperiiNodes.forEach((n, i) => {
        n.classList.add("passed");
        if (i === 4) n.classList.add("final-ok");
      });
      hyperiiStatus.textContent = hyperiiStages[4].msg;
      hyperiiStatus.classList.add("status-ok");
      return;
    }

    hyperiiPacket.classList.add("active");
    hyperiiStages.forEach((stage, i) => {
      const timer = setTimeout(() => {
        hyperiiWireFill.style.strokeDashoffset = String(stage.offset);
        hyperiiPacket.setAttribute("cx", String(stage.cx));
        hyperiiNodes.forEach((node, nIdx) => {
          node.classList.toggle("passed", nIdx < i);
          node.classList.toggle("active", nIdx === i);
          node.classList.toggle("final-ok", i === 4 && nIdx === 4);
        });
        hyperiiStatus.textContent = stage.msg;
        if (i === 4) {
          hyperiiStatus.classList.add("status-ok");
        }
      }, i * 420);
      hyperiiTimers.push(timer);
    });
  }

  if (runHyperiiBtn) {
    runHyperiiBtn.addEventListener("click", runHyperiiTrace);
  }

  // Trigger one organic handshake trace the first time Proof Lab scrolls into view
  if (proofSection && "IntersectionObserver" in window && !prefersReducedMotion) {
    const proofObs = new IntersectionObserver(
      (entries, obs) => {
        if (!hyperiiAutoRan && entries.some((e) => e.isIntersecting)) {
          hyperiiAutoRan = true;
          runHyperiiTrace();
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    proofObs.observe(proofSection);
  }

  // AgentGate Zero-Trust Fail-Closed Policy Simulator
  const simAllowBtn = document.getElementById("sim-agent-allow");
  const simBlockBtn = document.getElementById("sim-agent-block");
  const agentPipeline = document.getElementById("agentgate-pipeline");
  const agentStatus = document.getElementById("agentgate-status");
  const gateSteps = Array.from(
    document.querySelectorAll("#agentgate-pipeline .gate-step")
  );

  function runAgentGateSim(mode) {
    if (!agentPipeline || !agentStatus || gateSteps.length < 5) return;
    agentPipeline.setAttribute("data-mode", mode);
    agentStatus.classList.remove("status-ok", "status-blocked");

    const allowVerdicts = [
      "Choreo IAM Issued",
      "RS256 Signature Valid",
      "Scope Allowed",
      "14 / 60 req/min",
      "200 OK · Logged",
    ];
    const blockVerdicts = [
      "Token Present",
      "RS256 Signature Valid",
      "403 DENIED · Escalation",
      "Halted · Fail-Closed",
      "Quarantined · Audited",
    ];

    gateSteps.forEach((step, idx) => {
      const verdictEl = step.querySelector(".gate-verdict");
      step.classList.remove("passed", "blocked", "halted");

      if (mode === "allow") {
        step.classList.add("passed");
        if (verdictEl) verdictEl.textContent = allowVerdicts[idx];
      } else {
        if (idx < 2) step.classList.add("passed");
        else if (idx === 2) step.classList.add("blocked");
        else step.classList.add("halted");
        if (verdictEl) verdictEl.textContent = blockVerdicts[idx];
      }
    });

    if (mode === "allow") {
      agentStatus.textContent =
        "AUTHORIZED // 200 OK — Valid RS256 OIDC token cleared all 5 Zero-Trust gates; forensic trace recorded.";
      agentStatus.classList.add("status-ok");
    } else {
      agentStatus.textContent =
        "BLOCKED // 403 FORBIDDEN — Risk-tiered RBAC halted unauthorized tool escalation; execution never reached backend.";
      agentStatus.classList.add("status-blocked");
    }
  }

  if (simAllowBtn) {
    simAllowBtn.addEventListener("click", () => runAgentGateSim("allow"));
  }
  if (simBlockBtn) {
    simBlockBtn.addEventListener("click", () => runAgentGateSim("block"));
  }

  // =========================================================
  // 16C. WEB3FORMS ASYNC TRANSMISSION FORM (BETTER-WRITING RECOVERY)
  // =========================================================
  const contactForm = document.getElementById("contact-form");
  const contactSubmitBtn = document.getElementById("contact-submit-btn");
  const formFeedback = document.getElementById("form-feedback");

  function setFormFeedback(text, kind = "") {
    if (!formFeedback) return;
    formFeedback.textContent = text;
    formFeedback.className = "form-feedback" + (kind ? ` ${kind}` : "");
  }

  if (contactForm && contactSubmitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("contact-name");
      const emailEl = document.getElementById("contact-email");
      const msgEl = document.getElementById("contact-message");

      const nameVal = (nameEl?.value || "").trim();
      const emailVal = (emailEl?.value || "").trim();
      const msgVal = (msgEl?.value || "").trim();

      if (!nameVal) {
        setFormFeedback("Enter your name so I know who to reply to.", "error");
        nameEl?.focus();
        return;
      }
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFormFeedback(
          "Enter a valid email address such as alex@company.com.",
          "error"
        );
        emailEl?.focus();
        return;
      }
      if (msgVal.length < 8) {
        setFormFeedback(
          "Add a brief note about your project, timeline, or role before sending.",
          "error"
        );
        msgEl?.focus();
        return;
      }

      const origText = contactSubmitBtn.textContent;
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "Sending...";
      setFormFeedback("Delivering your message...", "");

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        const result = await response.json();
        if (response.ok && result.success) {
          setFormFeedback(
            "Message sent. Expect a direct reply within 24 hours (IST).",
            "success"
          );
          showToast("MESSAGE SENT // REPLY WITHIN 24H IST");
          contactForm.reset();
        } else {
          setFormFeedback(
            "Unable to deliver right now. Email sandanimne01@gmail.com directly instead.",
            "error"
          );
          showToast("DELIVERY BLOCKED // USE DIRECT EMAIL");
        }
      } catch (_) {
        setFormFeedback(
          "Network connection interrupted. Check your connection or email sandanimne01@gmail.com.",
          "error"
        );
        showToast("NETWORK ERROR // USE sandanimne01@gmail.com");
      } finally {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = origText;
      }
    });
  }

  // =========================================================
  // 17. COMMAND PALETTE (CTRL+K / CMD+K)
  // =========================================================
  const cmdPalette = document.getElementById("cmd-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  const cmdTriggers = [
    document.getElementById("cmd-palette-trigger"),
    document.getElementById("hero-cmd-btn"),
  ].filter(Boolean);

  let cmdSelectedIdx = 0;
  let lastFocusBeforeCmd = null;

  const commandList = [
    {
      title: "Jump to Philosophy & Metrics",
      sub: "#about — Background & Telemetry",
      cat: "Section",
      action: () => smoothScrollToTarget("#about"),
    },
    {
      title: "Jump to Live Architecture Proof Lab",
      sub: "#proof — Interactive HyperII, Sinhala ASR & AgentGate Traces",
      cat: "Section",
      action: () => smoothScrollToTarget("#proof"),
    },
    {
      title: "Tailor View: Clients & Founders",
      sub: "Focus portfolio on product delivery & project scoping",
      cat: "Lens",
      action: () => {
        applyVisitorLens("client", true);
        smoothScrollToTarget("#home");
      },
    },
    {
      title: "Tailor View: Tech Leads & CTOs",
      sub: "Focus portfolio on Rust, C++20, SLSA L3 & distributed systems",
      cat: "Lens",
      action: () => {
        applyVisitorLens("tech", true);
        smoothScrollToTarget("#home");
      },
    },
    {
      title: "Tailor View: Research & R&D",
      sub: "Focus portfolio on ONNX ASR, SPSS N=322 & CSx-PEDIA",
      cat: "Lens",
      action: () => {
        applyVisitorLens("research", true);
        smoothScrollToTarget("#home");
      },
    },
    {
      title: "Jump to Engineering Journey",
      sub: "#journey — 11 Chronological Milestones",
      cat: "Section",
      action: () => smoothScrollToTarget("#journey"),
    },
    {
      title: "Jump to Core Focus & Tech Streams",
      sub: "#skills — 7 Disciplines & Arsenal",
      cat: "Section",
      action: () => smoothScrollToTarget("#skills"),
    },
    {
      title: "Jump to Flagship Systems Showcase",
      sub: "#projects — 13 Architectures + Extended Index",
      cat: "Section",
      action: () => smoothScrollToTarget("#projects"),
    },
    {
      title: "Jump to CSx-PEDIA Scientific Bridge",
      sub: "#research — Quad-Protocol Research Portal",
      cat: "Section",
      action: () => smoothScrollToTarget("#research"),
    },
    {
      title: "Jump to Contact & Transmission",
      sub: "#contact — Direct Email & Message Form",
      cat: "Section",
      action: () => smoothScrollToTarget("#contact"),
    },
    {
      title: "Open Official Curriculum Vitae (Dec 2026)",
      sub: "Inspect & download K_G_L_Sandanimne_ResumeFNL.pdf",
      cat: "Action",
      action: () => openResumeModal(),
    },
    {
      title: "Open Dedicated Live Demos Window",
      sub: "Preview HyperII, AgentGate, CSx-PEDIA, AnyGPA & more in-page",
      cat: "Action",
      action: () => openDemoWindow({ key: "hyperii" }),
    },
    {
      title: "Switch Interactive Background Pattern",
      sub: "Cycle Vortex Constellation · Elastic Wave Mesh · Quantum Flux",
      cat: "Action",
      action: () => {
        const btn = document.getElementById("bg-pattern-btn");
        if (btn) btn.click();
      },
    },
    {
      title: "Toggle Obsidian Dark / Alabaster Light Grading",
      sub: "Switch atmospheric color grade immediately",
      cat: "Action",
      action: () => toggleTheme(),
    },
    {
      title: "Toggle Automated Project Showcase Cycle",
      sub: "Pause or resume the 6.5s cinema showcase",
      cat: "Action",
      action: () => setAutoplayState(!autoplayEnabled, true),
    },
    {
      title: "Copy Primary Email Address",
      sub: "sandanimne01@gmail.com",
      cat: "Action",
      action: () => copyEmail(null),
    },
    {
      title: "Open GitHub Profile (@NimnaOfficial)",
      sub: "github.com/NimnaOfficial",
      cat: "External",
      action: () =>
        window.open("https://github.com/NimnaOfficial", "_blank", "noopener"),
    },
    {
      title: "Launch CSx-PEDIA Research Node",
      sub: "csx-pedia.vercel.app",
      cat: "External",
      action: () =>
        window.open("https://csx-pedia.vercel.app", "_blank", "noopener"),
    },
    ...projectDatabase.map((proj, idx) => ({
      title: proj.title,
      sub: proj.tags.slice(0, 3).join(" · "),
      cat: "System",
      action: () => {
        // Ensure "All" filter is active so any project is visible
        const allChip = document.querySelector(
          '.project-filter-chip[data-filter="all"]'
        );
        if (allChip && !allChip.classList.contains("active")) {
          allChip.click();
        }
        selectProject(idx);
        smoothScrollToTarget("#projects");
      },
    })),
  ];

  let filteredCommands = [...commandList];

  function renderCmdResults() {
    if (!cmdResults) return;
    if (filteredCommands.length === 0) {
      cmdResults.innerHTML =
        '<div class="cmd-empty">NO MATCHING COMMANDS OR SYSTEMS</div>';
      return;
    }
    cmdResults.innerHTML = filteredCommands
      .map(
        (cmd, idx) => `
      <button type="button" class="cmd-item${idx === cmdSelectedIdx ? " selected" : ""}" role="option" aria-selected="${idx === cmdSelectedIdx}" data-cmd-idx="${idx}">
        <span class="cmd-item-main">
          <span class="cmd-item-title">${cmd.title}</span>
          <span class="cmd-item-sub">${cmd.sub}</span>
        </span>
        <span class="cmd-item-cat">${cmd.cat}</span>
      </button>`
      )
      .join("");

    cmdResults.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.getAttribute("data-cmd-idx"), 10);
        executeCommand(i);
      });
    });
  }

  function executeCommand(idx) {
    const cmd = filteredCommands[idx];
    if (!cmd) return;
    closeCmdPalette();
    cmd.action();
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    lastFocusBeforeCmd = document.activeElement;
    cmdPalette.classList.add("open");
    cmdPalette.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    if (cmdInput) {
      cmdInput.value = "";
      filteredCommands = [...commandList];
      cmdSelectedIdx = 0;
      renderCmdResults();
      setTimeout(() => cmdInput.focus(), 40);
    }
  }

  function closeCmdPalette() {
    if (!cmdPalette || !cmdPalette.classList.contains("open")) return;
    cmdPalette.classList.remove("open");
    cmdPalette.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (lastFocusBeforeCmd && typeof lastFocusBeforeCmd.focus === "function") {
      lastFocusBeforeCmd.focus();
    }
  }

  cmdTriggers.forEach((btn) => btn.addEventListener("click", openCmdPalette));

  if (cmdPalette) {
    cmdPalette.addEventListener("click", (e) => {
      if (e.target === cmdPalette) closeCmdPalette();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCommands = q
        ? commandList.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              c.sub.toLowerCase().includes(q) ||
              c.cat.toLowerCase().includes(q)
          )
        : [...commandList];
      cmdSelectedIdx = 0;
      renderCmdResults();
    });

    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filteredCommands.length > 0) {
          cmdSelectedIdx = (cmdSelectedIdx + 1) % filteredCommands.length;
          renderCmdResults();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filteredCommands.length > 0) {
          cmdSelectedIdx =
            (cmdSelectedIdx - 1 + filteredCommands.length) %
            filteredCommands.length;
          renderCmdResults();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCommand(cmdSelectedIdx);
      }
    });
  }

  // Global keyboard shortcuts (Ctrl+K / Cmd+K & Escape)
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette && cmdPalette.classList.contains("open")) {
        closeCmdPalette();
      } else {
        closeResumeModal();
        openCmdPalette();
      }
    } else if (e.key === "Escape") {
      closeCmdPalette();
      closeResumeModal();
      closeDemoWindow();
      setMobileMenuOpen(false);
    }
  });

  // =========================================================
  // 18. TOUCHABLE FLEXIBLE 3-PATTERN INTERACTIVE BACKGROUND ENGINE
  //     Modes: VORTEX CONSTELLATION · ELASTIC WAVE MESH · QUANTUM FLUX
  // =========================================================
  const canvas = document.getElementById("antigravity-canvas");
  const bgPatternBtn = document.getElementById("bg-pattern-btn");
  const bgPatternLabel = document.getElementById("bg-pattern-label");

  const PATTERN_MODES = [
    { key: "vortex", label: "FIELD: VORTEX", toast: "BACKGROUND // VORTEX CONSTELLATION" },
    { key: "mesh", label: "FIELD: ELASTIC MESH", toast: "BACKGROUND // ELASTIC WAVE MESH" },
    { key: "flux", label: "FIELD: QUANTUM FLUX", toast: "BACKGROUND // QUANTUM FLUX FIELD" },
  ];
  let patternModeIdx = 0;

  if (canvas && typeof canvas.getContext === "function") {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let vortexParticles = [];
    let meshCols = 0;
    let meshRows = 0;
    let meshNodes = [];
    let ripples = [];
    let t = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      radius: 175,
    };

    function spawnRipple(x, y) {
      if (prefersReducedMotion) return;
      ripples.push({ x, y, r: 8, alpha: 0.62, hue: "cyan" });
      ripples.push({ x, y, r: 2, alpha: 0.42, hue: "violet" });
      if (ripples.length > 8) ripples.splice(0, ripples.length - 8);
    }

    function updatePointer(x, y) {
      if (pointer.active) {
        pointer.vx = Math.max(-28, Math.min(28, x - pointer.x));
        pointer.vy = Math.max(-28, Math.min(28, y - pointer.y));
      }
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    }

    window.addEventListener(
      "mousemove",
      (e) => updatePointer(e.clientX, e.clientY),
      { passive: true }
    );
    window.addEventListener(
      "mouseout",
      () => {
        pointer.active = false;
        pointer.x = -9999;
        pointer.y = -9999;
      },
      { passive: true }
    );
    window.addEventListener(
      "click",
      (e) => spawnRipple(e.clientX, e.clientY),
      { passive: true }
    );
    window.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          const touch = e.touches[0];
          updatePointer(touch.clientX, touch.clientY);
          spawnRipple(touch.clientX, touch.clientY);
        }
      },
      { passive: true }
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    window.addEventListener(
      "touchend",
      () => {
        pointer.active = false;
        pointer.x = -9999;
        pointer.y = -9999;
      },
      { passive: true }
    );

    if (bgPatternBtn) {
      bgPatternBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        patternModeIdx = (patternModeIdx + 1) % PATTERN_MODES.length;
        const mode = PATTERN_MODES[patternModeIdx];
        if (bgPatternLabel) bgPatternLabel.textContent = mode.label;
        spawnRipple(window.innerWidth / 2, window.innerHeight / 2);
        showToast(mode.toast);
      });
    }

    class VortexParticle {
      constructor(spreadFull = false) {
        this.reset(spreadFull);
      }
      reset(spreadFull = false) {
        this.angle = Math.random() * Math.PI * 2;
        this.radius = spreadFull
          ? Math.random() * (Math.max(width, height) * 0.62)
          : Math.random() * 90;
        this.speed = Math.random() * 0.42 + 0.08;
        this.size = Math.random() * 2.1 + 0.7;
        this.spin = (Math.random() - 0.5) * 0.0009;
        this.hue = Math.random() < 0.45 ? "violet" : Math.random() < 0.8 ? "cyan" : "rose";
        this.x = width / 2;
        this.y = height / 2;
      }
      update() {
        this.radius += this.speed;
        this.angle += this.spin;
        this.speed = Math.min(this.speed * 1.0014, 2.15);

        let tx = width / 2 + Math.cos(this.angle) * this.radius;
        let ty = height / 2 + Math.sin(this.angle) * this.radius;

        // Touchable magnetic swirl + repulsion around pointer or finger
        if (pointer.active) {
          const dx = pointer.x - tx;
          const dy = pointer.y - ty;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.001 && dist < pointer.radius) {
            const force = (pointer.radius - dist) / pointer.radius;
            const nx = dx / dist;
            const ny = dy / dist;
            // Repel radially + swirl tangentially for flexible liquid feel
            tx -= nx * force * 34 + ny * force * 14;
            ty -= ny * force * 34 - nx * force * 14;
          }
        }

        // Click shockwave kick
        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const rp = ripples[rIdx];
          const rdx = tx - rp.x;
          const rdy = ty - rp.y;
          const rDist = Math.hypot(rdx, rdy);
          if (rDist > 0.001 && Math.abs(rDist - rp.r) < 34) {
            const push = (1 - Math.abs(rDist - rp.r) / 34) * rp.alpha * 22;
            tx += (rdx / rDist) * push;
            ty += (rdy / rDist) * push;
          }
        }

        this.x = tx;
        this.y = ty;

        if (this.x < -30 || this.x > width + 30 || this.y < -30 || this.y > height + 30) {
          this.reset(false);
        }
      }
      draw(isLight) {
        const alpha = Math.min(isLight ? 0.62 : 0.92, this.radius / 260 + 0.12);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        if (this.hue === "cyan") {
          ctx.fillStyle = isLight ? `rgba(8, 145, 178, ${alpha})` : `rgba(34, 211, 238, ${alpha})`;
        } else if (this.hue === "rose") {
          ctx.fillStyle = isLight ? `rgba(219, 39, 119, ${alpha * 0.85})` : `rgba(244, 114, 182, ${alpha * 0.85})`;
        } else {
          ctx.fillStyle = isLight ? `rgba(109, 40, 217, ${alpha})` : `rgba(168, 85, 247, ${alpha})`;
        }
        ctx.fill();
      }
    }

    function buildMesh() {
      const spacing = width < 640 ? 64 : 74;
      meshCols = Math.ceil(width / spacing) + 2;
      meshRows = Math.ceil(height / spacing) + 2;
      meshNodes = [];
      for (let r = 0; r < meshRows; r++) {
        for (let c = 0; c < meshCols; c++) {
          const bx = c * spacing - spacing * 0.5;
          const by = r * spacing - spacing * 0.5;
          meshNodes.push({ bx, by, x: bx, y: by, vx: 0, vy: 0 });
        }
      }
    }

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 90 : 210;
      vortexParticles = Array.from({ length: count }, () => new VortexParticle(true));
      buildMesh();
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Lightweight GPU-friendly volumetric color wash painted inside the single canvas
    function drawAmbientGrading(isLight) {
      const g1 = ctx.createRadialGradient(
        width * 0.14 + Math.sin(t * 0.35) * 40,
        height * 0.16 + Math.cos(t * 0.3) * 30,
        0,
        width * 0.14,
        height * 0.16,
        Math.max(width, height) * 0.52
      );
      g1.addColorStop(0, isLight ? "rgba(109, 40, 217, 0.085)" : "rgba(124, 58, 237, 0.16)");
      g1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.86 + Math.cos(t * 0.28) * 40,
        height * 0.45 + Math.sin(t * 0.32) * 35,
        0,
        width * 0.86,
        height * 0.45,
        Math.max(width, height) * 0.48
      );
      g2.addColorStop(0, isLight ? "rgba(8, 145, 178, 0.075)" : "rgba(6, 182, 212, 0.12)");
      g2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Soft interactive pointer aura glow
      if (pointer.active) {
        const gp = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          190
        );
        gp.addColorStop(0, isLight ? "rgba(8, 145, 178, 0.10)" : "rgba(34, 211, 238, 0.11)");
        gp.addColorStop(0.55, isLight ? "rgba(109, 40, 217, 0.04)" : "rgba(139, 92, 246, 0.05)");
        gp.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gp;
        ctx.fillRect(pointer.x - 190, pointer.y - 190, 380, 380);
      }
    }

    function drawVortexMode(isLight) {
      const nearPointer = [];
      for (let i = 0; i < vortexParticles.length; i++) {
        const p = vortexParticles[i];
        if (!prefersReducedMotion) p.update();
        p.draw(isLight);

        if (pointer.active && nearPointer.length < 28) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          if (dx * dx + dy * dy < 32400) {
            nearPointer.push(p);
          }
        }
      }

      // Live glowing constellation triangulation around pointer/finger
      if (nearPointer.length > 1) {
        for (let i = 0; i < nearPointer.length; i++) {
          const a = nearPointer[i];
          // Connect directly to pointer touch core
          const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dp < 150) {
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(a.x, a.y);
            ctx.strokeStyle = isLight
              ? `rgba(8, 145, 178, ${(1 - dp / 150) * 0.24})`
              : `rgba(34, 211, 238, ${(1 - dp / 150) * 0.34})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }

          for (let j = i + 1; j < nearPointer.length; j++) {
            const b = nearPointer[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 120) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = isLight
                ? `rgba(109, 40, 217, ${(1 - d / 120) * 0.26})`
                : `rgba(167, 139, 250, ${(1 - d / 120) * 0.34})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
    }

    function drawElasticMeshMode(isLight) {
      // Spring-elastic flexible geometric mesh that bends under cursor/touch & shockwaves
      for (let i = 0; i < meshNodes.length; i++) {
        const n = meshNodes[i];
        const waveX = Math.sin(t * 1.1 + n.by * 0.012) * 7;
        const waveY = Math.cos(t * 0.95 + n.bx * 0.012) * 7;
        let tx = n.bx + waveX;
        let ty = n.by + waveY;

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

        // Smooth spring ease
        n.vx = (n.vx + (tx - n.x) * 0.14) * 0.78;
        n.vy = (n.vy + (ty - n.y) * 0.14) * 0.78;
        n.x += n.vx;
        n.y += n.vy;
      }

      // Draw flexible horizontal & vertical mesh lines
      ctx.lineWidth = 0.85;
      for (let r = 0; r < meshRows; r++) {
        for (let c = 0; c < meshCols; c++) {
          const idx = r * meshCols + c;
          const n = meshNodes[idx];
          const near = pointer.active
            ? Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 220)
            : 0;

          if (c + 1 < meshCols) {
            const right = meshNodes[idx + 1];
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(right.x, right.y);
            ctx.strokeStyle = near > 0.05
              ? isLight
                ? `rgba(8, 145, 178, ${0.12 + near * 0.42})`
                : `rgba(34, 211, 238, ${0.14 + near * 0.52})`
              : isLight
              ? "rgba(109, 40, 217, 0.11)"
              : "rgba(139, 92, 246, 0.14)";
            ctx.stroke();
          }

          if (r + 1 < meshRows) {
            const down = meshNodes[idx + meshCols];
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(down.x, down.y);
            ctx.strokeStyle = near > 0.05
              ? isLight
                ? `rgba(109, 40, 217, ${0.12 + near * 0.38})`
                : `rgba(167, 139, 250, ${0.14 + near * 0.48})`
              : isLight
              ? "rgba(109, 40, 217, 0.09)"
              : "rgba(139, 92, 246, 0.12)";
            ctx.stroke();
          }

          // Glowing node joints near touch/pointer
          if (near > 0.12) {
            ctx.beginPath();
            ctx.arc(n.x, n.y, 1.6 + near * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = isLight
              ? `rgba(8, 145, 178, ${0.35 + near * 0.55})`
              : `rgba(34, 211, 238, ${0.4 + near * 0.6})`;
            ctx.fill();
          }
        }
      }
    }

    function drawQuantumFluxMode(isLight) {
      // Flexible harmonic ribbons + cursor-deflected wave crests
      const ribbons = [
        { y: height * 0.24, amp: 52, freq: 0.0024, sp: 0.7, col: isLight ? "rgba(109, 40, 217, 0.22)" : "rgba(139, 92, 246, 0.28)" },
        { y: height * 0.44, amp: 64, freq: 0.0019, sp: -0.52, col: isLight ? "rgba(8, 145, 178, 0.22)" : "rgba(34, 211, 238, 0.28)" },
        { y: height * 0.64, amp: 48, freq: 0.0028, sp: 0.44, col: isLight ? "rgba(219, 39, 119, 0.16)" : "rgba(244, 114, 182, 0.22)" },
        { y: height * 0.82, amp: 38, freq: 0.0022, sp: -0.36, col: isLight ? "rgba(109, 40, 217, 0.16)" : "rgba(167, 139, 250, 0.22)" },
      ];

      ribbons.forEach((rb, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = rb.col;
        ctx.lineWidth = 1.8;
        for (let x = 0; x <= width; x += 22) {
          let y =
            rb.y +
            Math.sin(x * rb.freq + t * rb.sp + idx * 1.3) * rb.amp +
            Math.cos(x * rb.freq * 0.5 - t * 0.4) * (rb.amp * 0.4);
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              const bend = (1 - dist / 220) * 65;
              y += dy >= 0 ? bend : -bend;
            }
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Interactive pivoting magnetic vector needles
      const step = width < 768 ? 72 : 84;
      for (let y = step * 0.5; y < height; y += step) {
        for (let x = step * 0.5; x < width; x += step) {
          let angle = Math.sin(x * 0.004 + t * 0.6) + Math.cos(y * 0.004 - t * 0.5);
          let len = 9;
          let alpha = isLight ? 0.18 : 0.22;
          if (pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const d = Math.hypot(dx, dy);
            if (d < 230) {
              const weight = 1 - d / 230;
              angle = Math.atan2(dy, dx);
              len = 9 + weight * 14;
              alpha = (isLight ? 0.22 : 0.28) + weight * 0.55;
            }
          }
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(angle) * len * 0.5, y - Math.sin(angle) * len * 0.5);
          ctx.lineTo(x + Math.cos(angle) * len * 0.5, y + Math.sin(angle) * len * 0.5);
          ctx.strokeStyle = isLight
            ? `rgba(8, 145, 178, ${alpha})`
            : `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }
    }

    function drawRipples(isLight) {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 5.2;
        rp.alpha *= 0.94;
        if (rp.alpha <= 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle =
          rp.hue === "violet"
            ? isLight
              ? `rgba(109, 40, 217, ${rp.alpha})`
              : `rgba(167, 139, 250, ${rp.alpha})`
            : isLight
            ? `rgba(8, 145, 178, ${rp.alpha})`
            : `rgba(34, 211, 238, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const isLight = rootEl.getAttribute("data-theme") === "light";

      drawAmbientGrading(isLight);

      const modeKey = PATTERN_MODES[patternModeIdx].key;
      if (modeKey === "vortex") drawVortexMode(isLight);
      else if (modeKey === "mesh") drawElasticMeshMode(isLight);
      else drawQuantumFluxMode(isLight);

      drawRipples(isLight);
      pointer.vx *= 0.85;
      pointer.vy *= 0.85;
    }

    function animateCanvas() {
      if (!document.hidden) {
        t += 0.016;
        drawFrame();
      }
      requestAnimationFrame(animateCanvas);
    }

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      requestAnimationFrame(animateCanvas);
    }
  }
});
