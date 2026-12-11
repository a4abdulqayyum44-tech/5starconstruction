import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Collapse } from 'bootstrap';
import { navLinks } from '../data/content.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  // Add a shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after a link is tapped.
  const closeMenu = () => {
    const el = menuRef.current;
    if (el && el.classList.contains('show')) {
      Collapse.getOrCreateInstance(el, { toggle: false }).hide();
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar navbar-expand-xl site-container">
        <Link to="/" className="navbar-brand me-auto py-0" onClick={closeMenu}>
          <img
            src="/img/logo.webp"
            alt="5 Star Constructions — Plumbing, Civil, Painting & Waterproofing"
            className="brand-logo"
            width="720"
            height="166"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav" ref={menuRef}>
          <ul className="navbar-nav ms-auto align-items-xl-center gap-xl-4">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className="nav-link" onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item ms-xl-2 mt-2 mt-xl-0 mb-3 mb-xl-0">
              <Link to="/contact" className="btn btn-brand" onClick={closeMenu}>
                Get a Free Quote
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
