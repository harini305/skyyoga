"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DAY } from "../content";
import { imgSrc } from "./Img";

// The sun arc: slots sit evenly along a half circle from sunrise (left) to evening (right).
const CX = 500, CY = 500, R = 430, PR = 168; // arc centre, arc radius, photo radius
const angleFor = (i, n) => Math.PI - (i / (n - 1)) * Math.PI;
gsap.registerPlugin(ScrollTrigger);
const r2 = (v) => Math.round(v * 100) / 100;
const pt = (a, r = R) => [r2(CX + r * Math.cos(a)), r2(CY - r * Math.sin(a))];

export default function Day() {
  const [plan, setPlan] = useState("200H");
  const [i, setI] = useState(1);
  const [walking, setWalking] = useState(false);
  const root = useRef(null);
  const sun = useRef(null);
  const angle = useRef({ a: angleFor(1, DAY["200H"].length) });
  const touched = useRef(false); // any user input cancels the automatic walk for good
  const dragging = useRef(false);
  const slots = DAY[plan];
  const slot = slots[Math.min(i, slots.length - 1)];
  const n = slots.length;

  // Slot photos load only when the section gets close, then all at once so a swap never waits on the network.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near) return;
    const extra = [...new Set(DAY["300H"].map((s) => s.img))].filter((k) => !DAY["200H"].some((s) => s.img === k));
    extra.forEach((k) => { const im = new Image(); im.src = imgSrc(k); });
  }, [near]);

  const placeSun = () => {
    const [x, y] = pt(angle.current.a);
    sun.current?.setAttribute("transform", `translate(${x} ${y})`);
  };

  const { contextSafe } = useGSAP(() => {
    placeSun();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The day arrives: time markers pop in along the arc, then the sun walks the day once by itself.
      gsap.from(".slot", {
        opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.05, ease: "back.out(2)",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
      ScrollTrigger.create({
        trigger: root.current, start: "top 45%", once: true,
        onEnter: () => { if (!touched.current) { go(0); setWalking(true); } },
      });
    });
  }, { scope: root });

  const go = contextSafe((next, total = n) => {
    const target = angleFor(next, total);
    setI(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(angle.current, { a: target, duration: reduce ? 0 : 0.6, ease: "power2.inOut", overwrite: true, onUpdate: placeSun });
    if (!reduce) gsap.fromTo(".day-now > *", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", overwrite: true });
  });

  const switchPlan = (p) => {
    if (p === plan) return;
    const cur = slots[i];
    const list = DAY[p];
    // Keep the same time of day when switching plans.
    let j = list.findIndex((s) => s.t >= cur.t);
    if (j < 0) j = list.length - 1;
    setPlan(p);
    go(j, list.length);
  };

  // "Walk through the day": one pass, stops on any interaction.
  useEffect(() => {
    if (!walking) return;
    const id = setTimeout(() => { if (i + 1 < n) go(i + 1); else setWalking(false); }, 1300);
    return () => clearTimeout(id);
  }, [walking, i, n]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (k) => { touched.current = true; setWalking(false); if (k !== i) go(k); };

  // Drag the sun along the arc: the nearest time slot follows the pointer.
  const svgRef = useRef(null);
  const slotAt = (e) => {
    const svg = svgRef.current;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let a = Math.atan2(CY - p.y, p.x - CX);
    if (a < 0) a = p.x < CX ? Math.PI : 0;
    return Math.round(((Math.PI - a) / Math.PI) * (n - 1));
  };
  const onSunDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pick(slotAt(e));
  };
  const onSunMove = (e) => { if (dragging.current) { const k = slotAt(e); if (k !== i) pick(k); } };
  const onSunUp = () => { dragging.current = false; };
  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick(Math.min(n - 1, i + 1)); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick(Math.max(0, i - 1)); }
  };

  const arcPath = useMemo(() => {
    const [x0, y0] = pt(Math.PI), [x1, y1] = pt(0);
    return `M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`;
  }, []);

  const photos = useMemo(() => [...new Set(slots.map((s) => s.img))], [slots]);

  return (
    <section id="day" className="sec day fit" ref={root} aria-labelledby="day-title">
      <div className="day-arc" onKeyDown={onKey}>
        <svg ref={svgRef} viewBox="0 0 1000 560" role="group" onPointerDown={onSunDown} onPointerMove={onSunMove} onPointerUp={onSunUp} onPointerCancel={onSunUp} aria-label={`Daily schedule, ${plan}. Use the arrow keys to move through the day.`}>
          <defs>
            <clipPath id="photo-clip"><circle cx={CX} cy={CY - PR - 14} r={PR} /></clipPath>
          </defs>
          <path d={arcPath} className="arc-line" />
          <line x1="40" y1={CY} x2="960" y2={CY} className="horizon" />
          <g clipPath="url(#photo-clip)">
            {(near ? photos : []).map((k) => (
              <image key={k} href={imgSrc(k)} x={CX - PR} y={CY - 2 * PR - 14} width={PR * 2} height={PR * 2}
                preserveAspectRatio="xMidYMid slice" className={`arc-photo${k === slot.img ? " is-on" : ""}`} />
            ))}
          </g>
          {slots.map((s, k) => {
            const a = angleFor(k, n);
            const [x, y] = pt(a);
            const [lx, ly] = pt(a, R + 40);
            const anchor = Math.cos(a) > 0.35 ? "start" : Math.cos(a) < -0.35 ? "end" : "middle";
            return (
              <g key={s.time + s.name} className={`slot${k === i ? " is-on" : ""}`} tabIndex={k === i ? 0 : -1} role="button"
                aria-pressed={k === i} aria-label={`${s.time} to ${s.end}, ${s.name}`}
                onClick={() => pick(k)} onMouseEnter={() => !dragging.current && !walking && k !== i && pick(k)} onFocus={() => k !== i && pick(k)}>
                <circle cx={x} cy={y} r="30" className="hit" />
                <circle cx={x} cy={y} r="8" className="pip" />
                <text x={lx} y={ly + 7} textAnchor={anchor} className="slot-time">{s.time.slice(0, 5)}</text>
              </g>
            );
          })}
          <g ref={sun} className="the-sun" aria-hidden="true">
            <circle r="26" className="sun-glow" />
            <circle r="17" className="sun-core" />
          </g>
        </svg>
      </div>

      <div className="day-text">
        <h2 id="day-title" data-reveal>A day at SKY</h2>
        <div className="seg" role="group" aria-label="Training">
          {["200H", "300H"].map((p) => (
            <button key={p} aria-pressed={plan === p} className={plan === p ? "is-active" : ""} onClick={() => switchPlan(p)}>{p} YTT</button>
          ))}
        </div>
        <div className="day-now" aria-live="polite">
          <p className="day-time">{slot.time} <span>to {slot.end}</span></p>
          <h3>{slot.name}</h3>
          {slot.line && <p className="day-line">{slot.line}</p>}
        </div>
        <button className="btn btn-ink walk" onClick={() => { touched.current = true; if (walking) setWalking(false); else { go(0); setWalking(true); } }}>
          {walking ? "Stop the walk" : "Walk through the day"}
        </button>
        <p className="fine">{DAY.saturday[plan]}</p>
        <div className="incl">
          <p className="incl-title">Included in every training</p>
          <ul data-stagger>{DAY.inclusions.map((x) => <li key={x}><span className="dot" aria-hidden="true" />{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
