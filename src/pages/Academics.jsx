import React from 'react';
import { BookOpen, GraduationCap, Award } from 'lucide-react';

const Academics = () => {
  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '38px' }}>Academic Curriculum</h2>
          <p style={{ color: 'var(--neutral-300)', marginTop: '8px' }}>A Comprehensive Approach to Learning and Growth</p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '28px', marginBottom: '16px' }}>Our Educational Philosophy</h3>
              <p style={{ color: 'var(--neutral-700)', marginBottom: '16px' }}>
                At St. Norbert School, we believe that education is more than classrooms and textbooks; it is a dynamic journey of discovery. Our methodology integrates academic knowledge with practical problem-solving.
              </p>
              <p style={{ color: 'var(--neutral-700)' }}>
                We follow standard CBSE directives, prioritizing active inquiry, conceptual understanding, and continuous, comprehensive assessment.
              </p>
            </div>
            <div style={{ background: 'white', padding: '30px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <BookOpen size={32} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <div>
                  <h4>CBSE Syllabus</h4>
                  <p style={{ fontSize: '14px', color: 'var(--neutral-700)' }}>Aligned with the Central Board of Secondary Education guidelines.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <GraduationCap size={32} style={{ color: 'var(--secondary)', flexShrink: 0 }} />
                <div>
                  <h4>Smart Learning</h4>
                  <p style={{ fontSize: '14px', color: 'var(--neutral-700)' }}>Use of technology, visual media, and hands-on experiments.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <Award size={32} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div>
                  <h4>Holistic Assessment</h4>
                  <p style={{ fontSize: '14px', color: 'var(--neutral-700)' }}>Evaluating scholastic subjects, physical health, and social skills.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Stages */}
      <section className="section" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <h3 className="text-center" style={{ fontSize: '28px', marginBottom: '45px' }}>Academic Divisions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            <div style={{ border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-md)', padding: '24px' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Primary Section (Nursery - V)</h4>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)' }}>
                Fostering key vocabulary, numbers, motor development, and social confidence using thematic activities, games, and art-integrated teaching.
              </p>
            </div>
            <div style={{ border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-md)', padding: '24px' }}>
              <h4 style={{ color: 'var(--secondary)', marginBottom: '10px' }}>Middle School (VI - VIII)</h4>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)' }}>
                Broadening horizons in language, science, arithmetic, and computer skills, encouraging students to perform structured laboratory testing and critical discussions.
              </p>
            </div>
            <div style={{ border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-md)', padding: '24px' }}>
              <h4 style={{ color: 'var(--accent)', marginBottom: '10px' }}>High School (IX - X)</h4>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)' }}>
                Dedicated mentoring for Board exam preparation, high-intensity laboratory work, advanced mock examinations, and career orientation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
