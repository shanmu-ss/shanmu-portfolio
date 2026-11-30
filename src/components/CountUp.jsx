import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/utils.js';

const DURATION_MS = 1100;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

// Counts from 0 to `value` the first time it scrolls into view.
// Screen readers get the final value straight away.
export default function CountUp({ value, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let frame = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / DURATION_MS);
          setShown(value * easeOutCubic(progress));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <span aria-hidden="true">{`${prefix}${shown.toFixed(decimals)}${suffix}`}</span>
    </span>
  );
}
