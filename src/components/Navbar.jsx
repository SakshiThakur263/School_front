import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on route change / scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/academics', label: 'Academics' },
    { to: '/admission', label: 'Admission' },
    { to: '/facilities', label: 'Facilities' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="desktop-nav">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={({ isActive }) => isActive ? 'active' : ''}>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/admin"
              className={({ isActive }) => isActive ? 'active' : ''}
              style={{ color: 'var(--secondary)', border: '1px solid var(--secondary)', padding: '4px 12px', borderRadius: '12px' }}
            >
              Admin
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Hamburger Button (Mobile) */}
      <button
        id="hamburger-menu-btn"
        className={`hamburger-btn${isOpen ? ' open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav${isOpen ? ' open' : ''}`} role="dialog" aria-label="Navigation menu">
        <div className="mobile-nav-backdrop" onClick={closeMenu} />
        <div className="mobile-nav-panel">
          <button className="mobile-nav-close" onClick={closeMenu} aria-label="Close menu">
            <X size={20} />
          </button>

          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--secondary)', fontWeight: '700', marginBottom: '4px' }}>
              St. Norbert School
            </p>
            <p style={{ fontSize: '12px', color: 'var(--neutral-700)' }}>Navigate our website</p>
          </div>

          <ul className="mobile-nav-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => isActive ? 'active' : ''}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li style={{ marginTop: '8px', borderTop: '1px solid var(--neutral-200)', paddingTop: '12px' }}>
              <NavLink
                to="/admin"
                className={({ isActive }) => isActive ? 'active' : ''}
                onClick={closeMenu}
                style={{ color: 'var(--secondary)', fontWeight: '700' }}
              >
                Admin Portal
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
