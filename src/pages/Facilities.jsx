import React, { useState, useEffect } from 'react';

const Facilities = () => {
  const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    fetch('/api/facilities')
      .then(res => res.json())
      .then(data => setFacilities(data))
      .catch(err => console.log('Error fetching facilities:', err));
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '38px' }}>School Facilities</h2>
          <p style={{ color: 'var(--neutral-300)', marginTop: '8px' }}>Premium Infrastructure Designed for Growth</p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="section">
        <div className="container">
          <div className="card-grid">
            {facilities.map((fac, index) => (
              <div key={fac._id || index} className="card">
                <div className="card-img" style={{ backgroundImage: `url(${fac.imageUrl || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80'})` }}>
                </div>
                <div className="card-body">
                  <h3>{fac.name}</h3>
                  <p>{fac.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;
