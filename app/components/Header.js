"use client";
import { useEffect, useState } from "react";
import { NAV } from "../content";
import Img from "./Img";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Hide the header while the footer is on screen.
    const footer = document.querySelector(".site-footer");
    const fo = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0 });
    if (footer) fo.observe(footer);

    // Mark the section in view.
    const secs = [...document.querySelectorAll("main > section[id]")];
    const so = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secs.forEach((s) => so.observe(s));
    return () => { window.removeEventListener("scroll", onScroll); fo.disconnect(); so.disconnect(); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${solid || open ? " is-solid" : ""}${hidden && !open ? " is-hidden" : ""}`}>
      <a className="brand" href="#home" aria-label="SKY Yoga & Meditation, back to top" onClick={() => setOpen(false)}>
        <Img name="logo" alt="" sizes="48px" priority />
      </a>
      <nav className="main-nav" aria-label="Main">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className={active === n.href ? "is-active" : ""} aria-current={active === n.href ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-sun header-cta" href="#book">Book 2027</a>
      <button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
        <span /><span />
      </button>
      <span className="scroll-progress" aria-hidden="true" />
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} hidden={!open}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a className="btn btn-sun" href="#book" onClick={() => setOpen(false)}>Book 2027</a>
      </div>
    </header>
  );
}
