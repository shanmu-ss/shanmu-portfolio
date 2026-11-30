// Join class names, skipping falsy ones.
export const cx = (...names) => names.filter(Boolean).join(' ');

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True on devices with a real hover-capable pointer (mouse / trackpad).
export const hasFinePointer = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;
