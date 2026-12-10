"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ROOMS, NO_ROOM, VILLAS } from "../content";
import Img from "./Img";
import CountUp from "./CountUp";
import { openVideo, prefillBooking } from "./events";

const PLANS = ["200H", "300H", "Sound Healing"];
const eur = (n) => "€" + n.toLocaleString("en-US");

export default function Stay() {
  const [room, setRoom] = useState(0);
  const [plan, setPlan] = useState("200H");
  const root = useRef(null);
  const r = ROOMS[room];
  const { contextSafe } = useGSAP({ scope: root });

  const pickRoom = contextSafe((k) => {
    if (k === room) return;
    setRoom(k);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => {
      gsap.fromTo(".stay-photo .ph.is-on", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "sine.out", overwrite: true });
      gsap.fromTo(".stay-detail > *", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", overwrite: true });
    });
  });

  const pickPlan = contextSafe((p) => {
    setPlan(p);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => gsap.fromTo(".rooms .room-price", { x: 8 }, { x: 0, duration: 0.4, stagger: 0.03, ease: "power3.out", overwrite: true }));
  });

  const onListKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); const k = (room + 1) % ROOMS.length; pickRoom(k); root.current.querySelectorAll(".room-row")[k]?.focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); const k = (room - 1 + ROOMS.length) % ROOMS.length; pickRoom(k); root.current.querySelectorAll(".room-row")[k]?.focus(); }
  };

  const [food, noFood] = NO_ROOM[plan];

  return (
    <section id="stay" className="sec stay fit" ref={root} aria-labelledby="stay-title">
      <div className="stay-intro">
        <h2 id="stay-title" data-reveal>Your room in the jungle</h2>
        <p>
          Nestled in the traditional Balinese village of Pejeng, our eco-village spreads across two hectares of lush, sacred land: an aquaponic garden,
          a walking meditation maze, an 11-metre pool, a sound and meditation dome and a vegetarian restaurant, from a 6 a.m. detox ginger tea to dinner.
        </p>
        <div className="seg" role="group" aria-label="Show prices for">
          {PLANS.map((p) => (
            <button key={p} aria-pressed={plan === p} className={plan === p ? "is-active" : ""} onClick={() => pickPlan(p)}>{p === "Sound Healing" ? "Sound" : p}</button>
          ))}
        </div>
        <ul className="noroom">
          <li><span>No room, with food{plan === "Sound Healing" ? " (breakfast & lunch)" : ""}</span><b className="room-price"><CountUp value={food[0]} format={eur} /></b></li>
          <li><span>No room, without food</span><b className="room-price"><CountUp value={noFood[0]} format={eur} /></b></li>
        </ul>
        <p className="fine">
          {plan === "Sound Healing" ? "Price includes course and food for 3 nights." : "10% early bird for bookings made 1 month before the start date. Every price includes the course, meals, sound baths and Sunday excursions."}
        </p>
        <div className="villas" data-stagger>
          {VILLAS.map((v) => (
            <button key={v.name} className="villa" onClick={() => openVideo({ kind: "mp4", src: `/video/${v.video}.mp4`, poster: `/video/${v.video}.webp`, title: `${v.name} villa tour` })}>
              <span className="villa-img"><Img name={v.img} alt="" sizes="72px" /><span className="play-dot" aria-hidden="true" /></span>
              <span className="villa-txt"><b>{v.name}</b><small>{v.rooms}</small></span>
              <span className="sr-only">Watch the villa tour video</span>
            </button>
          ))}
        </div>
      </div>

      <div className="stay-photo" data-clip>
        {ROOMS.map((x, k) => (
          <Img key={x.id} name={x.img} alt={`${x.name} at SKY eco-village`} sizes="(min-width: 1024px) 40vw, 92vw" className={`ph${k === room ? " is-on" : ""}`} />
        ))}
        <div className="stay-detail">
          <p className="stay-villa">{r.villa}</p>
          <ul>{r.points.map((p) => <li key={p}><span className="dot" aria-hidden="true" />{p}</li>)}</ul>
          <div className="stay-actions">
            {r.videos.map(([label, v]) => (
              <button key={v} className="btn btn-ghost-light btn-sm" onClick={() => openVideo({ kind: "mp4", src: `/video/${v}.mp4`, poster: `/video/${v}.webp`, title: `${r.name}: ${label}` })}>
                <span className="play" aria-hidden="true" />{label}
              </button>
            ))}
            <a className="btn btn-sun btn-sm" href="#book" onClick={() => prefillBooking({ course: plan, room: r.name })}>Book this room</a>
          </div>
        </div>
      </div>

      <div className="rooms" role="listbox" aria-label="Rooms" onKeyDown={onListKey} data-stagger>
        {ROOMS.map((x, k) => {
          const pr = x.price[plan];
          return (
            <button key={x.id} role="option" aria-selected={k === room} tabIndex={k === room ? 0 : -1}
              className={`room-row${k === room ? " is-on" : ""}`} onClick={() => pickRoom(k)} onMouseEnter={() => pickRoom(k)}>
              <span className="room-name">{x.name}</span>
              <span className="room-type">{x.type}<br />{x.bath}</span>
              <span className="room-price">
                <b><CountUp value={pr[0]} format={eur} /></b>
                {pr[1] && <small><CountUp value={pr[1]} format={eur} /> early bird</small>}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
