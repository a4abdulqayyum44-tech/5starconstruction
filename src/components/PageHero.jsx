import { Link } from 'react-router-dom';
import Eyebrow from './Eyebrow.jsx';

// Navy banner at the top of every inner page: breadcrumb, title, intro and optional stats.
export default function PageHero({ crumb, eyebrow, title, intro, stats }) {
  return (
    <section className="page-hero bg-navy text-white">
      <div className="site-container">
        <nav aria-label="breadcrumb" className="page-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <div className="row gy-4 gx-lg-5 align-items-end">
          <div className="col-lg-7 pe-lg-5">
            <Eyebrow light>{eyebrow}</Eyebrow>
            <h1 className="page-hero-title">{title}</h1>
          </div>
          {intro && (
            <div className="col-lg-5">
              <p className="body-lg text-white-soft mb-0">{intro}</p>
            </div>
          )}
        </div>
        {stats ? (
          <div className="page-hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <p className={`page-hero-stat ${s.accent ? 'text-brand' : ''}`}>{s.value}</p>
                <p className="small-caps mb-0">{s.label}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="page-hero-spacer" />
        )}
      </div>
    </section>
  );
}
