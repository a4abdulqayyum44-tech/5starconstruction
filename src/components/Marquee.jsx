import { services } from '../data/content.js';

// Endless scrolling band of service names. The list is rendered twice so the loop is seamless.
export default function Marquee() {
  const items = services.map((s) => s.title);

  const track = (hidden) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span className="marquee-item" key={t}>
          {t}
          <span className="marquee-star" aria-hidden="true">★</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" role="presentation">
      <div className="marquee-inner">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
