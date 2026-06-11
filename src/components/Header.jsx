import React from 'react';
import { Mail, Phone, Clock, GraduationCap } from 'lucide-react';
import Navbar from './Navbar';

const Header = () => {
  return (
    <header>
      {/* Top Header Bar */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-info">
            <span>
              <Phone size={14} /> +91 94507 72233
            </span>
            <span>
              <Mail size={14} /> info@stnorbertschoolbahraich.in
            </span>
          </div>
          <div className="header-top-info">
            <span>
              <Clock size={14} /> Summer: 7:30 AM - 1:30 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <div className="header-main">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo-container">
            <div className="logo-icon">
              <GraduationCap size={28} />
            </div>
            <div className="logo-text">
              <h1>ST. NORBERT SCHOOL</h1>
              <p>Bahraich • Affiliated to CBSE</p>
            </div>
          </div>
          <Navbar />
        </div>
      </div>
    </header>
  );
};

export default Header;
