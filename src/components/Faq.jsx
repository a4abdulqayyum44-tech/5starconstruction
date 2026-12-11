import { Link } from 'react-router-dom';
import Eyebrow from './Eyebrow.jsx';
import { faqs } from '../data/content.js';

// FAQ accordion. `limit` shows only the first N questions (with a link to the full FAQ page);
// `aside` renders extra content under the heading in the left column.
export default function Faq({ limit, aside, title = 'Frequently Asked Questions' }) {
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section id="faq" className="section">
      <div className="site-container">
        <div className="row gy-4 gx-lg-5">
          <div className="col-lg-5 pe-lg-5 reveal">
            <div className={aside ? 'faq-aside' : ''}>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="section-title">{title}</h2>
              {limit && faqs.length > limit && (
                <Link to="/faq" className="btn btn-outline-navy btn-wide mt-4">
                  View All FAQs <span aria-hidden="true">→</span>
                </Link>
              )}
              {aside}
            </div>
          </div>

          <div className="col-lg-7 reveal">
            <div className="accordion faq" id="faqAccordion">
              {items.map((item, i) => {
                const open = i === 0;
                const id = `faq-${i}`;
                return (
                  <div className="accordion-item" key={id}>
                    <h3 className="accordion-header">
                      <button
                        className={`accordion-button ${open ? '' : 'collapsed'}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${id}`}
                        aria-expanded={open}
                        aria-controls={id}
                      >
                        {item.q}
                        <span className="faq-plus" aria-hidden="true">+</span>
                      </button>
                    </h3>
                    <div id={id} className={`accordion-collapse collapse ${open ? 'show' : ''}`} data-bs-parent="#faqAccordion">
                      <div className="accordion-body">{item.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
