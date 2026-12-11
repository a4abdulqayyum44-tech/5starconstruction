import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Faq from '../components/Faq.jsx';
import ContactDetails from '../components/ContactDetails.jsx';
import Process from '../components/Process.jsx';
import QuoteCta from '../components/QuoteCta.jsx';
import useReveal from '../hooks/useReveal.js';

export default function FaqPage() {
  useReveal();

  useEffect(() => {
    document.title = 'FAQ | 5 Star Constructions';
  }, []);

  return (
    <main>
      <PageHero
        crumb="FAQ"
        eyebrow="Help & Answers"
        title={
          <>
            Questions? <span className="text-brand">We've Got Answers.</span>
          </>
        }
        intro="Answers to the questions we hear most often about our services, experience and how we work."
      />

      <Faq
        title="Common Questions"
        aside={
          <div className="faq-help bg-navy text-white">
            <h3>Still have a question?</h3>
            <p className="text-white-soft">Our team is happy to help. Reach us directly or send an enquiry.</p>
            <ContactDetails variant="dark" showHours={false} />
            <Link to="/contact" className="btn btn-brand btn-wide mt-3">
              Contact Us <span aria-hidden="true">→</span>
            </Link>
          </div>
        }
      />

      <hr className="navy-rule site-container-rule" />
      <Process />
      <QuoteCta />
    </main>
  );
}
