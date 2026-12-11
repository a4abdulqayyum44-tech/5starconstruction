import { useEffect, useState } from 'react';
import { contactInfo } from '../data/content.js';

const BUBBLE_KEY = 'fsc-wa-bubble-dismissed';
const RING_R = 25;
const RING_C = 2 * Math.PI * RING_R;

const WhatsAppIcon = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

// Floating WhatsApp chat button (with a one-time greeting bubble) and a
// back-to-top button whose ring fills up as the visitor scrolls down the page.
export default function FloatingActions() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [typing, setTyping] = useState(true);

  const waLink = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(contactInfo.whatsappMessage)}`;

  // Track scroll position (throttled to one update per animation frame).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      setShowTop(y > 400);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Greeting bubble: appears once per visit after a short delay, "types" first, then shows the message.
  useEffect(() => {
    if (sessionStorage.getItem(BUBBLE_KEY)) return undefined;
    const show = setTimeout(() => setBubble(true), 6000);
    const type = setTimeout(() => setTyping(false), 7600);
    return () => {
      clearTimeout(show);
      clearTimeout(type);
    };
  }, []);

  const dismissBubble = () => {
    setBubble(false);
    sessionStorage.setItem(BUBBLE_KEY, '1');
  };

  const scrollToTop = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setLaunching(false), 700);
  };

  const percent = Math.round(progress * 100);

  return (
    <div className="fab-stack">
      <div className="fab-wa-wrap">
        {bubble && (
          <div className="wa-bubble" role="status">
            <button type="button" className="wa-bubble-close" onClick={dismissBubble} aria-label="Dismiss message">
              ✕
            </button>
            <div className="wa-bubble-head">
              <span className="wa-bubble-avatar" aria-hidden="true">★</span>
              <span>
                <strong>5 Star Constructions</strong>
                <span className="wa-bubble-status">
                  <span className="wa-dot" /> Chat with us on WhatsApp
                </span>
              </span>
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="wa-bubble-msg" onClick={dismissBubble}>
              {typing ? (
                <span className="wa-typing" aria-label="Typing">
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                <>
                  <span>
                    👋 Hi there! Planning plumbing, civil, painting or waterproofing work? Chat with us for a free
                    quote.
                  </span>
                  <span className="wa-bubble-cta">Start chat →</span>
                </>
              )}
            </a>
          </div>
        )}

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="fab fab-wa"
          aria-label="Chat with us on WhatsApp"
          onClick={() => bubble && dismissBubble()}
        >
          <span className="fab-wa-pulse" aria-hidden="true" />
          <span className="fab-wa-pulse fab-wa-pulse-2" aria-hidden="true" />
          <WhatsAppIcon />
          <span className="fab-tip">Chat on WhatsApp</span>
          {bubble && <span className="fab-badge" aria-hidden="true">1</span>}
        </a>
      </div>

      <button
        type="button"
        className={`fab fab-top ${showTop ? 'is-visible' : ''} ${launching ? 'is-launching' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <svg className="fab-ring" viewBox="0 0 56 56" aria-hidden="true">
          <circle className="fab-ring-track" cx="28" cy="28" r={RING_R} />
          <circle
            className="fab-ring-fill"
            cx="28"
            cy="28"
            r={RING_R}
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - progress)}
          />
        </svg>
        <span className="fab-top-arrow" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </span>
        <span className="fab-top-percent" aria-hidden="true">{percent}%</span>
        <span className="fab-tip">Back to top</span>
      </button>
    </div>
  );
}
