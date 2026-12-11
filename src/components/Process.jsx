import Eyebrow from './Eyebrow.jsx';
import { processSteps } from '../data/content.js';

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="site-container">
        <div className="reveal">
          <Eyebrow>How We Work</Eyebrow>
          <h2 className="section-title mb-5" style={{ maxWidth: '20ch' }}>
            A Simple &amp; Professional Approach to Every Project
          </h2>
        </div>

        <ol className="process-grid reveal-group">
          {processSteps.map((step, i) => {
            const last = i === processSteps.length - 1;
            return (
              <li key={step.title} className={`process-step ${last ? 'is-final' : ''}`}>
                <p className="process-num">Step {String(i + 1).padStart(2, '0')}</p>
                <h3>{step.title}</h3>
                <p className="mb-0">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
