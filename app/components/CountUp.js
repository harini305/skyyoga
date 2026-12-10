"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

// A number that rolls to its new value. React renders the first value only and never touches the text again,
// so GSAP owns the text node after mount.
export default function CountUp({ value, format = String, duration = 0.6 }) {
  const ref = useRef(null);
  const prev = useRef(value);
  const [first] = useState(() => format(value));

  useLayoutEffect(() => {
    const el = ref.current;
    const from = prev.current;
    prev.current = value;
    if (!el) return;
    if (from === value || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = format(value); return; }
    const o = { v: from };
    const t = gsap.to(o, { v: value, duration, ease: "power2.out", onUpdate: () => { el.textContent = format(Math.round(o.v)); } });
    return () => { t.kill(); el.textContent = format(value); };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{first}</span>;
}
