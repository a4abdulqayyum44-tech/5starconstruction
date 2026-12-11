import { Link } from 'react-router-dom';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icons.jsx';
import ImageSlot from './ImageSlot.jsx';
import { propertyTypes } from '../data/content.js';

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="site-container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5 reveal">
          <div>
            <Eyebrow>Our Work</Eyebrow>
            <h2 className="section-title mb-0">Serving Every Type of Property</h2>
          </div>
          <p className="body-lg text-soft mb-0" style={{ maxWidth: '46ch' }}>
            From small residential requirements to large-scale building projects, we provide services according
            to the needs of each property.
          </p>
        </div>

        <div className="work-grid reveal-group">
          {propertyTypes.map((p, i) => (
            <article key={p.title} className={`work-card ${p.featured ? 'work-card-featured' : ''}`}>
              <figure className="work-card-img">
                <ImageSlot src={p.image} alt={p.title} placeholder={p.placeholder} />
              </figure>
              <div className="work-card-caption">
                <span className="small-caps text-brand-light">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}

          <article className="work-card work-card-cta bg-brand text-white">
            <div className="d-flex justify-content-between align-items-start gap-3">
              <span className="small-caps">06 · Construction Projects</span>
              <Icon name="building" size={36} />
            </div>
            <div>
              <h3 className="work-cta-title">Civil construction and related project work.</h3>
              <Link to="/contact" className="link-underline-white">
                Discuss your project →
              </Link>
            </div>
          </article>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4 pt-2">
          <p className="text-soft mb-0">See more photos from our recent plumbing, civil, painting and interior projects.</p>
          <Link to="/gallery" className="btn btn-navy btn-wide">
            View Full Gallery <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
