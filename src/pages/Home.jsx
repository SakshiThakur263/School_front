import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, BookOpen, Bell, Sparkles } from 'lucide-react';

const Home = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [enquiry, setEnquiry] = useState({ name: '', email: '', phone: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    fetch('/api/announcements')
      .then(res => res.json())
      .then(data => setAnnouncements(data.slice(0, 3)))
      .catch(err => console.log('Error fetching announcements:', err));
  }, []);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ type: '', message: '' });
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(enquiry)
      });
      const data = await res.json();
      if (res.ok) {
        setFormStatus({ type: 'success', message: 'Thank you for your interest! We will get in touch shortly.' });
        setEnquiry({ name: '', email: '', phone: '', message: '' });
      } else {
        setFormStatus({ type: 'error', message: data.error || 'Something went wrong.' });
      }
    } catch (err) {
      setFormStatus({ type: 'error', message: 'Failed to connect to the server.' });
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2>Molding Leaders, Scholars & Innovators for Tomorrow</h2>
          <p>Affiliated to CBSE, St. Norbert School Bahraich offers a nurturing environment focused on academic excellence, deep moral values, and creative capability.</p>
          <div className="hero-buttons">
            <Link to="/admission" className="btn btn-primary">Admissions Open 2026-27 <ArrowRight size={18} /></Link>
            <Link to="/about" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Learn More</Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>An Introduction</p>
              <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>Excellence In Education</h2>
              <p style={{ marginBottom: '20px', color: 'var(--neutral-700)' }}>
                St. Norbert School is a co-educational day school established to provide premium standard education that fosters intellect, builds character, and cultivates creativity. Our holistic curriculum ensures our learners are prepared for global challenges.
              </p>
              <p style={{ marginBottom: '30px', color: 'var(--neutral-700)' }}>
                Guided by experienced mentors, state-of-the-art facilities, and strong community engagement, we build the foundation for lifelong success.
              </p>
              <Link to="/about" className="btn btn-primary">Read Our Story</Link>
            </div>
            <div style={{ position: 'relative' }}>
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80" alt="School Campus" style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)' }} />
              <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', backgroundColor: 'var(--secondary)', color: 'white', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: 'var(--shadow-lg)' }}>
                <Sparkles size={32} style={{ color: 'var(--accent)' }} />
                <div>
                  <h4 style={{ color: 'white', fontSize: '18px' }}>15+ Years</h4>
                  <p style={{ color: 'var(--neutral-200)', fontSize: '12px' }}>Academic Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats / Info */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
            <div>
              <BookOpen size={48} style={{ margin: '0 auto 16px auto', color: 'var(--accent)' }} />
              <h3 style={{ color: 'white', fontSize: '28px' }}>CBSE</h3>
              <p style={{ color: 'var(--neutral-300)' }}>Standard Curriculum</p>
            </div>
            <div>
              <Trophy size={48} style={{ margin: '0 auto 16px auto', color: 'var(--accent)' }} />
              <h3 style={{ color: 'white', fontSize: '28px' }}>100%</h3>
              <p style={{ color: 'var(--neutral-300)' }}>Board Exam Success</p>
            </div>
            <div>
              <Trophy size={48} style={{ margin: '0 auto 16px auto', color: 'var(--accent)' }} />
              <h3 style={{ color: 'white', fontSize: '28px' }}>30+</h3>
              <p style={{ color: 'var(--neutral-300)' }}>Co-curricular Activities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '50px' }}>
            <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>Stay Updated</span>
            <h2 style={{ fontSize: '36px', marginTop: '8px' }}>Latest Announcements</h2>
          </div>
          <div className="card-grid">
            {announcements.map((ann, index) => (
              <div key={ann._id || index} className="card">
                <div className="card-img" style={{ backgroundImage: `url(${ann.imageUrl || 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80'})` }}>
                  <span className="card-tag">Latest</span>
                </div>
                <div className="card-body">
                  <span style={{ fontSize: '13px', color: 'var(--secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                    <Bell size={14} /> {new Date(ann.date).toLocaleDateString()}
                  </span>
                  <h3>{ann.title}</h3>
                  <p>{ann.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="section" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '50px' }}>
            <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>Admission & Queries</span>
            <h2 style={{ fontSize: '36px', marginTop: '8px' }}>Enquiry Registration Form</h2>
            <p style={{ color: 'var(--neutral-700)', marginTop: '8px' }}>Have questions? Send us an inquiry and our team will get in touch with you.</p>
          </div>
          
          <div className="enquiry-card">
            {formStatus.message && (
              <div style={{
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '24px',
                color: 'white',
                backgroundColor: formStatus.type === 'success' ? 'var(--secondary)' : '#ef4444',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                {formStatus.message}
              </div>
            )}
            
            <form onSubmit={handleEnquirySubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="Enter your name"
                  value={enquiry.name}
                  onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  placeholder="Enter email"
                  value={enquiry.email}
                  onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  required
                  className="form-control"
                  placeholder="Enter phone number"
                  value={enquiry.phone}
                  onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Inquiry Message</label>
                <textarea
                  required
                  rows="4"
                  className="form-control"
                  placeholder="Tell us what you would like to know..."
                  value={enquiry.message}
                  onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
