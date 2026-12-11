import Icon from './Icons.jsx';
import { contactInfo } from '../data/content.js';

// Phone / email / address / hours list. `variant="dark"` for navy backgrounds.
export default function ContactDetails({ variant = 'light', showHours = true }) {
  const items = [
    { icon: 'phone', label: 'Call us', value: contactInfo.phone, href: contactInfo.phoneHref },
    { icon: 'mail', label: 'Email us', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: 'pin', label: 'Visit us', value: contactInfo.address.join(', '), href: contactInfo.mapsUrl, external: true },
  ];
  if (showHours) items.push({ icon: 'clock', label: 'Working hours', value: contactInfo.hours });

  return (
    <ul className={`contact-details contact-details-${variant}`}>
      {items.map((item) => {
        const content = (
          <>
            <span className="contact-details-icon">
              <Icon name={item.icon} size={22} />
            </span>
            <span>
              <span className="contact-details-label">{item.label}</span>
              <span className="contact-details-value">{item.value}</span>
            </span>
          </>
        );
        return (
          <li key={item.label}>
            {item.href ? (
              <a href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {content}
              </a>
            ) : (
              <div>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
