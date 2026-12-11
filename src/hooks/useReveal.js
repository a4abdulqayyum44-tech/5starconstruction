import { useEffect } from 'react';

// Scroll-triggered animations.
//  - `.reveal`        → the element fades/slides in when it scrolls into view.
//  - `.reveal-group`  → its children animate in one after another (staggered).
// Pass values in `deps` to re-scan when new elements are rendered.
export default function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible), .reveal-group:not(.is-visible)');

    // Give each child of a group its position, used for the stagger delay in CSS.
    els.forEach((el) => {
      if (el.classList.contains('reveal-group')) {
        Array.from(el.children).forEach((child, i) => child.style.setProperty('--i', i));
      }
    });

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
