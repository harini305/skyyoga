"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TEACHERS, COMMUNITY } from "../content";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);

export default function Teachers() {
  const [t, setT] = useState(0);
  const root = useRef(null);
  const cur = TEACHERS[t];

  const { contextSafe } = useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The half-sun rises behind the portrait with the scroll and settles when the panel is in place.
      gsap.fromTo(".rising-sun", { yPercent: 30 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: 0.8 } });
      gsap.from(".portrait", { yPercent: 25, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
    });
  }, { scope: root });

  const pick = contextSafe((k) => {
    if (k === t) return;
    setT(k);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => {
      // The new portrait rises out of the horizon over the old one.
      gsap.fromTo(".portrait .ph.is-on", { opacity: 1, clipPath: "circle(0% at 50% 100%)", scale: 1.12 }, { clipPath: "circle(150% at 50% 100%)", scale: 1, duration: 0.75, ease: "power3.inOut", overwrite: true, onComplete() { gsap.set(this.targets(), { clearProps: "clipPath,scale" }); } });
      gsap.fromTo(".teacher-copy > *", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", overwrite: true });
    });
  });

  const onKey = (e) => {
    const n = TEACHERS.length;
    let k = null;
    if (e.key === "ArrowRight") k = (t + 1) % n;
    if (e.key === "ArrowLeft") k = (t - 1 + n) % n;
    if (k !== null) { e.preventDefault(); pick(k); root.current.querySelectorAll(".pick")[k]?.focus(); }
  };

  return (
    <section id="teachers" className="sec teachers fit" ref={root} aria-labelledby="teachers-title">
      <div className="panel">
        <div className="teach-left">
          <h2 id="teachers-title" data-reveal>Taught by teachers from India and Bali</h2>
          <p className="teach-intro">A small team of very knowledgeable and super enthusiastic teachers. Courses are in English, and between us we speak French, Hindi, German and Indonesian too.</p>
          <div className="picks" role="tablist" aria-label="Teachers" onKeyDown={onKey}>
            {TEACHERS.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={k === t} aria-controls="teacher-panel" tabIndex={k === t ? 0 : -1}
                className={`pick${k === t ? " is-on" : ""}`} onClick={() => pick(k)}>
                <span className="pick-img"><Img name={x.img} alt="" sizes="64px" /></span>
                <span className="pick-name">{x.name}</span>
              </button>
            ))}
          </div>
          <div className="portrait-stage" aria-hidden="true">
            <span className="rising-sun" />
            <div className="portrait">
              {TEACHERS.map((x, k) => (
                <Img key={x.id} name={x.img} alt="" sizes="360px" className={`ph${k === t ? " is-on" : ""}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="teach-right">
          <div className="teacher-copy" id="teacher-panel" role="tabpanel" aria-live="polite">
            <h3>{cur.name}</h3>
            <p className="role">{cur.role}</p>
            <p className="bio">{cur.bio}</p>
            {cur.more && <p className="bio bio-more">{cur.more}</p>}
          </div>

          <div className="teach-foot">
            <div className="accred">
              <h3 className="mini-h">Accredited</h3>
              <Img name="accreditation" alt="Yoga Alliance RYS 200 and RYS 300 registered school, and Yoga Alliance International India" sizes="260px" className="badges" />
              <p>Fully accredited by Yoga Alliance (US) and Yoga Alliance International (India). Simon is a YCB Level 3 Yoga Evaluator, Ministry of AYUSH, Government of India (April 2023).</p>
            </div>
            <div className="giving">
              <div className="giving-head">
                <span className="giving-img"><Img name="community" alt="A Balinese flower offering made at SKY" sizes="64px" /></span>
                <h3 className="mini-h">Giving back to the Balinese community</h3>
              </div>
              <ul data-stagger>
                {COMMUNITY.map(([k, v]) => <li key={k}><b>{k}</b> {v}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
