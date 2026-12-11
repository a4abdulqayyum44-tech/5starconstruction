import { Link } from 'react-router-dom';

export default function QuoteCta() {
  return (
    <section id="quote" className="section bg-brand text-white">
      <div className="site-container">
        <div className="row gy-5 gx-lg-5 align-items-end reveal">
          <div className="col-lg-6 pe-lg-5">
            <p className="cta-kicker">Planning a Construction or Renovation Project?</p>
            <h2 className="cta-title reveal-group">
              <span>Let's Build</span>
              <span>Something Strong</span>
              <span>Together.</span>
            </h2>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <p className="cta-text">
              Whether you need plumbing, civil construction, painting or waterproofing services, 5 Star
              Constructions is ready to help with your next project.
            </p>
            <Link to="/contact" className="btn btn-navy btn-wide btn-tall btn-shine">
              Get a Free Quote <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
