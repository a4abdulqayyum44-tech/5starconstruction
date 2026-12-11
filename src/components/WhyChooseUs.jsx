import Eyebrow from './Eyebrow.jsx';
import { reasons } from '../data/content.js';

export default function WhyChooseUs() {
  return (
    <section id="why" className="section pt-0">
      <div className="site-container">
        <hr className="navy-rule mb-section" />
        <div className="row gy-4 gx-lg-5 align-items-end mb-5 reveal">
          <div className="col-lg-6 pe-lg-5">
            <Eyebrow>Why Choose Us</Eyebrow>
            <h2 className="section-title">Your Trusted Partner for Quality Construction &amp; Maintenance</h2>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <p className="body-lg text-soft mb-0">
              Choosing the right contractor makes all the difference. At 5 Star Constructions, we focus on
              delivering dependable services with attention to quality, workmanship and customer requirements.
            </p>
          </div>
        </div>

        <div className="reason-grid reveal-group">
          {reasons.map((r) => (
            <div className="reason-card" key={r.title}>
              <span className="reason-star" aria-hidden="true">★</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
