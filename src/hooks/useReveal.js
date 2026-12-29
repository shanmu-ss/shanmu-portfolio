import { useLayoutEffect } from 'react';

const STAGGER_MS = 70;
const MAX_STEPS = 6;

// Scroll-reveal for every [data-reveal] element under `rootRef`.
//
// Elements start hidden (see base.css) and get a `data-shown` attribute once
// they scroll into view. Siblings stagger automatically; `data-reveal="3"`
// sets an explicit position in the sequence instead.
//
// The hidden state only applies once this hook has marked the root with
// `data-reveal-ready`, so content stays visible if the script never runs.
// useLayoutEffect keeps that from flashing on first paint.
export function useReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const items = [...root.querySelectorAll('[data-reveal]')];
    const nextIndex = new Map();
    items.forEach((el) => {
      const parent = el.parentElement;
      const siblingIndex = nextIndex.get(parent) ?? 0;
      nextIndex.set(parent, siblingIndex + 1);
      const step = el.dataset.reveal === '' ? siblingIndex : Number(el.dataset.reveal);
      el.style.setProperty('--d', `${Math.min(step, MAX_STEPS) * STAGGER_MS}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.shown = '';
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach((el) => observer.observe(el));
    root.dataset.revealReady = '';

    return () => observer.disconnect();
  }, [rootRef]);
}
