import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Eyebrow from '../components/Eyebrow.jsx';
import Icon from '../components/Icons.jsx';
import ImageSlot from '../components/ImageSlot.jsx';
import Work from '../components/Work.jsx';
import Process from '../components/Process.jsx';
import QuoteCta from '../components/QuoteCta.jsx';
import useReveal from '../hooks/useReveal.js';
import { services } from '../data/content.js';

const pad = (n) => String(n).padStart(2, '0');

export default function ServicesPage() {
  useReveal();

  useEffect(() => {
    document.title = 'Our Services | 5 Star Constructions';
  }, []);

  return (
    <main>
      <PageHero
        crumb="Services"
        eyebrow="Our Professional Services"
        title={
          <>
            Complete Solutions <span className="text-brand">Under One Roof.</span>
          </>
        }
        intro="Whether you are constructing a new property, renovating an existing space or looking for reliable maintenance services, 5 Star Constructions has the experience and expertise to get the job done."
        stats={[
          { value: pad(services.length), label: 'Core services' },
          { value: '05', label: 'Property types served' },
          { value: '23+', label: 'Years of experience', accent: true },
        ]}
      />

      <section className="section pb-0">
        <div className="site-container">
          <nav className="service-jump reveal" aria-label="Jump to a service">
            {services.map((s, i) => (
              <Link key={s.id} to={`#${s.id}`} className="service-jump-link">
                <span className="service-num">{pad(i + 1)}</span>
                <Icon name={s.icon} size={22} className="text-brand" />
                <span>{s.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          {services.map((s, i) => (
            <article id={s.id} key={s.id} className={`service-detail reveal ${i % 2 ? 'is-flipped' : ''}`}>
              <figure className="service-detail-img">
                <ImageSlot src={s.image} alt={s.title} placeholder={`${s.title} photo`} />
                <span className="service-detail-badge">{pad(i + 1)}</span>
              </figure>
              <div className="service-detail-body">
                <Eyebrow>Service {pad(i + 1)} / {pad(services.length)}</Eyebrow>
                <h2 className="section-title service-detail-title">{s.title}</h2>
                <p className="body-lg text-soft">{s.body}</p>
                <ul className="check-list">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={18} />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="btn btn-brand btn-wide mt-2">
                  Request this service <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="bg-white border-navy-y">
        <Work />
      </div>
      <Process />
      <QuoteCta />
    </main>
  );
}
