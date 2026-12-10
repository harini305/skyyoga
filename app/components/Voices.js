"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { VIDEOS, REVIEWS } from "../content";
import Img from "./Img";
import { openVideo } from "./events";

const Stars = () => (
  <span className="stars" role="img" aria-label="5 out of 5 stars on Google">
    {[0, 1, 2, 3, 4].map((k) => <span key={k} className="star" />)}
  </span>
);

function ReviewCard({ r }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 150;
  return (
    <article className="review-card">
      <Stars />
      <p className={open || !long ? "" : "clamp"}>{r.text}</p>
      <footer>
        <b>{r.name}</b><small>Google review, {r.date}</small>
        {long && <button className="link-btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>{open ? "Show less" : "Read more"}</button>}
      </footer>
    </article>
  );
}

export default function Voices() {
  const rail = useRef(null);
  const drag = useRef(null);
  const [feature, ...more] = VIDEOS;
  const [quote, ...reviews] = REVIEWS;

  // Mouse drag for the rail (touch and trackpads scroll natively).
  const onDown = (e) => {
    if (e.pointerType !== "mouse") return;
    gsap.killTweensOf(rail.current);
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false, vx: 0, lx: e.clientX, lt: performance.now() };
    rail.current.classList.add("is-dragging");
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    rail.current.scrollLeft = d.left - dx;
    const now = performance.now();
    if (now > d.lt) { d.vx = (e.clientX - d.lx) / (now - d.lt); d.lx = e.clientX; d.lt = now; }
  };
  const onUp = () => {
    const d = drag.current;
    rail.current?.classList.remove("is-dragging");
    // Let go with speed and the rail glides on, easing to a stop.
    if (d?.moved && Math.abs(d.vx) > 0.1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const el = rail.current;
      el.classList.add("is-gliding");
      gsap.to(el, { scrollLeft: el.scrollLeft - d.vx * 380, duration: 0.9, ease: "power3.out", onComplete: () => el.classList.remove("is-gliding"), onInterrupt: () => el.classList.remove("is-gliding") });
    }
    setTimeout(() => (drag.current = null), 0);
  };
  const guard = (fn) => (e) => { if (drag.current?.moved) { e.preventDefault(); return; } fn(); };

  // Mix videos and written reviews in one rail.
  const items = [];
  const maxLen = Math.max(more.length, reviews.length);
  for (let k = 0; k < maxLen; k++) {
    if (reviews[k]) items.push({ type: "review", r: reviews[k] });
    if (more[k]) items.push({ type: "video", v: more[k] });
  }

  const play = (v) => openVideo({ kind: "yt", id: v.id, title: v.title, vertical: true });

  return (
    <section id="voices" className="sec voices fit" aria-labelledby="voices-title">
      <button className="feature-video" onClick={() => play(feature)} data-clip>
        <Img name={feature.img} alt="" sizes="360px" />
        <span className="feature-shade" aria-hidden="true" />
        <span className="play-disc" aria-hidden="true" />
        <span className="feature-title">{feature.title}</span>
        <span className="sr-only">Play video</span>
      </button>

      <div className="voices-main">
        <div className="quote-row">
          <div className="quote">
            <h2 id="voices-title" data-reveal>What our students say</h2>
            <blockquote>
              <p data-words>“{quote.text}”</p>
              <footer><Stars /><span><b>{quote.name}</b> Google review, {quote.date}</span></footer>
            </blockquote>
          </div>
          <div className="quote-photo" data-speed="0.25">
            <Img name="graduation" alt="A SKY student receiving their certificate at graduation" sizes="240px" />
          </div>
        </div>

        <div className="rail" ref={rail} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp} tabIndex={0} aria-label="Student videos and reviews, scroll sideways" data-stagger>
          {items.map((it) =>
            it.type === "review" ? (
              <ReviewCard key={it.r.name} r={it.r} />
            ) : (
              <button key={it.v.id} className="video-card" onClick={guard(() => play(it.v))}>
                <Img name={it.v.img} alt="" sizes="180px" />
                <span className="play-disc sm" aria-hidden="true" />
                <span className="video-title">{it.v.title}</span>
              </button>
            )
          )}
        </div>
      </div>
      <div className="drag-cursor" aria-hidden="true">Drag</div>
    </section>
  );
}
