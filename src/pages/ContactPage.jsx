import { useEffect } from 'react';
import PageHero from '../components/PageHero.jsx';
import Eyebrow from '../components/Eyebrow.jsx';
import ContactForm from '../components/ContactForm.jsx';
import ContactDetails from '../components/ContactDetails.jsx';
import useReveal from '../hooks/useReveal.js';
import { contactInfo } from '../data/content.js';

export default function ContactPage() {
  useReveal();

  useEffect(() => {
    document.title = 'Contact Us | 5 Star Constructions';
  }, []);

  const mapQuery = encodeURIComponent(contactInfo.address.join(', '));

  return (
    <main>
      <PageHero
        crumb="Contact Us"
        eyebrow="Get in Touch"
        title={
          <>
            Let's Talk About <span className="text-brand">Your Project.</span>
          </>
        }
        intro="Tell us what you need — plumbing, civil construction, painting or waterproofing. We'll get back to you to discuss your requirements and arrange a site inspection and estimate."
      />

      <section className="section">
        <div className="site-container">
          <div className="row gy-5 gx-lg-5">
            <div className="col-lg-5 reveal">
              <div className="contact-aside">
                <Eyebrow>Contact Information</Eyebrow>
                <h2 className="section-title mb-4">Reach Us Directly</h2>
                <p className="body-lg text-soft mb-4">
                  Prefer to talk? Call or email us, or visit our office during working hours.
                </p>
                <ContactDetails />
                <a href={contactInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-navy btn-wide mt-4">
                  Get Directions <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="col-lg-7 reveal">
              <div className="contact-card" id="enquiry">
                <Eyebrow>Free Quote</Eyebrow>
                <h2 className="contact-card-title">Send Us an Enquiry</h2>
                <p className="text-soft mb-4">Fill in the form and our team will contact you shortly.</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-map" aria-label="Map">
        <iframe
          title="5 Star Constructions location"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}
