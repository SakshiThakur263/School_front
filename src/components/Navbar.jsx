import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/academics" className={({ isActive }) => isActive ? 'active' : ''}>
            Academics
          </NavLink>
        </li>
        <li>
          <NavLink to="/admission" className={({ isActive }) => isActive ? 'active' : ''}>
            Admission
          </NavLink>
        </li>
        <li>
          <NavLink to="/facilities" className={({ isActive }) => isActive ? 'active' : ''}>
            Facilities
          </NavLink>
        </li>
        <li>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? 'active' : ''}>
            Gallery
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''} style={{ color: 'var(--secondary)', border: '1px solid var(--secondary)', padding: '4px 12px', borderRadius: '12px' }}>
            Admin
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
