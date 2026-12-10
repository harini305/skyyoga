"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { INTAKES, ROOMS, CONTACT } from "../content";
import Img from "./Img";
import { emit } from "./events";

const COURSE_OPTIONS = ["200H", "300H", "100H", "Sound Healing", "5-Day Course"];
const ROOM_OPTIONS = [...ROOMS.map((r) => r.name), "No room, with food", "No room, without food", "Not sure yet"];
const FILTERS = ["All", "200H", "300H"];

export default function Book() {
  const [filter, setFilter] = useState("All");
  const [intake, setIntake] = useState(null);
  const [course, setCourse] = useState("200H");
  const [room, setRoom] = useState("Not sure yet");
  const [form, setForm] = useState({ name: "", email: "", phone: "", msg: "" });
  const [error, setError] = useState("");
  const nameRef = useRef(null);

  // Pre-fill from any "Book" button on the page.
  useEffect(() => {
    const on = (e) => {
      const { course: c, room: r } = e.detail || {};
      if (c) {
        setCourse(c);
        if (c === "200H" || c === "300H") setFilter(c);
        setIntake((cur) => (cur && cur.course !== c ? null : cur));
      }
      if (r) setRoom(r);
    };
    window.addEventListener("sky:book", on);
    return () => window.removeEventListener("sky:book", on);
  }, []);

  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A new filter deals the matching intakes back in.
  const firstFilter = useRef(true);
  useLayoutEffect(() => {
    if (firstFilter.current) { firstFilter.current = false; return; }
    if (reduce()) return;
    gsap.fromTo(".intakes .intake", { opacity: 0, y: 12, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.035, ease: "power3.out", overwrite: true, clearProps: "transform" });
  }, [filter]);
  // The chosen dates drop into the ticket like a stamp.
  useLayoutEffect(() => {
    if (!intake || reduce()) return;
    gsap.fromTo(".intake-pick", { scale: 1.06, backgroundColor: "rgba(253, 152, 0, 0.35)" }, { scale: 1, backgroundColor: "rgba(253, 152, 0, 0)", duration: 0.7, ease: "power3.out", clearProps: "transform,backgroundColor" });
    gsap.fromTo(".intake.is-on .intake-course", { rotation: -90, scale: 0.6 }, { rotation: 0, scale: 1, duration: 0.5, ease: "back.out(2)" });
  }, [intake]);

  const shown = useMemo(() => INTAKES.filter((i) => filter === "All" || i.course === filter), [filter]);

  const choose = (i) => { setIntake(i); setCourse(i.course); };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const message = () => {
    const lines = [
      `Hello SKY, I would like to book a training.`,
      `Name: ${form.name}`,
      `Course: ${course}`,
      `Intake: ${intake && intake.course === course ? intake.dates : "Please send me the available dates"}`,
      `Room: ${room}`,
      form.email && `Email: ${form.email}`,
      form.phone && `WhatsApp: ${form.phone}`,
      form.msg && `Message: ${form.msg}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const valid = () => {
    if (!form.name.trim()) { setError("Please add your name so we know who is writing."); nameRef.current?.focus(); return false; }
    setError(""); return true;
  };

  const sendWhatsApp = () => {
    if (!valid()) return;
    const wa = CONTACT.whatsapp.find((w) => w.topic === (course === "Sound Healing" ? "Sound Healing" : "Yoga Teacher Training"));
    window.open(`https://wa.me/${wa.wa}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
  };
  const sendEmail = () => {
    if (!valid()) return;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Booking enquiry: ${course}${intake ? ", " + intake.dates : ""}`)}&body=${encodeURIComponent(message())}`;
  };

  return (
    <section id="book" className="sec book fit-footer" aria-labelledby="book-title">
      <div className="ticket">
        <div className="ticket-left">
          <div className="ticket-head">
            <span className="ticket-sun"><Img name="book-group" alt="SKY students together at the eco-village pool" sizes="96px" /></span>
            <div>
              <h2 id="book-title" data-reveal>Book your 2027 training</h2>
              <p>Pick an intake, then send us your details.</p>
            </div>
          </div>
          <div className="filters" role="group" aria-label="Filter intakes">
            {FILTERS.map((f) => (
              <button key={f} aria-pressed={filter === f} className={filter === f ? "is-active" : ""} onClick={() => setFilter(f)}>{f === "All" ? "All intakes" : `${f} YTT`}</button>
            ))}
          </div>
          <div className="intakes" role="radiogroup" aria-label="2027 intakes" data-stagger>
            {shown.map((i) => {
              const on = intake?.id === i.id;
              return (
                <button key={i.id} role="radio" aria-checked={on} className={`intake${on ? " is-on" : ""}`} onClick={() => choose(i)}>
                  <span className="intake-course">{i.course}</span>
                  <span className="intake-dates">{i.dates}</span>
                  <span className={`status${i.status.startsWith("Almost") ? " hot" : ""}`}>{i.status}</span>
                </button>
              );
            })}
          </div>
          <ul className="terms">
            <li><span className="dot" aria-hidden="true" />€500 (IDR 10,000,000) non-refundable deposit to confirm your booking. The balance is due one month before arrival.</li>
            <li><span className="dot" aria-hidden="true" />Every YTT is followed by a free 3-day Sound Healing course, with accommodation and meals.</li>
          </ul>
        </div>

        <form className="ticket-right" onSubmit={(e) => { e.preventDefault(); sendWhatsApp(); }} noValidate>
          <div className="form-head wide">
            <h3>Your details</h3>
            <p>Opens in your own WhatsApp or email</p>
          </div>
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input id="f-name" name="name" ref={nameRef} autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!error} aria-describedby={error ? "f-error" : undefined} />
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" spellCheck={false} autoComplete="email" inputMode="email" value={form.email} onChange={set("email")} />
          </div>
          <div className="field">
            <label htmlFor="f-phone">WhatsApp number</label>
            <input id="f-phone" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="Country code + number" value={form.phone} onChange={set("phone")} />
          </div>
          <div className="field">
            <label htmlFor="f-course">Course</label>
            <select id="f-course" name="course" value={course} onChange={(e) => { setCourse(e.target.value); if (intake && intake.course !== e.target.value) setIntake(null); }}>
              {COURSE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-room">Room</label>
            <select id="f-room" name="room" value={room} onChange={(e) => setRoom(e.target.value)}>
              {ROOM_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="field">
            <span className="label">Intake</span>
            <p className="intake-pick" aria-live="polite">{intake && intake.course === course ? intake.dates : "Choose one of the 2027 dates"}</p>
          </div>
          <div className="field wide grow">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" name="message" rows={2} value={form.msg} onChange={set("msg")} placeholder="Questions, dietary needs, arrival plans…" />
          </div>
          {error && <p className="form-error wide" id="f-error" role="alert">{error}</p>}
          <div className="send wide">
            <button type="submit" className="btn btn-sun">Send on WhatsApp</button>
            <button type="button" className="btn btn-ghost" onClick={sendEmail}>Send by email</button>
          </div>
          <p className="fine wide">Your spot is confirmed only after the deposit is paid. We reply with the payment details.</p>
        </form>
      </div>

      <div className="book-foot">
        <button className="btn btn-ink btn-sm" onClick={() => emit("faq")}>Questions before booking?</button>
        <ul className="wa-list">
          {CONTACT.whatsapp.map((w) => (
            <li key={w.topic}><span>{w.topic}</span> <a href={`https://wa.me/${w.wa}`} target="_blank" rel="noopener">{w.number}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
