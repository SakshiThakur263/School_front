import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ type: '', message: '' });
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setFormStatus({ type: 'success', message: 'Message sent successfully! We will contact you soon.' });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setFormStatus({ type: 'error', message: data.error || 'Something went wrong.' });
      }
    } catch (err) {
      setFormStatus({ type: 'error', message: 'Failed to connect to the server.' });
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '38px' }}>Contact Us</h2>
          <p style={{ color: 'var(--neutral-300)', marginTop: '8px' }}>Reach out to St. Norbert School Bahraich</p>
        </div>
      </section>

      {/* Info & Form */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '50px' }}>
            {/* Contact details */}
            <div>
              <h3 style={{ fontSize: '26px', marginBottom: '24px' }}>Get In Touch</h3>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>School Location</h4>
                  <p style={{ color: 'var(--neutral-700)', fontSize: '15px' }}>Bahraich, Uttar Pradesh, India - 271801</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4>Phone Number</h4>
                  <p style={{ color: 'var(--neutral-700)', fontSize: '15px' }}>+91 94507 72233</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email Address</h4>
                  <p style={{ color: 'var(--neutral-700)', fontSize: '15px' }}>info@stnorbertschoolbahraich.in</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                  <Clock size={24} />
                </div>
                <div>
                  <h4>Office Hours</h4>
                  <p style={{ color: 'var(--neutral-700)', fontSize: '15px' }}>9:00 AM to 12:00 PM (Monday - Saturday)</p>
                </div>
              </div>
            </div>

            {/* Direct message form */}
            <div style={{ background: 'white', padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
              <h3 style={{ fontSize: '24px', marginBottom: '20px' }}>Send Message</h3>
              
              {formStatus.message && (
                <div style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '20px',
                  color: 'white',
                  backgroundColor: formStatus.type === 'success' ? 'var(--secondary)' : '#ef4444',
                  fontWeight: '600',
                  textAlign: 'center',
                  fontSize: '14px'
                }}>
                  {formStatus.message}
                </div>
              )}

              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    required
                    className="form-control"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    required
                    className="form-control"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    required
                    rows="3"
                    className="form-control"
                    placeholder="Type your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
