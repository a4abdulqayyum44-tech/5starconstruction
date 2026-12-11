import Eyebrow from './Eyebrow.jsx';
import { milestones } from '../data/content.js';

export default function Journey() {
  return (
    <section id="journey" className="section bg-navy text-white">
      <div className="site-container">
        <div className="row gy-4 gx-lg-5 align-items-end mb-5 pb-lg-3 reveal">
          <div className="col-lg-6 pe-lg-5">
            <Eyebrow light>Our Journey Since 2003</Eyebrow>
            <h2 className="section-title text-white">
              Growing with Experience. <span className="text-brand">Building with Trust.</span>
            </h2>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <p className="body-lg text-white-soft mb-0">
              Our journey reflects years of hard work, continuous growth and dedication to quality services.
            </p>
          </div>
        </div>

        <div className="row g-0 timeline reveal-group">
          {milestones.map((m) => (
            <div className={`col-md-4 timeline-item ${m.current ? 'is-current' : ''}`} key={m.year}>
              <span className="timeline-marker" />
              <p className={`timeline-year ${m.current ? 'is-solid' : ''}`}>{m.year}</p>
              <h3>{m.title}</h3>
              <p className="text-white-soft">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
