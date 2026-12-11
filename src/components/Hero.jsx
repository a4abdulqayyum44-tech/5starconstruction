import { Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import ImageSlot from './ImageSlot.jsx';
import CountUp from './CountUp.jsx';
import { heroImages, quickServices } from '../data/content.js';

// `--d` sets each element's entrance delay (see "Home page animations" in index.css).
const delay = (ms) => ({ '--d': `${ms}ms` });

export default function Hero() {
  return (
    <section id="top" className="hero bg-navy text-white">
      <div className="hero-glow" aria-hidden="true" />
      <div className="site-container">
        <div className="row g-0 hero-row">
          <div className="col-lg-6 hero-copy">
            <span className="eyebrow eyebrow-light mb-4 mb-lg-5 ha ha-fade" style={delay(100)}>
              Since 2003 · 23+ Years of Experience
            </span>
            <h1 className="hero-title">
              <span className="hero-line"><span className="ha ha-rise" style={delay(200)}>Building Strong</span></span>
              <span className="hero-line"><span className="ha ha-rise" style={delay(320)}>Foundations.</span></span>
              <span className="hero-line hero-title-accent">
                <span className="ha ha-rise" style={delay(460)}>Delivering Quality Workmanship.</span>
              </span>
            </h1>
            <p className="hero-lead ha ha-up" style={delay(650)}>
              Reliable plumbing, civil construction, painting and waterproofing solutions for residential,
              commercial and industrial properties — from individual homes and bungalows to large buildings
              and housing societies.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4 pt-2 ha ha-up" style={delay(800)}>
              <Link to="/contact" className="btn btn-brand btn-wide btn-shine">
                Get a Free Quote <span aria-hidden="true" className="btn-arrow">→</span>
              </Link>
              <Link to="/services" className="btn btn-outline-light-brand">
                Explore Our Services
              </Link>
            </div>
          </div>

          <div className="col-lg-6 hero-visual">
            <div className="hero-grid">
              <figure className="hero-photo-main ha ha-wipe" style={delay(300)}>
                <ImageSlot eager src={heroImages.main} placeholder="Signature project photo" alt="5 Star Constructions project" className="kenburns" />
              </figure>
              <figure className="hero-photo-small ha ha-wipe-up" style={delay(650)}>
                <ImageSlot src={heroImages.secondary} placeholder="Site / team photo" alt="Our team on site" />
              </figure>
              <div className="hero-stat bg-brand ha ha-pop" style={delay(850)}>
                <span className="small-caps">Est. 2003</span>
                <div>
                  <p className="hero-stat-num">
                    <CountUp to={23} suffix="+" duration={1600} delay={900} />
                  </p>
                  <p className="hero-stat-label">Years building trust</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <div className="site-container">
          <div className="row g-0">
            {quickServices.map((s, i) => (
              <div className="col-6 col-md-3 ha ha-up" style={delay(1000 + i * 110)} key={s.label}>
                <Link to={`/services#${s.id}`} className="hero-strip-item">
                  <Icon name={s.icon} className="text-brand" />
                  <span>{s.label}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
