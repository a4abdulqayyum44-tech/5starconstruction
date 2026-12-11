import { Link } from 'react-router-dom';
import Eyebrow from './Eyebrow.jsx';
import CountUp from './CountUp.jsx';

const stats = [
  { value: '2003', label: 'Plumbing begins' },
  { value: '2008', label: 'Civil work added' },
  { value: '06', label: 'Core services', accent: true },
];

export default function About({ showLink = true }) {
  return (
    <section id="about" className="section">
      <div className="site-container">
        <div className="row gy-5 gx-lg-5">
          <div className="col-lg-6 pe-lg-5 reveal">
            <Eyebrow>About Us</Eyebrow>
            <h2 className="section-title">Building Trust Through Quality Work Since 2003</h2>
            <p className="pull-quote">
              Understand the client's needs, deliver quality work and build long-lasting relationships through
              trust and commitment.
            </p>
          </div>

          <div className="col-lg-6 ps-lg-5 body-lg reveal">
            <p>
              5 Star Constructions is a professional service provider specializing in plumbing, civil
              construction, painting and waterproofing solutions. Our journey began in 2003 with plumbing
              services, built on a commitment to reliable workmanship and customer satisfaction.
            </p>
            <p>
              As our experience and expertise grew, we expanded into civil construction and related services in
              2008. Today, we offer comprehensive property maintenance, renovation and construction solutions
              under one roof.
            </p>
            <p>
              We work with individual homeowners, builders, contractors, commercial establishments and housing
              societies, handling projects of different sizes and requirements.
            </p>

            <div className="row g-0 about-stats reveal-group">
              {stats.map((s, i) => (
                <div className="col-4 about-stat" key={s.label}>
                  <p className={`about-stat-value ${s.accent ? 'text-brand' : ''}`}>
                    <CountUp to={Number(s.value)} from={s.value.length === 4 ? 1950 : 0} pad={s.value.length} delay={i * 150} />
                  </p>
                  <p className="about-stat-label">{s.label}</p>
                </div>
              ))}
            </div>

            {showLink && (
              <Link to="/about" className="btn btn-outline-navy btn-wide mt-4">
                Know More About Us <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
