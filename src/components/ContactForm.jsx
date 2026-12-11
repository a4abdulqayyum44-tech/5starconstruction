import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { services, propertyTypes } from '../data/content.js';

const emptyForm = { name: '', phone: '', email: '', service: '', property: '', message: '' };

// Enquiry / quote form. Links like /contact?service=Plumbing%20Services preselect the service.
export default function ContactForm() {
  const [params] = useSearchParams();
  const preset = services.some((s) => s.title === params.get('service')) ? params.get('service') : '';

  const [form, setForm] = useState({ ...emptyForm, service: preset });
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      setValidated(true);
      e.currentTarget.querySelector(':invalid')?.focus();
      return;
    }
    // TODO: connect to a backend / email service (e.g. Formspree, EmailJS or your own API).
    console.info('Enquiry', form);
    setSubmitted(true);
  };

  const reset = () => {
    setForm(emptyForm);
    setValidated(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="contact-success" role="status">
        <div className="quote-success-icon" aria-hidden="true">★</div>
        <h3 className="section-title fs-2">Thank you, {form.name.split(' ')[0]}!</h3>
        <p className="text-soft mb-4">
          We've received your enquiry and will contact you shortly to discuss your requirements and arrange a site
          inspection.
        </p>
        <button type="button" className="btn btn-outline-navy" onClick={reset}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate className={`row g-3 contact-form ${validated ? 'was-validated' : ''}`} onSubmit={handleSubmit}>
      <div className="col-md-6">
        <label htmlFor="c-name" className="form-label">Full name *</label>
        <input id="c-name" name="name" className="form-control" autoComplete="name" required value={form.name} onChange={update} />
        <div className="invalid-feedback">Please enter your name.</div>
      </div>
      <div className="col-md-6">
        <label htmlFor="c-phone" className="form-label">Phone number *</label>
        <input
          id="c-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="form-control"
          required
          pattern="[0-9+\-\s()]{7,}"
          value={form.phone}
          onChange={update}
        />
        <div className="invalid-feedback">Please enter a valid phone number.</div>
      </div>
      <div className="col-md-6">
        <label htmlFor="c-email" className="form-label">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" className="form-control" value={form.email} onChange={update} />
        <div className="invalid-feedback">Please enter a valid email address.</div>
      </div>
      <div className="col-md-6">
        <label htmlFor="c-service" className="form-label">Service required *</label>
        <select id="c-service" name="service" className="form-select" required value={form.service} onChange={update}>
          <option value="">Choose a service…</option>
          {services.map((s) => (
            <option key={s.title} value={s.title}>{s.title}</option>
          ))}
          <option value="Other">Other / not sure</option>
        </select>
        <div className="invalid-feedback">Please choose a service.</div>
      </div>
      <div className="col-12">
        <label htmlFor="c-property" className="form-label">Property type</label>
        <select id="c-property" name="property" className="form-select" value={form.property} onChange={update}>
          <option value="">Choose a property type…</option>
          {propertyTypes.map((p) => (
            <option key={p.title} value={p.title}>{p.title}</option>
          ))}
        </select>
      </div>
      <div className="col-12">
        <label htmlFor="c-message" className="form-label">Project details</label>
        <textarea
          id="c-message"
          name="message"
          rows="5"
          className="form-control"
          placeholder="Location, scope of work, timeline…"
          value={form.message}
          onChange={update}
        />
      </div>
      <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-3 pt-2">
        <p className="small text-soft mb-0">* Required fields. We'll only use your details to respond to your enquiry.</p>
        <button type="submit" className="btn btn-brand btn-wide btn-tall">
          Send Enquiry <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
