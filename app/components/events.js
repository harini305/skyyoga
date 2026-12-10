// Tiny cross-section messaging: book pre-fill, video lightbox, FAQ drawer, privacy dialog.
export const emit = (name, detail) => {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(`sky:${name}`, { detail }));
};

export const openVideo = (detail) => emit("video", detail);
export const prefillBooking = (detail) => emit("book", detail);
