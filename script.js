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
  // 0. QUANTUM APERTURE PAGE LOADING TRANSITION
  // =========================================================
  const preloader = document.getElementById("page-preloader");
  const preloaderFill = document.getElementById("preloader-lava-fill");
  const preloaderPct = document.getElementById("preloader-pct");
  const preloaderStatus = document.getElementById("preloader-status");

  function dismissPreloader() {
    document.body.classList.add("site-loaded");
    if (!preloader) return;
    preloader.classList.add("is-done");
    setTimeout(() => {
      preloader.style.display = "none";
    }, 620);
  }

  if (preloader && !prefersReducedMotion) {
    const startTs = performance.now();
    const duration = 560;
    const statusSteps = [
      "INITIALIZING SYSTEMS",
      "CALIBRATING LIQUID FIELD",
      "VERIFYING INTERFACE",
      "READY",
    ];
    let finished = false;

    function tickPreloader(now) {
      if (finished) return;
      const p = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const pctVal = Math.round(eased * 100);

      if (preloaderFill) preloaderFill.style.width = `${pctVal}%`;
      if (preloaderPct) preloaderPct.textContent = `${String(pctVal).padStart(2, "0")}%`;
      if (preloaderStatus) {
        const sIdx = Math.min(
          statusSteps.length - 1,
          Math.floor(eased * statusSteps.length)
        );
        preloaderStatus.textContent = statusSteps[sIdx];
      }

      if (p < 1) {
        requestAnimationFrame(tickPreloader);
      } else {
        finished = true;
        setTimeout(dismissPreloader, 110);
      }
    }

    requestAnimationFrame(tickPreloader);
    // Hard failsafe so page never stalls even under heavy throttling
    setTimeout(() => {
      if (!finished) {
        finished = true;
        dismissPreloader();
      }
    }, 1350);
  } else {
    if (preloader) preloader.style.display = "none";
    document.body.classList.add("site-loaded");
  }

  // Helper for state-driven dynamic inline SVG icon swaps
  function setDynamicIcon(svgEl, symbolId, roleClass) {
    if (!svgEl) return;
    const useEl = svgEl.querySelector("use");
    if (useEl) {
      useEl.setAttribute("href", `#${symbolId}`);
    }
    if (roleClass) {
      svgEl.setAttribute("class", `dyn-icon ${roleClass}`);
    }
    if (!prefersReducedMotion) {
      svgEl.classList.remove("icon-swapped");
      void svgEl.getBoundingClientRect();
      svgEl.classList.add("icon-swapped");
    }
  }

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
  // 3. HERO LOOPING TYPEWRITER, SMOOTH SLIDE ROLE REEL & HEADING DECODE
  // =========================================================
  const heroText = document.getElementById("hero-text");
  if (heroText) {
    const line1 = "HI, I'M";
    const line2 = "SANDANIMNE";
    const fullLen = line1.length + line2.length;

    function renderHeroTyped(count) {
      const part1 = line1.slice(0, Math.min(count, line1.length));
      const part2 =
        count > line1.length ? line2.slice(0, count - line1.length) : "";
      heroText.innerHTML = `${part1}${count > line1.length ? "<br>" : ""}${part2}<span class="cursor-caret" aria-hidden="true">_</span>`;
    }

    if (prefersReducedMotion) {
      renderHeroTyped(fullLen);
      heroText.classList.add("hero-typed-complete");
    } else {
      renderHeroTyped(0);
      let count = 0;
      let phase = "typing-full"; // typing-full -> hold -> deleting-name -> typing-name

      function tickHeroType() {
        if (document.hidden) {
          setTimeout(tickHeroType, 320);
          return;
        }

        if (phase === "typing-full" || phase === "typing-name") {
          count += 1;
          renderHeroTyped(count);
          if (count >= fullLen) {
            heroText.classList.add("hero-typed-complete");
            phase = "hold";
            setTimeout(tickHeroType, 3800);
          } else {
            const delay = phase === "typing-full" ? 48 : 68 + Math.random() * 28;
            setTimeout(tickHeroType, delay);
          }
        } else if (phase === "hold") {
          phase = "deleting-name";
          setTimeout(tickHeroType, 60);
        } else if (phase === "deleting-name") {
          count -= 1;
          renderHeroTyped(count);
          // Keep "HI, I'M" anchored on line 1 while smoothly re-typing "SANDANIMNE"
          if (count <= line1.length + 1) {
            phase = "typing-name";
            setTimeout(tickHeroType, 420);
          } else {
            setTimeout(tickHeroType, 40);
          }
        }
      }

      setTimeout(tickHeroType, 520);
    }
  }

  // Smooth Automated Vertical-Slide Discipline Reel (#role-reel)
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
        void next.offsetWidth;
        next.classList.add("active");

        setTimeout(() => {
          current.classList.remove("exit");
        }, 620);

        roleIdx = nextIdx;
      }, 2900);
    }
  }

  // Kinetic Alphanumeric Decode Reveal for Section Display Headings
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const decodeGlyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+=#";
    const kineticHeadings = Array.from(
      document.querySelectorAll(
        ".section-title, .editorial-statement, .portal-headline, .huge-text-sub"
      )
    );

    function runHeadingDecode(el) {
      if (el.dataset.decoded === "1") return;
      el.dataset.decoded = "1";
      const originalHTML = el.innerHTML;
      const tokens = originalHTML.split(/(<br\s*\/?>)/gi);
      const totalChars = tokens.reduce(
        (sum, tk) => (tk.startsWith("<") ? sum : sum + tk.length),
        0
      );
      if (totalChars === 0 || totalChars > 90) return;

      const start = performance.now();
      const duration = 520;

      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const revealed = Math.floor(progress * totalChars);
        let cursor = 0;

        const nextHTML = tokens
          .map((tk) => {
            if (tk.startsWith("<")) return tk;
            let out = "";
            for (let i = 0; i < tk.length; i++) {
              const ch = tk[i];
              if (ch === " " || ch === "." || ch === "," || ch === "&") {
                out += ch;
              } else if (cursor < revealed) {
                out += ch;
              } else if (cursor < revealed + 4) {
                out += decodeGlyphs[(cursor + Math.floor(now / 36)) % decodeGlyphs.length];
              } else {
                out += ch;
              }
              cursor += 1;
            }
            return out;
          })
          .join("");

        el.innerHTML = progress >= 1 ? originalHTML : nextHTML;
        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          el.classList.add("kinetic-settled");
        }
      }

      requestAnimationFrame(frame);
    }

    const headingObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runHeadingDecode(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    kineticHeadings.forEach((h) => headingObs.observe(h));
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
  // 6. HYBRID DUAL-INPUT SMOOTH MOTION SCROLL ENGINE
  //    (Native Zero-Lag Touchpad + Silky Exponential Mouse Wheel)
  // =========================================================
  const lenis = null;

  let wheelGlideActive = false;
  let wheelCurrentY = window.scrollY || 0;
  let wheelTargetY = window.scrollY || 0;
  let wheelRafId = null;
  let wheelLastTs = 0;
  let lastTouchpadEventTs = 0;

  function stopMouseWheelGlide() {
    wheelGlideActive = false;
    if (wheelRafId !== null) {
      cancelAnimationFrame(wheelRafId);
      wheelRafId = null;
    }
  }

  function hasScrollableAncestor(target, deltaY) {
    let node = target instanceof Element ? target : null;
    while (node && node !== document.body && node !== document.documentElement) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      if (
        (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") &&
        node.scrollHeight > node.clientHeight + 2
      ) {
        const atTop = node.scrollTop <= 0;
        const atBottom =
          node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
        if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
          return true;
        }
      }
      node = node.parentElement;
    }
    return false;
  }

  function isDiscreteMouseWheel(e, now) {
    // Line-mode (Firefox / Linux / Windows mice) or Page-mode -> physical wheel
    if (e.deltaMode === 1 || e.deltaMode === 2) return true;
    // Any horizontal delta, fractional pixel delta, or tiny step belongs to a precision touchpad
    const absY = Math.abs(e.deltaY);
    const isTouchpadSignature =
      e.deltaX !== 0 || !Number.isInteger(e.deltaY) || absY < 42;
    if (isTouchpadSignature) {
      lastTouchpadEventTs = now;
      return false;
    }
    // If a touchpad gesture was active within the last 240ms, keep native touchpad inertia
    if (now - lastTouchpadEventTs < 240) {
      return false;
    }
    return true;
  }

  function stepMouseWheelGlide(now) {
    if (!wheelGlideActive) {
      wheelRafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - wheelLastTs) / 1000));
    wheelLastTs = now;

    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    wheelTargetY = Math.min(maxScroll, Math.max(0, wheelTargetY));

    // Refresh-rate independent exponential smoothing (silky on 60Hz, 120Hz, 144Hz+)
    const factor = 1 - Math.exp(-10.5 * dt);
    wheelCurrentY += (wheelTargetY - wheelCurrentY) * factor;

    if (Math.abs(wheelTargetY - wheelCurrentY) < 0.55) {
      window.scrollTo(0, wheelTargetY);
      stopMouseWheelGlide();
      return;
    }

    window.scrollTo(0, wheelCurrentY);
    wheelRafId = requestAnimationFrame(stepMouseWheelGlide);
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (prefersReducedMotion) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.body.style.overflow === "hidden") return;
      if (hasScrollableAncestor(e.target, e.deltaY)) return;

      const now = performance.now();
      if (!isDiscreteMouseWheel(e, now)) {
        // Touchpad detected — stop any leftover wheel glide and let OS compositor handle it natively
        stopMouseWheelGlide();
        return;
      }

      e.preventDefault();

      let deltaPx = e.deltaY;
      if (e.deltaMode === 1) {
        deltaPx = e.deltaY * 36;
      } else if (e.deltaMode === 2) {
        deltaPx = e.deltaY * window.innerHeight * 0.85;
      } else {
        deltaPx = e.deltaY * 1.1;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      if (!wheelGlideActive) {
        wheelCurrentY = window.scrollY || document.documentElement.scrollTop || 0;
        wheelTargetY = wheelCurrentY;
        wheelGlideActive = true;
        wheelLastTs = now;
        wheelRafId = requestAnimationFrame(stepMouseWheelGlide);
      }

      wheelTargetY = Math.min(maxScroll, Math.max(0, wheelTargetY + deltaPx));
    },
    { passive: false }
  );

  // Immediately yield control if user switches to touch, scrollbar drag, or keyboard navigation
  window.addEventListener("touchstart", stopMouseWheelGlide, { passive: true });
  window.addEventListener("pointerdown", stopMouseWheelGlide, { passive: true });
  window.addEventListener(
    "keydown",
    (e) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        stopMouseWheelGlide();
      }
    },
    { passive: true }
  );

  function smoothScrollToTarget(selector) {
    stopMouseWheelGlide();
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

  const timelineInner = document.getElementById("timeline-inner");
  const journeyScrollCue = document.getElementById("journey-scroll-cue");
  const journeyScrollCueText = document.getElementById("journey-scroll-cue-text");
  const MAX_VISIBLE_JOURNEY = 10;

  function syncJourneyViewportHeight() {
    if (!timelineContainer) return;
    const visibleItems = Array.from(
      timelineContainer.querySelectorAll(".timeline-item:not(.filtered-out)")
    );
    const extraCount = visibleItems.length - MAX_VISIBLE_JOURNEY;

    if (extraCount > 0) {
      // Measure exact span of the latest 10 entries; 11th+ stays hidden inside scroll
      timelineContainer.style.maxHeight = "";
      const firstRect = visibleItems[0].getBoundingClientRect();
      const tenthRect = visibleItems[MAX_VISIBLE_JOURNEY - 1].getBoundingClientRect();
      const capHeight = Math.max(420, Math.ceil(tenthRect.bottom - firstRect.top + 8));
      timelineContainer.style.maxHeight = `${capHeight}px`;
      timelineContainer.classList.add("has-scroll-overflow");
      // Ensure items tucked inside the scrollable area are revealed cleanly when scrolled
      visibleItems.forEach((it) => it.classList.add("revealed"));
      if (journeyScrollCue) journeyScrollCue.classList.add("visible");
      if (journeyScrollCueText) {
        journeyScrollCueText.textContent = `SCROLL INSIDE JOURNEY FOR EARLIER MILESTONES (+${extraCount})`;
      }
    } else {
      timelineContainer.style.maxHeight = "";
      timelineContainer.classList.remove("has-scroll-overflow", "is-scrolled", "at-bottom");
      if (journeyScrollCue) journeyScrollCue.classList.remove("visible", "at-bottom");
    }

    updateTimelineScrollMask();
    updateTimelineBeam();
  }

  function updateTimelineScrollMask() {
    if (!timelineContainer || !timelineContainer.classList.contains("has-scroll-overflow")) return;
    const top = timelineContainer.scrollTop;
    const maxTop = timelineContainer.scrollHeight - timelineContainer.clientHeight;
    const isScrolled = top > 8;
    const atBottom = maxTop <= 2 || top >= maxTop - 8;
    timelineContainer.classList.toggle("is-scrolled", isScrolled);
    timelineContainer.classList.toggle("at-bottom", atBottom);
    if (journeyScrollCue) {
      journeyScrollCue.classList.toggle("at-bottom", atBottom);
    }
  }

  function updateTimelineBeam() {
    if (!timelineContainer || !timelineLineProgress) return;
    const host = timelineInner || timelineContainer;
    const hostRect = host.getBoundingClientRect();
    const containerRect = timelineContainer.getBoundingClientRect();
    const visibleAnchorY = Math.min(window.innerHeight * 0.58, containerRect.bottom - 40);
    const pct = Math.min(
      100,
      Math.max(0, ((visibleAnchorY - hostRect.top) / Math.max(host.scrollHeight, 1)) * 100)
    );
    timelineLineProgress.style.height = `${pct}%`;

    const beamY = hostRect.top + (host.scrollHeight * pct) / 100;
    timelineDots.forEach((dot) => {
      const dotY = dot.getBoundingClientRect().top + 6;
      dot.classList.toggle("lit", dotY <= beamY + 14);
    });
  }

  if (timelineContainer) {
    timelineContainer.addEventListener(
      "scroll",
      () => {
        updateTimelineScrollMask();
        updateTimelineBeam();
      },
      { passive: true }
    );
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
    syncJourneyViewportHeight();
  });
  refreshAllSlidingBars();
  syncJourneyViewportHeight();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      refreshAllSlidingBars();
      syncJourneyViewportHeight();
    });
  }
  setTimeout(() => {
    refreshAllSlidingBars();
    syncJourneyViewportHeight();
  }, 160);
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

      if (timelineContainer) timelineContainer.scrollTop = 0;
      requestAnimationFrame(syncJourneyViewportHeight);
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
      desc: "A high-speed, quantum-safe communication engine that protects private data and AI workflows against future decryption threats while stopping tampered or replayed network traffic. Led across a 12-module Rust workspace with a ready-to-use browser WebAssembly SDK, published v3.0.0 GA on crates.io and npm with a verified supply chain.",
      tags: [
        "Rust (12 Modules)",
        "Quantum-Safe Security",
        "WebAssembly SDK",
        "High-Speed Binary",
        "TypeScript",
        "SLSA Level 3",
      ],
      repoLink: "https://github.com/hyperii-protocol/hyperii",
      liveLink: "https://hyperii.pages.dev/",
      liveLabel: "Open Docs Portal ↗",
    },
    {
      title: "AgentGate",
      desc: "An enterprise security gate that keeps autonomous AI agents from running unauthorized actions or accessing sensitive company tools. Verifies every request's cryptographic identity (Choreo Cloud IAM), enforces strict permission tiers and per-user rate limits, records forensic audit trails, and displays live security decisions in an interactive 3D dashboard.",
      tags: [
        "AI Access Control",
        "Choreo Cloud IAM",
        "Cryptographic Auth",
        "API Governance",
        "React 19",
        "3D Dashboard",
      ],
      repoLink: "https://github.com/NimnaOfficial/agentgate",
      liveLink: "https://agentgatex.vercel.app",
      liveLabel: "Launch Live HUD ↗",
    },
    {
      title: "Sinhala ASR Enterprise Suite",
      desc: "A 100% private, offline Sinhala speech-to-text and translation suite with zero cloud fees or internet dependency. Trained across 6 refinement rounds to achieve 0.00% test error on target domain audio and compressed to a compact 90.5 MB engine running 5.5x faster than real time—shipping native plugins for DaVinci Resolve, Adobe Premiere, Final Cut Pro, OBS, and studio audio DAWs.",
      tags: [
        "100% Offline AI",
        "90.5 MB Engine",
        "C++20 Plugins",
        "DaVinci / Premiere / OBS",
        "Python",
        "C# .NET 10",
      ],
      repoLink: "https://github.com/NimnaOfficial/Sinhala-asr-plugin",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "AquaIntel IoT v13.0",
      desc: "A fail-safe smart water-tank controller and Android control app engineered to prevent pump burnout, dry runs, and overflow—even when Wi-Fi drops. Its dual-core ESP32 hardware uses pulsed low-voltage sensors that cut corrosion by ~98%, monitors live flow rate, and syncs real-time controls over local LAN and Firebase to a high-contrast Kotlin Android app.",
      tags: [
        "Smart Hardware (ESP32)",
        "Kotlin Android App",
        "Dry-Run Protection",
        "Cloud & Local Sync",
        "Real-Time Alerts",
        "Offline-First",
      ],
      repoLink: "https://github.com/NimnaOfficial/Smart-WaterTank",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "PixMath Studio",
      desc: "A real-time visual mathematics studio that turns equations into smooth 120 FPS graphics—and uses AI to discover the underlying mathematical formula from any uploaded image. Backed by distributed background job queues (RabbitMQ), live progress streams (Redis), and PyTorch neural models behind a GraphQL and React 19 interface.",
      tags: [
        "React 19",
        "120 FPS WebGL2",
        "PyTorch AI",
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
      desc: "An interactive cybersecurity research portal and multi-standard API command center built with Next.js 14, Three.js 3D visuals, Express 5, and Turso edge databases. Connects REST, GraphQL, gRPC, and SOAP services under one roof, with instant emergency lockdown controls, live threat filtering, and sub-20ms mobile alerts.",
      tags: [
        "Next.js 14",
        "Interactive 3D",
        "4 API Standards",
        "Edge Database",
        "Express 5",
        "Emergency Lockdown",
      ],
      repoLink: "https://github.com/NimnaOfficial/CSx-PEDIA",
      liveLink: "https://csx-pedia.vercel.app",
      liveLabel: "Launch Matrix ↗",
    },
    {
      title: "SmartMove Transit Platform",
      desc: "A national bus transit coordination platform designed for Sri Lanka's public transport network. Combines a modular Spring Cloud backend with an Oracle relational database for strict ticketing accuracy and MongoDB for live vehicle GPS and fleet updates.",
      tags: [
        "Spring Boot 3",
        "Spring Cloud",
        "Service Discovery",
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
      desc: "A fast cross-platform desktop utility built in C++20 that lets engineers find stuck background apps, free blocked network ports, pause runaway processes, and manage Docker containers in one click—working natively on Windows, Linux, and macOS.",
      tags: [
        "C++20",
        "Windows / Linux / macOS",
        "Port & Process Control",
        "Docker Integration",
        "Low-Latency",
        "Systems Utility",
      ],
      repoLink: "https://github.com/NimnaOfficial/GhostPort",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "TechFix Mobile Edge",
      desc: "An end-to-end Android app for tracking device repairs from drop-off to pickup, backed by globally distributed Cloudflare edge servers for fast response times. Automatically routes customers to the nearest service branch, works offline with local caching, and stores photo inspection proof securely in the cloud.",
      tags: [
        "Android App",
        "Cloudflare Edge",
        "Nearest-Branch Routing",
        "Offline Caching",
        "Role-Based Access",
        "Photo Evidence",
      ],
      repoLink: "https://github.com/NimnaOfficial/TECHFIX",
      liveLink: "https://streamable.com/x1kgdd",
      liveLabel: "Watch Demo ↗",
    },
    {
      title: "CropAssist Enterprise",
      desc: "An open-source agricultural platform connecting farmers and supply-chain managers across four independent backend services for users, crops, messaging, and email notifications—paired with a responsive, animated Next.js web interface.",
      tags: [
        "Spring Boot",
        "Microservices",
        "API Gateway",
        "Next.js",
        "MySQL",
        "Interactive UI",
      ],
      repoLink: "https://github.com/NimnaOfficial/CropAssist-webApp",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "AnyGPA Global SaaS",
      desc: "A fast, installable global grade-tracking web app built for university students under any international grading system. Lets students photograph or upload transcripts for instant AI extraction via Google Gemini—with automatic 5-key failover to keep uptime reliable.",
      tags: [
        "Edge WebAssembly",
        "Gemini AI Vision",
        "Automatic Failover",
        "Installable PWA",
        "Custom Grading",
        "JavaScript",
      ],
      repoLink: "https://github.com/NimnaOfficial/AnyGPA",
      liveLink: "https://anygpa.wasmer.app/",
      liveLabel: "Launch WebApp ↗",
    },
    {
      title: "Data Storm: Beverage Potential",
      desc: "A retail demand forecasting pipeline built for John Keells Group's OCTAVE datathon to estimate missed beverage sales across 20,000 Sri Lankan stores. Accounts for out-of-stock periods alongside store location and foot-traffic patterns to uncover hidden revenue opportunities.",
      tags: [
        "Python 3",
        "Retail Forecasting",
        "20,000 Outlets",
        "Location Analytics",
        "Parquet Pipeline",
      ],
      repoLink: "https://github.com/NimnaOfficial/BaveragePotential",
      liveLink: "",
      liveLabel: "",
    },
    {
      title: "EDU. 0 Engine",
      desc: "An automated Telegram study assistant running in Docker that converts interactive online course modules into ready-to-present 16:9 PowerPoint decks and clean print-ready PDF notes—processed entirely in memory for speed and privacy.",
      tags: [
        "Python 3.11",
        "Docker",
        "Telegram Bot",
        "Auto Slides & PDFs",
        "In-Memory Processing",
        "EdTech Automation",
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
          const isTelegram = data.liveLink.includes("t.me/");
          const isExternalOnly =
            isTelegram || data.liveLink.includes("streamable.com/");
          const labelEl = document.getElementById("proj-live-label");
          const iconEl = document.getElementById("proj-live-icon");
          const nextText = isExternalOnly
            ? data.liveLabel || "Launch Live ↗"
            : "Preview Live Demo";
          if (labelEl) labelEl.textContent = nextText;
          else projLiveBtn.textContent = nextText;
          if (iconEl) {
            if (isTelegram) setDynamicIcon(iconEl, "ic-telegram", "icon-telegram");
            else if (isExternalOnly) setDynamicIcon(iconEl, "ic-globe", "icon-globe");
            else setDynamicIcon(iconEl, "ic-window", "icon-window");
          }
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

    // Flexible Liquid-Motion Proximity Field + Cursor-Approach Color Inversion
    const liquidTargets = Array.from(
      document.querySelectorAll(
        ".btn-primary, .btn-secondary, .contact-pill, .nav-demo-trigger, .skills-auto-pill, .autoplay-toggle, .copy-email-chip, .bg-pattern-btn, .back-to-top"
      )
    );
    const allMagnetic = Array.from(document.querySelectorAll(".magnetic-btn"));
    const APPROACH_RADIUS = 112;
    let proxPointerX = -9999;
    let proxPointerY = -9999;
    let proxRaf = false;

    function updateLiquidButtonField() {
      proxRaf = false;
      const px = proxPointerX;
      const py = proxPointerY;

      liquidTargets.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        // Shortest distance from pointer to button bounding box
        const nearestX = Math.max(rect.left, Math.min(px, rect.right));
        const nearestY = Math.max(rect.top, Math.min(py, rect.bottom));
        const dist = Math.hypot(px - nearestX, py - nearestY);

        if (dist < APPROACH_RADIUS) {
          const prox = Math.max(0, Math.min(1, 1 - dist / APPROACH_RADIUS));
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const relX = Math.max(0, Math.min(100, ((px - rect.left) / rect.width) * 100));
          const relY = Math.max(0, Math.min(100, ((py - rect.top) / rect.height) * 100));

          // Organic magnetic flex pull + gentle directional liquid stretch
          const pullX = Math.max(-12, Math.min(12, (px - cx) * 0.14 * prox));
          const pullY = Math.max(-9, Math.min(9, (py - cy) * 0.14 * prox));
          const stretchX = 1 + Math.abs(pullX) * 0.0065;
          const stretchY = 1 - Math.abs(pullX) * 0.003 + Math.abs(pullY) * 0.005;

          btn.style.setProperty("--btn-mx", `${relX.toFixed(1)}%`);
          btn.style.setProperty("--btn-my", `${relY.toFixed(1)}%`);
          btn.style.setProperty("--btn-prox", prox.toFixed(3));
          btn.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0) scale(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)})`;
          btn.classList.add("is-approaching");
          // Invert color smoothly as cursor reaches close proximity or enters button
          btn.classList.toggle("is-inverted", prox >= 0.56);
        } else if (btn.classList.contains("is-approaching")) {
          btn.classList.remove("is-approaching", "is-inverted");
          btn.style.setProperty("--btn-prox", "0");
          btn.style.transform = "";
        }
      });
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        proxPointerX = e.clientX;
        proxPointerY = e.clientY;
        if (!proxRaf) {
          proxRaf = true;
          requestAnimationFrame(updateLiquidButtonField);
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      proxPointerX = -9999;
      proxPointerY = -9999;
      updateLiquidButtonField();
    });

    window.addEventListener(
      "touchstart",
      () => {
        proxPointerX = -9999;
        proxPointerY = -9999;
        updateLiquidButtonField();
      },
      { passive: true }
    );

    // Keep subtle magnetic response on remaining icon/ghost magnetic buttons
    allMagnetic
      .filter((b) => !liquidTargets.includes(b))
      .forEach((btn) => {
        btn.addEventListener("pointermove", (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.15;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.15;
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
      title: "HyperII v3.0 — Security Protocol Docs",
      url: "https://hyperii.pages.dev/",
      note: "Quantum-safe Rust networking protocol and browser SDK documentation.",
    },
    agentgate: {
      title: "AgentGate — AI Security Control HUD",
      url: "https://agentgatex.vercel.app",
      note: "Interactive 3D security dashboard governing autonomous AI agent permissions.",
    },
    csxpedia: {
      title: "CSx-PEDIA — Research & Security Portal",
      url: "https://csx-pedia.vercel.app",
      note: "Independent computer science, security research, and multi-standard API portal.",
    },
    anygpa: {
      title: "AnyGPA — AI Grade & Transcript App",
      url: "https://anygpa.wasmer.app/",
      note: "Global GPA planner with AI photo transcript scanning on Wasmer Edge.",
    },
    autohub: {
      title: "AutoHub — Automotive Parts Store",
      url: "https://autopartsonlinex.infinityfree.me/",
      note: "Full-stack automotive aftermarket storefront with live catalog search and checkout.",
    },
    lankawashing: {
      title: "Lanka Washing — Hybrid Business Portal",
      url: "https://lankawashing.infinityfree.me",
      note: "Customer and supplier web portal synced with desktop ERP billing and Stripe.",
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
      stat: ">90% PATTERN BIAS",
      summary:
        "Investigating why people choose predictable passwords—measuring human memory limits and keyboard patterns to design safer authentication systems inside CSx-PEDIA.",
      source: "https://github.com/NimnaOfficial/CSx-PEDIA",
    },
    empirical: {
      stat: "51.8% VARIANCE · N=322",
      summary:
        "A 32-page NIBM research study across 322 participants quantifying how social-media recommendation algorithms drive digital dependency (IBM SPSS, p < 0.001).",
      source: "https://github.com/NimnaOfficial/StatisticsForComputing",
    },
    neural: {
      stat: "4 API STANDARDS · 90.5 MB AI",
      summary:
        "Connecting REST, GraphQL, gRPC, and SOAP enterprise APIs alongside blueprints for 100% offline speech recognition and neural equation discovery.",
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
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDR);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }
    if (!copied) {
      try {
        const tmp = document.createElement("textarea");
        tmp.value = EMAIL_ADDR;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        copied = document.execCommand("copy");
        document.body.removeChild(tmp);
      } catch (_) {
        copied = false;
      }
    }
    showToast(copied ? "COPIED // sandanimne01@gmail.com" : "EMAIL // sandanimne01@gmail.com");
    if (sourceBtn) {
      const span = sourceBtn.querySelector("span") || sourceBtn;
      const iconEl = sourceBtn.querySelector("svg.dyn-icon");
      const original = span.textContent;
      sourceBtn.classList.add("copied");
      span.textContent = "Copied";
      if (iconEl) setDynamicIcon(iconEl, "ic-check", "icon-check");
      setTimeout(() => {
        sourceBtn.classList.remove("copied");
        span.textContent = original;
        if (iconEl) setDynamicIcon(iconEl, "ic-copy", "icon-copy");
      }, 2000);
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
        "Software Engineering undergraduate building fast, reliable software and connected hardware—from private offline voice AI and secure AI business controls to real-time cloud platforms and modern web applications.",
      signals: [
        "<strong>Quantum-safe networking</strong> in Rust (v3.0 GA)",
        "<strong>7+ live web &amp; cloud products</strong> you can test now",
        "<strong>100% offline Sinhala voice AI</strong> with zero cloud fees",
      ],
      ctaLabel: "Inspect live proof lab ↗",
      ctaHref: "#proof",
      proofTab: "hyperii",
      projectIndex: 0,
      toast: "VIEW // ALL DISCIPLINES",
    },
    client: {
      subtitle:
        "I take software products from early concept to live launch—delivering fast web apps, secure business APIs, Android tools, and smart hardware with clear milestones and replies within 24 hours.",
      signals: [
        "<strong>7+ live deployments</strong> ready to preview in-page",
        "<strong>End-to-end delivery</strong> from design to cloud launch",
        "<strong>Direct response &lt; 24h IST</strong> via form or email",
      ],
      ctaLabel: "Start your project ↓",
      ctaHref: "#contact",
      proofTab: "agentgate",
      projectIndex: 1,
      toast: "VIEW // CLIENTS & FOUNDERS",
    },
    tech: {
      subtitle:
        "Systems-focused engineer comfortable across the full stack—from 12-crate post-quantum Rust and C++20 desktop plugins to Dual-Core ESP32 hardware, Spring Cloud microservices, and OIDC/JWKS security gateways.",
      signals: [
        "<strong>SLSA Level 3 CI</strong> &amp; 12-crate Rust workspace on crates.io",
        "<strong>IEEEXtreme 20.0</strong> global score 1,111.73 pts (IEEE · CSSL)",
        "<strong>Quad-Protocol</strong> REST, GraphQL, gRPC &amp; SOAP backends",
      ],
      ctaLabel: "Run live architecture traces ↗",
      ctaHref: "#proof",
      proofTab: "hyperii",
      projectIndex: 0,
      toast: "VIEW // TECH LEADS & CTOS",
    },
    research: {
      subtitle:
        "Connecting applied computer science with real-world products—spanning offline Whisper+LoRA speech compression, neural equation discovery, human password security modeling, and a 322-participant statistical study.",
      signals: [
        "<strong>90.5 MB offline speech AI</strong> (0.00% test error)",
        "<strong>32-page NIBM study</strong> (N = 322, R² = 0.518, p &lt; 0.001)",
        "<strong>CSx-PEDIA</strong> independent security research portal",
      ],
      ctaLabel: "Explore CSx-PEDIA research ↗",
      ctaHref: "#research",
      proofTab: "asr",
      projectIndex: 2,
      toast: "VIEW // RESEARCH & R&D",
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
        const ctaLabelEl = document.getElementById("hero-cta-label");
        const ctaIconEl = document.getElementById("hero-cta-icon");
        if (ctaLabelEl) ctaLabelEl.textContent = profile.ctaLabel;
        else heroPrimaryCta.textContent = profile.ctaLabel;
        if (ctaIconEl) {
          const iconMap = {
            all: ["ic-flask", "icon-flask"],
            client: ["ic-send", "icon-send"],
            tech: ["ic-shield", "icon-shield"],
            research: ["ic-orbit", "icon-orbit"],
          };
          const [sym, cls] = iconMap[lensKey] || iconMap.all;
          setDynamicIcon(ctaIconEl, sym, cls);
        }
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
      msg: "STEP 01 // Browser SDK packages the message cleanly with zero extra memory copies.",
    },
    {
      cx: 283,
      offset: 591,
      msg: "STEP 02 // Quantum-safe key lock established (hybrid ML-KEM-768 + X25519).",
    },
    {
      cx: 480,
      offset: 394,
      msg: "STEP 03 // Payload sealed with tamper-proof encryption (ChaCha20-Poly1305).",
    },
    {
      cx: 677,
      offset: 197,
      msg: "STEP 04 // Duplicate & replayed packets rejected automatically (BLAKE3 check).",
    },
    {
      cx: 874,
      offset: 0,
      msg: "VERIFIED // Permissions confirmed & untrusted AI data isolated safely (SLSA L3).",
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
      "Identity Verified",
      "Signature Valid",
      "Permission Granted",
      "Within Usage Limit",
      "Approved & Logged",
    ];
    const blockVerdicts = [
      "Identity Present",
      "Signature Valid",
      "Blocked · Overreach",
      "Stopped Automatically",
      "Quarantined & Logged",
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
        "APPROVED // Verified AI request cleared all 5 safety checks and was recorded in the audit log.";
      agentStatus.classList.add("status-ok");
    } else {
      agentStatus.textContent =
        "BLOCKED // Unauthorized AI permission attempt was stopped automatically before touching business systems.";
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
      const bgPatternIcon = document.getElementById("bg-pattern-icon");
      const modeIcons = [
        ["ic-orbit", "icon-orbit"],
        ["ic-grid", "icon-grid"],
        ["ic-flux", "icon-flux"],
      ];
      bgPatternBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        patternModeIdx = (patternModeIdx + 1) % PATTERN_MODES.length;
        const mode = PATTERN_MODES[patternModeIdx];
        if (bgPatternLabel) bgPatternLabel.textContent = mode.label;
        if (bgPatternIcon) {
          const [sym, cls] = modeIcons[patternModeIdx] || modeIcons[0];
          setDynamicIcon(bgPatternIcon, sym, cls);
        }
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

    // Logical Jagged Electric Micro-Lightning Arc Helper
    let lastAmbientSparkTs = 0;
    let ambientSpark = null;

    function drawElectricArc(x1, y1, x2, y2, alpha, isLight) {
      const segments = 5;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) return;
      const nx = -dy / dist;
      const ny = dx / dist;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      for (let s = 1; s < segments; s++) {
        const frac = s / segments;
        const jitter = (Math.random() - 0.5) * Math.min(18, dist * 0.16);
        ctx.lineTo(x1 + dx * frac + nx * jitter, y1 + dy * frac + ny * jitter);
      }
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = isLight
        ? `rgba(8, 145, 178, ${alpha})`
        : `rgba(125, 249, 255, ${alpha})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Core hot white plasma filament
      ctx.strokeStyle = isLight
        ? `rgba(109, 40, 217, ${alpha * 0.65})`
        : `rgba(255, 255, 255, ${alpha * 0.85})`;
      ctx.lineWidth = 0.55;
      ctx.stroke();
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

      // Live glowing constellation triangulation + occasional electric arc around pointer
      if (nearPointer.length > 1) {
        for (let i = 0; i < nearPointer.length; i++) {
          const a = nearPointer[i];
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

        // Crisp electric arc discharge on rapid pointer motion
        const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
        if (!prefersReducedMotion && pointerSpeed > 7 && nearPointer.length >= 2) {
          drawElectricArc(
            pointer.x,
            pointer.y,
            nearPointer[0].x,
            nearPointer[0].y,
            Math.min(0.75, pointerSpeed * 0.04),
            isLight
          );
        }
      }

      // Periodic subtle ambient electric spark between two nearby particles
      const nowMs = performance.now();
      if (!prefersReducedMotion && nowMs - lastAmbientSparkTs > 3200 && vortexParticles.length > 8) {
        lastAmbientSparkTs = nowMs;
        const idxA = Math.floor(Math.random() * vortexParticles.length);
        const pA = vortexParticles[idxA];
        let bestB = null;
        let bestD = 190;
        for (let k = 0; k < vortexParticles.length; k++) {
          if (k === idxA) continue;
          const d = Math.hypot(vortexParticles[k].x - pA.x, vortexParticles[k].y - pA.y);
          if (d > 48 && d < bestD) {
            bestD = d;
            bestB = vortexParticles[k];
          }
        }
        if (bestB) {
          ambientSpark = { a: pA, b: bestB, start: nowMs, life: 240 };
        }
      }
      if (ambientSpark) {
        const age = nowMs - ambientSpark.start;
        if (age < ambientSpark.life) {
          const flashAlpha = (1 - age / ambientSpark.life) * 0.72;
          drawElectricArc(
            ambientSpark.a.x,
            ambientSpark.a.y,
            ambientSpark.b.x,
            ambientSpark.b.y,
            flashAlpha,
            isLight
          );
        } else {
          ambientSpark = null;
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
