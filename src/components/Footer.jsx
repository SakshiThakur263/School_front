import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <GraduationCap size={32} style={{ color: 'var(--accent)' }} />
              <h3 style={{ color: 'white', fontSize: '20px' }}>St. Norbert School</h3>
            </div>
            <p>Affiliated to CBSE, Bahraich. Providing premium quality education built on values, character, and academic excellence.</p>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/admission">Admissions</Link></li>
              <li><Link to="/facilities">School Facilities</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Contact Info</h4>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={16} /> Bahraich, Uttar Pradesh, India - 271801
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={16} /> +91 94507 72233
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={16} /> info@stnorbertschoolbahraich.in
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} St. Norbert School Bahraich. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
