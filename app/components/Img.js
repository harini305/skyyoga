import images from "../images.json";

// Plain <img> with a srcset built from the pre-optimised WebP copies in /public/images.
// defer: render the sources as data-* only; the caller swaps them in later (see loadDeferred).
export default function Img({ name, alt = "", sizes = "100vw", priority = false, defer = false, className, ...rest }) {
  const m = images[name];
  if (!m) return null;
  const last = m.srcs[m.srcs.length - 1];
  const srcset = m.srcs.map((s) => `${s.src} ${s.w}w`).join(", ");
  return (
    <img
      src={defer ? undefined : last.src}
      srcSet={defer ? undefined : srcset}
      data-src={defer ? last.src : undefined}
      data-srcset={defer ? srcset : undefined}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      draggable={false}
      {...rest}
    />
  );
}

export function loadDeferred(scope) {
  scope?.querySelectorAll("img[data-src]").forEach((im) => {
    im.srcset = im.dataset.srcset; im.src = im.dataset.src;
    im.removeAttribute("data-src"); im.removeAttribute("data-srcset");
  });
}

export function imgSrc(name, idx = -1) {
  const s = images[name]?.srcs;
  if (!s) return "";
  return (idx < 0 ? s[s.length - 1] : s[Math.min(idx, s.length - 1)]).src;
}
