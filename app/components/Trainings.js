"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { COURSES, CONTACT } from "../content";
import Img from "./Img";
import CountUp from "./CountUp";
import { prefillBooking } from "./events";

const eur = (n) => "€" + n.toLocaleString("en-US");

export default function Trainings() {
  const [idx, setIdx] = useState(0);
  const [view, setView] = useState(0); // short screens show one of the two side lists at a time
  const root = useRef(null);
  const tabs = useRef([]);
  const ink = useRef(null);
  const c = COURSES[idx];

  const { contextSafe } = useGSAP({ scope: root });
  const select = contextSafe((i, focus) => {
    if (i === idx) return;
    setIdx(i);
    if (focus) tabs.current[i]?.focus();
    requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".tp-body > *", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, stagger: 0.04, ease: "power2.out", overwrite: true });
      gsap.fromTo(".tp-media .sun-inset", { scale: 0.5, rotation: -40, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.7, ease: "back.out(1.6)", overwrite: "auto" });
      gsap.fromTo(".tp-media .sun-img", { clipPath: "circle(30% at 50% 50%)" }, { clipPath: "circle(71% at 50% 50%)", duration: 0.6, ease: "power3.out", overwrite: true, clearProps: "clipPath" });
    });
  });

  // One indicator slides under the active tab.
  const moveInk = (animate) => {
    const b = tabs.current[idx];
    if (!b || !ink.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(ink.current, { x: b.offsetLeft + 18, scaleX: b.offsetWidth - 36, duration: animate && !reduce ? 0.45 : 0, ease: "power3.inOut", overwrite: true });
  };
  useLayoutEffect(() => moveInk(true), [idx]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const f = () => moveInk(false);
    window.addEventListener("resize", f);
    document.fonts?.ready.then(f);
    return () => window.removeEventListener("resize", f);
  }, [idx]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e) => {
    const n = COURSES.length;
    if (e.key === "ArrowRight") { e.preventDefault(); select((idx + 1) % n, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); select((idx - 1 + n) % n, true); }
    if (e.key === "Home") { e.preventDefault(); select(0, true); }
    if (e.key === "End") { e.preventDefault(); select(n - 1, true); }
  };

  const classes = CONTACT.whatsapp.find((w) => w.topic === "Daily Classes");

  return (
    <section id="trainings" className="sec trainings fit" ref={root} aria-labelledby="trainings-title">
      <div className="split-head" data-reveal>
        <h2 id="trainings-title">Six ways to study with SKY</h2>
        <p>
          Our courses are grounded in holistic and authentic knowledge from traditional Yoga texts, inspired by Indian Yoga Universities.
          If you are looking for a simple fitness-focus course or a “Yoga holiday”, please do not apply.
        </p>
      </div>

      <div className="tabs" role="tablist" aria-label="Courses" onKeyDown={onKey}>
        <span className="tab-ink" ref={ink} aria-hidden="true" />
        {COURSES.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => (tabs.current[i] = el)}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === idx}
            aria-controls="course-panel"
            tabIndex={i === idx ? 0 : -1}
            className={i === idx ? "is-active" : ""}
            onClick={() => select(i)}
          >
            {t.tab}
          </button>
        ))}
      </div>

      <div className="tp" id="course-panel" role="tabpanel" aria-labelledby={`tab-${c.id}`}>
        <div className="tp-media">
          <div className="sun sun-lg" data-clip>
            <div className="sun-img"><Img name={c.img} alt={`${c.name} at SKY Yoga & Meditation`} sizes="(min-width: 1024px) 40vw, 90vw" /></div>
          </div>
          <div className="sun sun-inset" data-speed="-0.35">
            <div className="sun-img"><Img name={c.inset} alt="" sizes="200px" /></div>
          </div>
        </div>

        <div className="tp-body">
          <div className="tp-main">
            <h3>{c.name}</h3>
            <p className="tp-meta">{c.meta}</p>
            <p className="tp-overview">{c.overview}</p>
            <div className="tp-price">
              {c.price ? (
                <p>
                  <span className="from">From</span> <strong><CountUp value={c.price.from} format={eur} /></strong>
                  {c.price.early && <span className="early"> or {eur(c.price.early)} early bird</span>}
                  <small>{c.price.note}</small>
                </p>
              ) : c.id === "daily" ? (
                <p><strong>From 150,000 IDR</strong><small>No booking needed. WhatsApp {classes.number}</small></p>
              ) : (
                <p><strong className="ask">{c.priceText}</strong><small>Ask us and we reply on WhatsApp or email.</small></p>
              )}
              {c.id === "daily" ? (
                <a className="btn btn-sun" href={c.pdf} target="_blank" rel="noopener">Download timetable</a>
              ) : (
                <a className="btn btn-sun" href="#book" onClick={() => prefillBooking({ course: c.book })}>
                  {c.price ? "Check dates & book" : "Enquire"}
                </a>
              )}
            </div>
          </div>

          <div className="tp-side" data-view={c.hours || c.week ? view : undefined}>
            {(c.hours || c.week) && (
              <div className="seg seg-dark side-seg" role="group" aria-label="Choose which list to show">
                {(c.week ? ["This week", "Prices"] : ["Highlights", "Hours"]).map((label, k) => (
                  <button key={label} type="button" aria-pressed={view === k} className={view === k ? "is-active" : ""} onClick={() => setView(k)}>{label}</button>
                ))}
              </div>
            )}
            {c.id === "daily" ? (
              <>
                <ul className="week side-a">
                  {c.week.map(([day, list]) => (
                    <li key={day}><b>{day}</b><span>{list.map((x) => <i key={x}>{x}</i>)}</span></li>
                  ))}
                </ul>
                <div className="side-b">
                  <ul className="price-list">
                    {c.prices.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}
                  </ul>
                  <p className="fine">{c.discount}</p>
                </div>
              </>
            ) : (
              <>
                <ul className="highlights side-a" data-stagger>
                  {c.highlights.map(([k, v]) => (
                    <li key={k}><span className="dot" aria-hidden="true" /><p><b>{k}</b> {v}</p></li>
                  ))}
                </ul>
                {c.hours ? (
                  <div className="hours side-b">
                    <p className="hours-title">Hours on the timetable</p>
                    <ul>{c.hours.map(([k, v]) => <li key={k}>{k} <b>{v}</b></li>)}</ul>
                  </div>
                ) : (
                  <p className="fine">{c.hoursNote}</p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
