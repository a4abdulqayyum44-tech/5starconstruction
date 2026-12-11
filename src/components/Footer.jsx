import { Link } from 'react-router-dom';
import ContactDetails from './ContactDetails.jsx';
import { navLinks, services } from '../data/content.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="row gy-5 footer-top">
          <div className="col-md-6 col-lg-3">
            <Link to="/" className="footer-logo d-block">
              <img src="/img/logo.webp" alt="5 Star Constructions" width="720" height="166" />
            </Link>
            <p className="mt-4 mb-0">
              Plumbing, civil construction, painting and waterproofing for homes, bungalows, buildings and housing
              societies — since 2003.
            </p>
          </div>
          <div className="col-6 col-md-3 col-lg-3">
            <p className="footer-heading">Services</p>
            <ul className="list-unstyled footer-list">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-6 col-md-3 col-lg-2">
            <p className="footer-heading">Explore</p>
            <ul className="list-unstyled footer-list">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6 col-lg-4">
            <p className="footer-heading">Get in touch</p>
            <ContactDetails variant="dark" />
            <Link to="/contact" className="btn btn-brand mt-4">
              Get a Free Quote →
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} 5 Star Constructions. All rights reserved.</span>
          <span>Plumbing · Civil · Painting · Waterproofing — Since 2003</span>
        </div>
      </div>
    </footer>
  );
}
