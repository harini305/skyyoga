"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Global motion layer.
// html.js hides [data-reveal] / [data-clip] until this runs; layout.js adds .no-motion after 2.5s as a failsafe.
export default function Motion() {
  useEffect(() => {
    const html = document.documentElement;
    const mm = gsap.matchMedia();
    const cleanups = [];

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Section headings rise word by word from behind a mask.
      gsap.utils.toArray(".sec h2[data-reveal]").forEach((el) => {
        gsap.set(el, { opacity: 1 });
        SplitText.create(el, {
          type: "words", mask: "words", autoSplit: true,
          onSplit: (self) => gsap.from(self.words, {
            yPercent: 110, duration: 0.9, stagger: 0.06, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }),
        });
      });
      gsap.utils.toArray("[data-reveal]:not(h2)").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 18 }, {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      // Photos open from a sun disc.
      gsap.utils.toArray("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "circle(14% at 50% 50%)" }, {
          clipPath: "circle(75% at 50% 50%)", duration: 1.1, ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          // keep an explicit "none": clearing would hand control back to the stylesheet's hidden 14% state
          onComplete: () => gsap.set(el, { clipPath: "none" }),
        });
      });
      // Lists and grids arrive in a quick cascade.
      gsap.utils.toArray("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          opacity: 0, y: 16, duration: 0.6, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      // Words of a statement light up in reading order.
      gsap.utils.toArray("[data-words]").forEach((el) => {
        SplitText.create(el, {
          type: "words", autoSplit: true,
          onSplit: (self) => gsap.from(self.words, {
            opacity: 0.12, duration: 0.4, stagger: 0.014, ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }),
        });
      });
      // Depth: layers drift at their own speed while the section passes. Neutral when the section is in place.
      gsap.utils.toArray("[data-speed]").forEach((el) => {
        const s = parseFloat(el.dataset.speed) || 0.2;
        const sec = el.closest("section") || el;
        gsap.fromTo(el, { y: -s * 100 }, {
          y: s * 100, ease: "none",
          scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      // Reading progress along the bottom of the header.
      gsap.fromTo(".scroll-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    });

    // Pointer-only niceties: magnetic buttons, tilting cards, the rail cursor.
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const on = (el, type, fn) => { el.addEventListener(type, fn); cleanups.push(() => el.removeEventListener(type, fn)); };

      gsap.utils.toArray(".btn-sun, .btn-ink, .hero-pause").forEach((btn) => {
        const x = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
        const y = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });
        on(btn, "pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.22);
          y((e.clientY - r.top - r.height / 2) * 0.3);
        });
        on(btn, "pointerleave", () => { x(0); y(0); gsap.to(btn, { scale: 1, duration: 0.2 }); });
        // inline transforms override the CSS :active scale, so press feedback lives here too
        on(btn, "pointerdown", () => gsap.to(btn, { scale: 0.96, duration: 0.12, ease: "power2.out" }));
        on(btn, "pointerup", () => gsap.to(btn, { scale: 1, duration: 0.25, ease: "back.out(3)" }));
      });

      gsap.utils.toArray(".feature-video, .video-card, .review-card").forEach((card) => {
        gsap.set(card, { transformPerspective: 800 });
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
        on(card, "pointermove", (e) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx(((e.clientY - r.top) / r.height - 0.5) * -10);
        });
        on(card, "pointerleave", () => { rx(0); ry(0); });
      });

      const cursor = document.querySelector(".drag-cursor");
      const rail = document.querySelector(".rail");
      if (cursor && rail) {
        gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0 });
        const cx = gsap.quickTo(cursor, "x", { duration: 0.25, ease: "power3.out" });
        const cy = gsap.quickTo(cursor, "y", { duration: 0.25, ease: "power3.out" });
        on(rail, "pointerenter", () => gsap.to(cursor, { scale: 1, duration: 0.25, ease: "power3.out", overwrite: "auto" }));
        on(rail, "pointerleave", () => gsap.to(cursor, { scale: 0, duration: 0.2, ease: "power2.in", overwrite: "auto" }));
        on(rail, "pointermove", (e) => {
          cx(e.clientX); cy(e.clientY);
          const label = e.target.closest(".video-card") ? "Play" : e.target.closest("button, a") ? "Open" : "Drag";
          if (cursor.textContent !== label) cursor.textContent = label;
        });
        on(rail, "pointerdown", () => gsap.to(cursor, { scale: 0.8, duration: 0.15 }));
        on(rail, "pointerup", () => gsap.to(cursor, { scale: 1, duration: 0.2 }));
      }
    });

    html.classList.add("motion-ready");
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { cleanups.forEach((f) => f()); mm.revert(); window.removeEventListener("load", refresh); };
  }, []);
  return null;
}
