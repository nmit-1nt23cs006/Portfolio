/* =========================================================
   Abhinav Gupta — Portfolio interactions
   ========================================================= */

(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const $ = (selector, scope = doc) => scope.querySelector(selector);
  const $$ = (selector, scope = doc) => [...scope.querySelectorAll(selector)];

  root.classList.replace("no-js", "js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ---------- Footer year ---------- */

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header state + scroll progress ---------- */

  const header = $("#siteHeader");
  const progressBar = $("#progressBar");

  const onScroll = () => {
    const scrollTop = window.scrollY || root.scrollTop;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 28);

    if (progressBar) {
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(scrollTop / max, 1) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */

  const toggle = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");
  const nav = $(".nav");

  const closeMenu = () => {
    if (!toggle || !mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    doc.body.classList.remove("menu-open");
  };

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      doc.body.classList.toggle("menu-open", isOpen);
    });

    $$("a", mobileMenu).forEach((link) =>
      link.addEventListener("click", closeMenu)
    );

    doc.addEventListener("click", (event) => {
      if (!mobileMenu.classList.contains("is-open")) return;
      if (nav && !nav.contains(event.target)) closeMenu();
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
      if (event.matches) closeMenu();
    });
  }

  /* ---------- Stagger delays ---------- */

  $$(".stagger").forEach((group) => {
    $$(".reveal", group).forEach((el, index) => {
      if (!el.style.getPropertyValue("--delay")) {
        el.style.setProperty("--delay", `${Math.min(index * 80, 320)}ms`);
      }
    });
  });

  /* ---------- Scroll reveal ---------- */

  const revealEls = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Active nav link ---------- */

  const navLinks = $$(".nav-links a");
  const sections = navLinks
    .map((link) => $(link.getAttribute("href")))
    .filter(Boolean);

  if (navLinks.length && sections.length) {
    let ticking = false;

    const updateActiveLink = () => {
      const marker = window.innerHeight * 0.35;
      let activeId = "";

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) activeId = section.id;
      });

      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${activeId}`
        );
      });

      ticking = false;
    };

    const requestActiveUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActiveLink);
    };

    window.addEventListener("scroll", requestActiveUpdate, { passive: true });
    window.addEventListener("resize", requestActiveUpdate, { passive: true });
    updateActiveLink();
  }

  /* ---------- Stat counters ---------- */

  const counters = $$("[data-count]");
  const statsBar = $(".stats-bar");

  const runCounter = (el) => {
    const target = Number(el.dataset.count || 0);
    const decimals = Number(el.dataset.decimals || 0);

    if (reduceMotion.matches) {
      el.textContent = target.toFixed(decimals);
      return;
    }

    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      let started = false;
      const counterObserver = new IntersectionObserver(
        (entries) => {
          if (started) return;
          if (entries.some((entry) => entry.isIntersecting)) {
            started = true;
            counters.forEach(runCounter);
            counterObserver.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      counterObserver.observe(statsBar || counters[0].closest("section") || counters[0]);
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------- Card spotlight ---------- */

  if (finePointer.matches) {
    $$(".spotlight").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ---------- Terminal tilt ---------- */

  const tiltCard = $("#tiltCard");
  const heroVisual = $(".hero-visual");

  if (tiltCard && heroVisual && finePointer.matches && !reduceMotion.matches) {
    const MAX_TILT = 5;

    heroVisual.addEventListener("pointermove", (event) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.setProperty("--ry", `${(x * MAX_TILT * 2).toFixed(2)}deg`);
      tiltCard.style.setProperty("--rx", `${(-y * MAX_TILT * 2).toFixed(2)}deg`);
    });

    heroVisual.addEventListener("pointerleave", () => {
      tiltCard.style.setProperty("--ry", "0deg");
      tiltCard.style.setProperty("--rx", "0deg");
    });
  }

  /* ---------- Hero parallax ---------- */

  const hero = $(".hero");
  const heroScene = $(".hero-scene");

  if (hero && heroScene && finePointer.matches && !reduceMotion.matches) {
    hero.addEventListener("pointermove", (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      heroScene.style.transform = `translate3d(${(x * 20).toFixed(1)}px, ${(y * 16).toFixed(1)}px, 0)`;
    });

    hero.addEventListener("pointerleave", () => {
      heroScene.style.transform = "translate3d(0, 0, 0)";
    });
  }

  /* ---------- Cursor glow ---------- */

  const glow = $(".cursor-glow");

  if (glow && finePointer.matches && !reduceMotion.matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!active) {
          active = true;
          currentX = targetX;
          currentY = targetY;
          glow.classList.add("is-on");
        }
      },
      { passive: true }
    );

    const renderGlow = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      glow.style.transform = `translate3d(${currentX - 310}px, ${currentY - 310}px, 0)`;
      requestAnimationFrame(renderGlow);
    };

    requestAnimationFrame(renderGlow);

    doc.addEventListener("mouseleave", () => glow.classList.remove("is-on"));
    doc.addEventListener("mouseenter", () => {
      if (active) glow.classList.add("is-on");
    });
  }

  /* ---------- Smooth scroll fallback for older browsers ---------- */

  if (!("scrollBehavior" in root.style)) {
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = $(id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView();
        history.replaceState(null, "", id);
      });
    });
  }
})();
