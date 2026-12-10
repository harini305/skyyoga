"use client";
import { CONTACT } from "../content";
import Img from "./Img";
import { emit } from "./events";

const ICONS = {
  Instagram: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.7 14.7 3.7 12s0-3 .1-4.1C3.9 5.2 5.2 3.9 7.9 3.8 9 3.6 9.3 3.6 12 3.6Z",
  Facebook: "M13.4 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.6V13h2.7v8h3.1Z",
  YouTube: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z",
  TikTok: "M16.6 5.8A4.3 4.3 0 0 1 15.6 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.8a5.7 5.7 0 1 0 4.9 5.6V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6Z",
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-brand">
        <Img name="logo" alt="SKY Yoga & Meditation" sizes="40px" />
        <p><span>{CONTACT.address}</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
      </div>
      <ul className="foot-social">
        {CONTACT.social.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener" aria-label={`SKY on ${s.label}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[s.label]} /></svg>
            </a>
          </li>
        ))}
      </ul>
      <p className="foot-legal">
        <button className="link-btn" onClick={() => emit("privacy")}>Privacy policy</button>
        <span>© 2026 SKY Yoga & Meditation</span>
      </p>
    </footer>
  );
}
