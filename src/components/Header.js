import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

/**
 * Header component with navigation.
 * Includes skip-to-content link, logo, and responsive hamburger menu.
 */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu  = () => setMenuOpen(false);

  return (
    <>
      {/* Accessibility: skip navigation */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header className="header" role="banner">
        <div className="container header__inner">
          {/* Logo */}
          <Link to="/" className="header__logo" aria-label="Little Lemon – go to homepage">
            <span className="logo-mark" aria-hidden="true">🍋</span>
            <div className="logo-text">
              <span className="logo-name">Little Lemon</span>
              <span className="logo-city">Chicago</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation">
            <ul className="header__nav" role="list">
              <li><NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
              <li><NavLink to="/booking" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Reservations</NavLink></li>
              <li><a href="#menu" className="nav-link">Menu</a></li>
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </nav>

          {/* Mobile hamburger */}
          <button
            className={`header__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </button>
        </div>

        {/* Mobile menu */}
        <nav
          id="mobile-menu"
          className={`header__mobile-nav ${menuOpen ? 'header__mobile-nav--open' : ''}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          <ul role="list">
            <li><NavLink to="/" end onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
            <li><NavLink to="/booking" onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Reservations</NavLink></li>
            <li><a href="#menu" onClick={closeMenu} className="nav-link">Menu</a></li>
            <li><a href="#about" onClick={closeMenu} className="nav-link">About</a></li>
            <li><a href="#contact" onClick={closeMenu} className="nav-link">Contact</a></li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
