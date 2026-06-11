import React from 'react';
import { Target, Eye, ShieldCheck, Heart, Trophy } from 'lucide-react';

const About = () => {
  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '38px' }}>About Our School</h2>
          <p style={{ color: 'var(--neutral-300)', marginTop: '8px' }}>Our History, Vision, Mission, and Core Values</p>
        </div>
      </section>

      {/* Profile */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '28px', marginBottom: '16px' }}>Our History & Legacy</h3>
              <p style={{ color: 'var(--neutral-700)', marginBottom: '16px' }}>
                St. Norbert School Bahraich has been a beacon of quality education and moral integrity. We inspire children to become independent learners, responsible citizens, and passionate achievers.
              </p>
              <p style={{ color: 'var(--neutral-700)' }}>
                Founded with a vision to provide standard co-educational opportunities in the region, the school has consistently produced outstanding academic results and state-level recognition in sports, arts, and community service.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80" alt="Students studying" style={{ width: '100%', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div style={{ padding: '30px', border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <Eye size={48} style={{ color: 'var(--primary)', marginBottom: '16px' }} />
              <h3>Our Vision</h3>
              <p style={{ color: 'var(--neutral-700)', marginTop: '12px' }}>
                To prepare global citizens equipped with intellectual excellence, ethical soundness, and social responsibility to transform and lead the community.
              </p>
            </div>
            <div style={{ padding: '30px', border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <Target size={48} style={{ color: 'var(--secondary)', marginBottom: '16px' }} />
              <h3>Our Mission</h3>
              <p style={{ color: 'var(--neutral-700)', marginTop: '12px' }}>
                To provide a modern, value-driven CBSE education system utilizing innovative instructional methods, state-of-the-art infrastructure, and diverse extracurricular programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <h3 className="text-center" style={{ fontSize: '28px', marginBottom: '40px' }}>Our Core Pillars</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            <div style={{ background: 'white', padding: '24px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
              <ShieldCheck size={36} style={{ color: 'var(--primary)', marginBottom: '12px' }} />
              <h4>Integrity</h4>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)', marginTop: '8px' }}>Always choosing honesty, accountability, and ethical action.</p>
            </div>
            <div style={{ background: 'white', padding: '24px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
              <Heart size={36} style={{ color: 'var(--secondary)', marginBottom: '12px' }} />
              <h4>Empathy</h4>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)', marginTop: '8px' }}>Understanding, respecting, and caring for all members of society.</p>
            </div>
            <div style={{ background: 'white', padding: '24px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
              <Trophy size={36} style={{ color: 'var(--accent)', marginBottom: '12px' }} />
              <h4>Excellence</h4>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)', marginTop: '8px' }}>Striving for maximum achievement in all academics and arts.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
