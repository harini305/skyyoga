"use client";
import { useEffect, useState } from "react";
import { CONTACT } from "../content";

// Icon-only WhatsApp button. Hidden over the hero and the footer.
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero");
    const footer = document.querySelector(".site-footer");
    const state = { hero: true, footer: false };
    const update = () => setShow(!state.hero && !state.footer);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) state.hero = e.intersectionRatio > 0.35;
        if (e.target === footer) state.footer = e.isIntersecting;
      });
      update();
    }, { threshold: [0, 0.35, 1] });
    hero && io.observe(hero);
    footer && io.observe(footer);
    return () => io.disconnect();
  }, []);
  const wa = CONTACT.whatsapp[0];
  return (
    <a className={`wa-float${show ? " is-on" : ""}`} href={`https://wa.me/${wa.wa}?text=${encodeURIComponent("Hello SKY, I have a question about your Yoga Teacher Training.")}`}
      target="_blank" rel="noopener" aria-label="Chat with SKY on WhatsApp" tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 4.8 5-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" /></svg>
    </a>
  );
}
