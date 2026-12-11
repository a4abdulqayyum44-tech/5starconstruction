import { useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Services from '../components/Services.jsx';
import Work from '../components/Work.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Journey from '../components/Journey.jsx';
import Process from '../components/Process.jsx';
import QuoteCta from '../components/QuoteCta.jsx';
import Faq from '../components/Faq.jsx';
import Marquee from '../components/Marquee.jsx';
import useReveal from '../hooks/useReveal.js';

export default function Home() {
  useReveal();

  useEffect(() => {
    document.title = '5 Star Constructions | Plumbing, Civil, Painting & Waterproofing';
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Marquee />
      <Services />
      <Work />
      <WhyChooseUs />
      <Journey />
      <Process />
      <QuoteCta />
      <Faq limit={4} />
    </main>
  );
}
