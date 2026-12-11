import { useCallback, useEffect, useRef } from 'react';

// Full-screen photo viewer. Keyboard: ← → to browse, Esc to close. Swipe on touch screens.
export default function Lightbox({ photos, index, onClose, onChange }) {
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const photo = photos[index];
  const count = photos.length;

  const prev = useCallback(() => onChange((index - 1 + count) % count), [index, count, onChange]);
  const next = useCallback(() => onChange((index + 1) % count), [index, count, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  // Lock page scroll and move focus into the viewer while it is open.
  useEffect(() => {
    const previous = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  // Preload neighbours so browsing feels instant.
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const p = photos[(i + count) % count];
      if (p) new Image().src = p.src;
    });
  }, [index, count, photos]);

  if (!photo) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <div className="lightbox-top">
        <span className="lightbox-counter">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button type="button" className="lightbox-btn" onClick={onClose} ref={closeRef} aria-label="Close">
          ✕
        </button>
      </div>

      {count > 1 && (
        <button type="button" className="lightbox-btn lightbox-prev" onClick={prev} aria-label="Previous photo">
          ←
        </button>
      )}

      <figure className="lightbox-figure" key={photo.src}>
        <img src={photo.src} alt={photo.title} width={photo.width} height={photo.height} />
        <figcaption>
          {photo.category && <span className="small-caps text-brand-light">{photo.category}</span>}
          <span className="lightbox-title">{photo.title}</span>
        </figcaption>
      </figure>

      {count > 1 && (
        <button type="button" className="lightbox-btn lightbox-next" onClick={next} aria-label="Next photo">
          →
        </button>
      )}
    </div>
  );
}
