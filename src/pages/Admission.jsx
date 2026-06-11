import React from 'react';
import { ClipboardList, CheckCircle, FileText, Calendar } from 'lucide-react';

const Admission = () => {
  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '38px' }}>Admissions Open 2026 - 2027</h2>
          <p style={{ color: 'var(--neutral-300)', marginTop: '8px' }}>Join the St. Norbert Family of Learners</p>
        </div>
      </section>

      {/* Rules */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
            <div>
              <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>Admission Guidelines</h3>
              <p style={{ color: 'var(--neutral-700)', marginBottom: '16px' }}>
                We welcome admission requests from all candidates without discrimination of background, creed, or faith. The selection process is designed to find students who will thrive in our scholastic environment.
              </p>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                <CheckCircle size={20} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '15px' }}>Prospectus and registration forms are available at school and online.</p>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                <CheckCircle size={20} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '15px' }}>Candidates for Nursery and Prep are evaluated via friendly interactions.</p>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <CheckCircle size={20} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '15px' }}>Classes I and above have basic readiness assessments in English and Math.</p>
              </div>
            </div>

            <div style={{ background: 'white', padding: '30px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--primary)' }}>
                <FileText /> Required Documents
              </h4>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--neutral-700)' }}>
                <li>Official Birth Certificate issued by Municipality/Panchayat.</li>
                <li>Candidate's Aadhaar Card photocopy.</li>
                <li>Transfer Certificate (TC) from the previous school (Class II onwards).</li>
                <li>Original Progress Report Card from the last school attended.</li>
                <li>4 recent passport-sized color photographs of the student.</li>
                <li>Photographs of Mother & Father (2 each).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Age eligibility */}
      <section className="section" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <h3 className="text-center" style={{ fontSize: '28px', marginBottom: '30px' }}>Age Eligibility (As of March 31st)</h3>
          <div style={{ maxWidth: '600px', margin: '0 auto', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '400px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                  <th style={{ padding: '12px 16px', borderTopLeftRadius: 'var(--radius-sm)' }}>Class Grade</th>
                  <th style={{ padding: '12px 16px', borderTopRightRadius: 'var(--radius-sm)' }}>Minimum Age Requirement</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--neutral-200)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 'bold' }}>Nursery</td>
                  <td style={{ padding: '12px 16px' }}>3 Years +</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--neutral-100)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 'bold' }}>L.K.G (Lower KG)</td>
                  <td style={{ padding: '12px 16px' }}>4 Years +</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--neutral-200)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 'bold' }}>U.K.G (Upper KG)</td>
                  <td style={{ padding: '12px 16px' }}>5 Years +</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--neutral-100)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 'bold' }}>Class I</td>
                  <td style={{ padding: '12px 16px' }}>6 Years +</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admission;
