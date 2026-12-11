import { useState } from 'react';
import { Link } from 'react-router-dom';
import Eyebrow from './Eyebrow.jsx';
import ImageSlot from './ImageSlot.jsx';
import { services } from '../data/content.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex];

  return (
    <section id="services" className="section bg-white border-navy-y">
      <div className="site-container">
        <div className="row gy-4 gx-lg-5 align-items-end mb-5 reveal">
          <div className="col-lg-6 pe-lg-5">
            <Eyebrow>Our Professional Services</Eyebrow>
            <h2 className="section-title">Complete Solutions for Your Construction &amp; Property Needs</h2>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <p className="body-lg text-soft mb-0">
              Whether you are constructing a new property, renovating an existing space or looking for reliable
              maintenance services, 5 Star Constructions has the experience and expertise to get the job done.
            </p>
          </div>
        </div>

        <div className="row gy-4 gx-lg-5 reveal">
          <div className="col-lg-6">
            <ol className="service-list" role="tablist" aria-label="Our services">
              {services.map((s, i) => {
                const on = i === activeIndex;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls="service-panel"
                      className={`service-row ${on ? 'is-active' : ''}`}
                      onClick={() => setActiveIndex(i)}
                    >
                      <span className="service-num">{pad(i + 1)}</span>
                      <span className="service-name">{s.title}</span>
                      <span className="service-arrow" aria-hidden="true">{on ? '→' : ''}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="col-lg-6">
            <div className="service-panel bg-navy text-white" id="service-panel" role="tabpanel">
              <figure className="service-panel-img" key={activeIndex}>
                <ImageSlot
                  src={active.image}
                  alt={active.title}
                  placeholder={`${active.title} photo`}
                />
              </figure>
              <div className="service-panel-body fade-in" key={`body-${activeIndex}`}>
                <span className="small-caps text-brand-light">Service {pad(activeIndex + 1)} / {pad(services.length)}</span>
                <h3 className="service-panel-title">{active.title}</h3>
                <p className="text-white-soft mb-0">{active.body}</p>
                <div className="d-flex flex-wrap gap-3 mt-2">
                  <Link to={`/contact?service=${encodeURIComponent(active.title)}`} className="btn btn-brand">
                    Request this service →
                  </Link>
                  <Link to={`/services#${active.id}`} className="btn btn-outline-light-brand">
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
