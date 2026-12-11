import { useEffect } from 'react';
import PageHero from '../components/PageHero.jsx';
import About from '../components/About.jsx';
import Eyebrow from '../components/Eyebrow.jsx';
import Icon from '../components/Icons.jsx';
import ImageSlot from '../components/ImageSlot.jsx';
import Journey from '../components/Journey.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import QuoteCta from '../components/QuoteCta.jsx';
import useReveal from '../hooks/useReveal.js';
import { clientTypes, heroImages } from '../data/content.js';

const approach = [
  {
    title: 'Understand the client’s needs',
    text: 'Every project starts with listening — we discuss your requirements, expectations and scope of work before anything else.',
  },
  {
    title: 'Deliver quality work',
    text: 'Skilled workmanship, careful planning and attention to detail at every stage of execution.',
  },
  {
    title: 'Build long-lasting relationships',
    text: 'We earn repeat work and referrals through trust, commitment and dependable service.',
  },
];

export default function AboutPage() {
  useReveal();

  useEffect(() => {
    document.title = 'About Us | 5 Star Constructions';
  }, []);

  return (
    <main>
      <PageHero
        crumb="About Us"
        eyebrow="About 5 Star Constructions"
        title={
          <>
            Two Decades of <span className="text-brand">Trusted Workmanship.</span>
          </>
        }
        intro="From a plumbing service started in 2003 to a complete construction and property maintenance company — built one satisfied customer at a time."
        stats={[
          { value: '2003', label: 'Plumbing begins' },
          { value: '2008', label: 'Civil work added' },
          { value: '23+', label: 'Years of experience', accent: true },
        ]}
      />

      <About showLink={false} />

      <section className="section bg-white border-navy-y">
        <div className="site-container">
          <div className="row gy-4 gx-lg-5 align-items-end mb-5 reveal">
            <div className="col-lg-6 pe-lg-5">
              <Eyebrow>Our Approach</Eyebrow>
              <h2 className="section-title">What Guides Every Project We Take On</h2>
            </div>
            <div className="col-lg-6 ps-lg-5">
              <p className="body-lg text-soft mb-0">
                Our goal is simple: understand the client's needs, deliver quality work and build long-lasting
                relationships through trust and commitment.
              </p>
            </div>
          </div>
          <div className="row g-1 reveal">
            {approach.map((a, i) => (
              <div className="col-md-4" key={a.title}>
                <div className={`approach-card ${i === 1 ? 'is-accent' : ''}`}>
                  <p className="approach-num">0{i + 1}</p>
                  <h3>{a.title}</h3>
                  <p className="mb-0">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="row gy-5 gx-lg-5 align-items-center">
            <div className="col-lg-6 reveal">
              <figure className="about-photo">
                <ImageSlot src={heroImages.secondary} alt="5 Star Constructions team at work on site" />
              </figure>
            </div>
            <div className="col-lg-6 ps-lg-5 reveal">
              <Eyebrow>Who We Work With</Eyebrow>
              <h2 className="section-title mb-4">Projects of Every Size and Requirement</h2>
              <p className="body-lg text-soft">
                We work with a wide range of clients and handle projects of different sizes — from a single
                bathroom repair to complete building renovation for housing societies.
              </p>
              <ul className="check-list check-list-lg">
                {clientTypes.map((c) => (
                  <li key={c}>
                    <Icon name="check" size={20} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Journey />
      <WhyChooseUs />
      <QuoteCta />
    </main>
  );
}
