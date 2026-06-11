import React, { useState, useEffect } from 'react';

const Gallery = () => {
  const [gallery, setGallery] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Events', 'Sports', 'Infrastructure', 'Academics'];

  useEffect(() => {
    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => setGallery(data))
      .catch(err => console.log('Error fetching gallery:', err));
  }, []);

  const filteredGallery = activeCategory === 'All' 
    ? gallery 
    : gallery.filter(item => item.category === activeCategory);

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '38px' }}>Photo Gallery</h2>
          <p style={{ color: 'var(--neutral-300)', marginTop: '8px' }}>Glimpses of School Events, Activities, and Campus Life</p>
        </div>
      </section>

      {/* Category Selectors */}
      <section className="section" style={{ paddingBottom: '0' }}>
        <div className="container">
          <div className="gallery-categories">
            {categories.map((cat, index) => (
              <button 
                key={index} 
                className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '8px 20px', fontSize: '14px' }}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {filteredGallery.map((item, index) => (
              <div key={item._id || index} className="gallery-card">
                <img src={item.imageUrl} alt={item.title} />
                <div className="gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
