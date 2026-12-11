import { useEffect, useRef, useState } from 'react';

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

// Counts from `from` to `to` the first time the number scrolls into view.
export default function CountUp({ to, from = 0, duration = 1800, pad = 0, suffix = '', delay = 0, className = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(from);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      setValue(to);
      return undefined;
    }

    let frame = 0;
    let timer = 0;
    let fallback = 0;
    const run = () => {
      // Safety net: always land on the final number, even if animation frames are throttled.
      fallback = setTimeout(() => setValue(to), duration + 150);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        setValue(Math.round(from + (to - from) * easeOutExpo(t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(run, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      clearTimeout(fallback);
      cancelAnimationFrame(frame);
    };
  }, [to, from, duration, delay]);

  return (
    <span ref={ref} className={className} aria-label={`${String(to).padStart(pad, '0')}${suffix}`}>
      <span aria-hidden="true">
        {String(value).padStart(pad, '0')}
        {suffix}
      </span>
    </span>
  );
}
