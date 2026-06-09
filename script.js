/* =========================================================
   PULSE — interactions, powered by GSAP + ScrollTrigger
   (GSAP is 100% free, including ScrollTrigger.)

   Structure:
     1. Vanilla UI  — sticky nav, mobile menu, language pill
     2. Fallback    — if GSAP is unavailable / reduced-motion,
                      reveal everything and finish counters
     3. GSAP layer  — hero intro timeline, floating-card motion +
                      mouse & scroll parallax, scroll reveals,
                      headline char-reveal, animated counters,
                      hide-nav-on-scroll-down
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  const html = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     1. VANILLA UI (no animation library needed)
     ============================================================ */

  /* sticky nav shadow */
  const nav = document.getElementById("nav");
  const setScrolled = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", setScrolled, { passive: true });
  setScrolled();

  /* mobile menu */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  const toggleMenu = (open) => {
    const isOpen = open ?? !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", isOpen);
    burger.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleMenu());
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => toggleMenu(false))
  );

  /* language pill (decorative cycle) */
  const lang = document.querySelector(".lang");
  if (lang) {
    const langs = ["EN", "ES", "FR"];
    let li = 0;
    lang.addEventListener("click", () => {
      li = (li + 1) % langs.length;
      lang.textContent = langs[li];
    });
  }

  /* counter formatting helpers */
  const decimalsOf = (s) => (s.split(".")[1] || "").length;
  const finishCounter = (el) => {
    const end = parseFloat(el.dataset.count);
    el.textContent = end.toFixed(decimalsOf(el.dataset.count)) + (el.dataset.suffix || "");
  };

  /* ============================================================
     2. FALLBACK — GSAP missing or user prefers reduced motion
     ============================================================ */
  if (!window.gsap || reduceMotion) {
    document.querySelectorAll(".reveal, .reveal-up").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    document.querySelectorAll(".stat__num").forEach(finishCounter);
    return;
  }

  /* ============================================================
     3. GSAP ANIMATION LAYER
     ============================================================ */
  html.classList.add("gsap");
  gsap.registerPlugin(ScrollTrigger);

  /* ---- tiny text splitter: wrap each character in a span ---- */
  function splitChars(el) {
    const text = el.textContent;
    el.textContent = "";
    const frag = document.createDocumentFragment();
    for (const ch of text) {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = ch === " " ? " " : ch;
      frag.appendChild(span);
    }
    el.appendChild(frag);
    return Array.from(el.querySelectorAll(".char"));
  }

  /* ---------- HERO INTRO TIMELINE ---------- */
  const titleLines = gsap.utils.toArray(".hero__title span");
  titleLines.forEach((line) => splitChars(line));
  const cards = gsap.utils.toArray(".float-card");

  // initial states
  gsap.set([".hero__eyebrow", ".hero__sub", ".hero__cta .btn"], { autoAlpha: 0, y: 22 });
  gsap.set(".scroll-hint", { autoAlpha: 0 });
  // the title line wrappers carry the .reveal class (opacity:0) — the char
  // tweens drive the reveal, so make the wrappers themselves visible.
  gsap.set(titleLines, { autoAlpha: 1 });
  gsap.set(".hero__title .char", { yPercent: 120, autoAlpha: 0 });
  cards.forEach((c) => {
    gsap.set(c, {
      rotation: parseFloat(c.dataset.rot || 0),
      autoAlpha: 0,
      scale: 0.8,
      y: 44,
      transformOrigin: "50% 50%",
    });
  });

  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro
    .to(".hero__eyebrow", { autoAlpha: 1, y: 0, duration: 0.6 }, 0.1)
    .add(() => {}, 0.2);

  titleLines.forEach((line, i) => {
    intro.to(
      line.querySelectorAll(".char"),
      { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.028, ease: "power4.out" },
      0.22 + i * 0.13
    );
  });

  intro
    .to(".hero__sub", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.7)
    .to(".hero__cta .btn", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0.82)
    .to(
      cards,
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.5)" },
      0.5
    )
    .to(".scroll-hint", { autoAlpha: 1, duration: 0.6 }, 1.2);

  /* ---------- FLOATING CARDS: ambient drift ---------- */
  // y (drift), rotation (sway), x (mouse), scale (hover), yPercent (scroll)
  // are independent GSAP transform channels, so none of these fight.
  cards.forEach((c, i) => {
    gsap.to(c, {
      y: "-=16",
      duration: 2.6 + i * 0.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 2 + i * 0.12,
    });
    gsap.to(c, {
      rotation: "+=3",
      duration: 3.4 + i * 0.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 2,
    });
  });

  /* ---------- FLOATING CARDS: mouse parallax + hover ---------- */
  if (window.matchMedia("(pointer: fine)").matches) {
    const xTo = cards.map((c) => gsap.quickTo(c, "x", { duration: 0.8, ease: "power3" }));
    window.addEventListener(
      "mousemove",
      (e) => {
        const dx = e.clientX / window.innerWidth - 0.5;
        cards.forEach((_, i) => xTo[i](dx * (24 + i * 16)));
      },
      { passive: true }
    );
  }
  cards.forEach((c) => {
    c.addEventListener("mouseenter", () =>
      gsap.to(c, { scale: 1.06, duration: 0.3, ease: "power2.out", overwrite: "auto" })
    );
    c.addEventListener("mouseleave", () =>
      gsap.to(c, { scale: 1, duration: 0.4, ease: "power2.out", overwrite: "auto" })
    );
  });

  /* ---------- FLOATING CARDS: scroll parallax (depth) ---------- */
  cards.forEach((c, i) => {
    gsap.to(c, {
      yPercent: (i % 2 ? -1 : 1) * (40 + i * 12),
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  });

  /* ---------- SECTION SCROLL REVEALS ---------- */
  gsap.set(".reveal-up", { y: 38, autoAlpha: 0 });
  ScrollTrigger.batch(".reveal-up", {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        overwrite: true,
      }),
  });

  /* ---------- SECTION TITLE: subtle line lift ---------- */
  gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.from(title, {
      yPercent: 18,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: title, start: "top 85%", once: true },
    });
  });

  /* ---------- ANIMATED COUNTERS ---------- */
  gsap.utils.toArray(".stat__num").forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const dec = decimalsOf(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => (el.textContent = obj.v.toFixed(dec) + suffix),
      onComplete: () => (el.textContent = end.toFixed(dec) + suffix),
    });
  });

  /* ---------- HIDE NAV ON SCROLL DOWN, SHOW ON SCROLL UP ---------- */
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const hide = self.direction === 1 && self.scroll() > 340 && !menu.classList.contains("is-open");
      nav.classList.toggle("nav--hidden", hide);
    },
  });

  /* recalc once everything (fonts, layout) settles */
  window.addEventListener("load", () => ScrollTrigger.refresh());
});
