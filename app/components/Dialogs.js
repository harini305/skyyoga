"use client";
import { useEffect, useRef, useState } from "react";
import { FAQ, PRIVACY } from "../content";

// One native <dialog> per job: focus is contained, Esc closes, and the page behind is inert.
function useDialog(event) {
  const ref = useRef(null);
  const [data, setData] = useState(null);
  useEffect(() => {
    const on = (e) => { setData(e.detail || {}); ref.current?.showModal(); };
    window.addEventListener(`sky:${event}`, on);
    return () => window.removeEventListener(`sky:${event}`, on);
  }, [event]);
  const close = () => ref.current?.close();
  return { ref, data, setData, close };
}

export default function Dialogs() {
  const video = useDialog("video");
  const faq = useDialog("faq");
  const privacy = useDialog("privacy");
  const [openQ, setOpenQ] = useState(0);
  const v = video.data;

  const backdrop = (d) => (e) => { if (e.target === d.ref.current) d.close(); };

  return (
    <>
      <dialog ref={video.ref} className={`lightbox${v?.vertical ? " is-vertical" : ""}`} aria-label={v?.title || "Video"}
        onClose={() => video.setData(null)} onClick={backdrop(video)}>
        <div className="lightbox-inner">
          <div className="lightbox-head">
            <p>{v?.title}</p>
            <button className="close" onClick={video.close} aria-label="Close video">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="lightbox-media">
            {v?.kind === "mp4" && <video key={v.src} src={v.src} poster={v.poster} controls autoPlay playsInline preload="metadata" />}
            {v?.kind === "yt" && (
              <iframe key={v.id} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`} title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            )}
          </div>
        </div>
      </dialog>

      <dialog ref={faq.ref} className="drawer" aria-labelledby="faq-title" onClick={backdrop(faq)}>
        <div className="drawer-inner">
          <div className="drawer-head">
            <h2 id="faq-title">Questions before booking</h2>
            <button className="close" onClick={faq.close} aria-label="Close questions">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="faq">
            {FAQ.map(([q, a], k) => (
              <div key={q} className={`faq-item${openQ === k ? " is-open" : ""}`}>
                <h3>
                  <button aria-expanded={openQ === k} aria-controls={`faq-${k}`} id={`faq-q-${k}`} onClick={() => setOpenQ(openQ === k ? -1 : k)}>
                    {q}<span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-${k}`} role="region" aria-labelledby={`faq-q-${k}`}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            ))}
          </div>
          <a className="btn btn-sun" href="#book" onClick={faq.close}>Back to booking</a>
        </div>
      </dialog>

      <dialog ref={privacy.ref} className="drawer" aria-labelledby="privacy-title" onClick={backdrop(privacy)}>
        <div className="drawer-inner">
          <div className="drawer-head">
            <h2 id="privacy-title">Privacy policy</h2>
            <button className="close" onClick={privacy.close} aria-label="Close privacy policy">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="privacy">
            {PRIVACY.map(([h, p]) => (
              <div key={h || "intro"}>{h && <h3>{h}</h3>}<p>{p}</p></div>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
