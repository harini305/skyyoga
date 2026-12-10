"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HERO } from "../content";
import Img, { loadDeferred } from "./Img";

gsap.registerPlugin(useGSAP);

const ALTS = [
  "Students meditating in the open bamboo yoga shala at SKY, facing the jungle",
  "Students in white at a Balinese fire ceremony in the eco-village garden",
  "A yoga class seated in a circle inside the bamboo shala",
  "A thatched bamboo villa with its pool in the SKY eco-village",
];

export default function Hero() {
  const root = useRef(null);
  const loops = useRef([]);
  // Slides after the first are not needed for the first paint: fetch them once the page has loaded.
  useEffect(() => {
    const go = () => loadDeferred(root.current);
    if (document.readyState === "complete") go();
    else { window.addEventListener("load", go, { once: true }); return () => window.removeEventListener("load", go); }
  }, []);
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    const next = !paused;
    setPaused(next);
    loops.current.forEach((t) => (next ? t.pause() : t.resume()));
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const frame = root.current.querySelector(".hero-zoom");
      const imgs = gsap.utils.toArray(".hero-img", root.current);
      // Opening shutter: the photo opens from a sun disc.
      gsap.fromTo(".hero-frame", { clipPath: "circle(9% at 68% 46%)" }, {
        clipPath: "circle(120% at 68% 46%)", duration: 1.3, ease: "power3.inOut",
        onComplete: () => gsap.set(".hero-frame", { clearProps: "clipPath" }),
      });
      gsap.from(".hero-line", { y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.45 });
      gsap.from(".hero-facts > *", { y: 18, opacity: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", delay: 0.8 });
      // One zoom wrapper for every frame (never per image), opacity-only crossfades.
      const zoom = gsap.fromTo(frame, { scale: 1 }, { scale: 1.035, duration: 9, ease: "sine.inOut", repeat: -1, yoyo: true, force3D: true });
      // Each image fades in over the one below it (DOM order); the last fades out to reveal the first.
      gsap.set(imgs.slice(1), { opacity: 0 });
      const tl = gsap.timeline({ repeat: -1 });
      const n = imgs.length;
      for (let i = 1; i < n; i++) {
        tl.to(imgs[i], { opacity: 1, duration: 1.6, ease: "sine.inOut" }, i * 6 - 1);
        tl.set(imgs[i - 1], { opacity: 0 }, i * 6 + 0.7);
      }
      tl.set(imgs[0], { opacity: 1 }, n * 6 - 1);
      tl.to(imgs[n - 1], { opacity: 0, duration: 1.6, ease: "sine.inOut" }, n * 6 - 1);
      tl.to({}, { duration: 0.1 }, n * 6 + 0.7);
      loops.current = [zoom, tl];
      // Off screen there is nothing to watch: stop both loops until the hero is back in view.
      const io = new IntersectionObserver(([e]) => {
        if (root.current?.dataset.paused === "true") return;
        loops.current.forEach((t) => (e.isIntersecting ? t.resume() : t.pause()));
      });
      io.observe(root.current);
      // Depth on desktop: the photo drifts against the pointer, the copy follows it slightly.
      let off = () => {};
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const fx = gsap.quickTo(".hero-frame", "x", { duration: 1.2, ease: "power3.out" });
        const fy = gsap.quickTo(".hero-frame", "y", { duration: 1.2, ease: "power3.out" });
        const cx = gsap.quickTo(".hero-content", "x", { duration: 1.2, ease: "power3.out" });
        const cy = gsap.quickTo(".hero-content", "y", { duration: 1.2, ease: "power3.out" });
        const move = (e) => {
          const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
          fx(nx * -22); fy(ny * -16); cx(nx * 10); cy(ny * 6);
        };
        const el = root.current;
        el.addEventListener("pointermove", move);
        off = () => el.removeEventListener("pointermove", move);
      }
      return () => { io.disconnect(); off(); loops.current = []; };
    });
  }, { scope: root });

  return (
    <section id="home" className="hero" ref={root} data-paused={paused} aria-label="Introduction">
      <div className="hero-frame">
        <div className="hero-zoom">
          {HERO.images.map((name, i) => (
            <Img key={name} name={name} alt={ALTS[i]} priority={i === 0} defer={i > 0} sizes="100vw" className={`hero-img${i === 0 ? " is-first" : ""}`} />
          ))}
        </div>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-line">The Most Authentic</span>{" "}
          <span className="hero-line">Yoga Teacher Training</span>{" "}
          <span className="hero-line">in Bali</span>
        </h1>
        <p className="hero-lead hero-line">{HERO.lead}</p>
        <div className="hero-actions hero-line">
          <a className="btn btn-sun" href="#book">See 2027 dates</a>
          <a className="btn btn-ghost-light" href="#trainings">Explore the trainings</a>
        </div>
      </div>
      <div className="hero-bottom">
      <button type="button" className="hero-pause" onClick={toggle} aria-pressed={paused} aria-label={paused ? "Play the photo slideshow" : "Pause the photo slideshow"}>
        <span className={paused ? "play" : "bars"} aria-hidden="true" />
      </button>
      <ul className="hero-facts">
        {HERO.facts.map((f) => (
          <li key={f.label}>
            <a href={f.href}>
              <span><b>{f.label}</b><small>{f.note}</small></span>
            </a>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
