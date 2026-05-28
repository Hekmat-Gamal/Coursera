import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

/**
 * Footer component with nav links, contact info, and social links.
 */
function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" aria-label="Little Lemon home">
            <span className="footer__logo-mark" aria-hidden="true">🍋</span>
            <span className="footer__logo-name">Little Lemon</span>
          </Link>
          <p className="footer__tagline">
            A family-owned Mediterranean restaurant in the heart of Chicago.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <h3 className="footer__heading">Navigation</h3>
          <ul role="list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* Contact */}
        <address className="footer__contact">
          <h3 className="footer__heading">Contact</h3>
          <ul role="list">
            <li>
              <span aria-label="Address">📍</span>
              <span>263 Lemon Blvd, Chicago, IL 60601</span>
            </li>
            <li>
              <span aria-label="Phone">📞</span>
              <a href="tel:+13125550123">(312) 555-0123</a>
            </li>
            <li>
              <span aria-label="Email">✉️</span>
              <a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a>
            </li>
          </ul>
        </address>

        {/* Social */}
        <div className="footer__social">
          <h3 className="footer__heading">Follow Us</h3>
          <ul role="list" className="footer__social-links">
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Follow Little Lemon on Instagram">Instagram</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Follow Little Lemon on Facebook">Facebook</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Follow Little Lemon on Twitter">Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
