import React, { useState, useEffect } from 'react';
import { Lock, FileText, Bell, Image, LogOut, Trash, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Tabs
  const [activeTab, setActiveTab] = useState('enquiries');

  // Dynamic Data
  const [enquiries, setEnquiries] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [gallery, setGallery] = useState([]);

  // Form states
  const [newAnn, setNewAnn] = useState({ title: '', content: '', imageUrl: '' });
  const [newGal, setNewGal] = useState({ title: '', category: 'Events', imageUrl: '' });
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token]);

  const fetchData = async () => {
    const headers = { 'Authorization': `Bearer ${token}` };
    try {
      // Enquiries
      const enqRes = await fetch('/api/enquiry', { headers });
      if (enqRes.ok) setEnquiries(await enqRes.json());

      // Announcements
      const annRes = await fetch('/api/announcements');
      if (annRes.ok) setAnnouncements(await annRes.json());

      // Gallery
      const galRes = await fetch('/api/gallery');
      if (galRes.ok) setGallery(await galRes.json());
    } catch (err) {
      console.log('Error fetching admin data:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        setToken(data.token);
      } else {
        setLoginError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setLoginError('Could not connect to auth server');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
  };

  // Create Announcement
  const handleCreateAnn = async (e) => {
    e.preventDefault();
    setActionMessage('');
    try {
      const res = await fetch('/api/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newAnn)
      });
      if (res.ok) {
        setActionMessage('Announcement created successfully!');
        setNewAnn({ title: '', content: '', imageUrl: '' });
        fetchData();
      }
    } catch (err) {
      setActionMessage('Failed to create announcement');
    }
  };

  // Delete Announcement
  const handleDeleteAnn = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    try {
      const res = await fetch(`/api/announcements/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Create Gallery Item
  const handleCreateGal = async (e) => {
    e.preventDefault();
    setActionMessage('');
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newGal)
      });
      if (res.ok) {
        setActionMessage('Gallery item created successfully!');
        setNewGal({ title: '', category: 'Events', imageUrl: '' });
        fetchData();
      }
    } catch (err) {
      setActionMessage('Failed to create gallery item');
    }
  };

  // Delete Gallery Item
  const handleDeleteGal = async (id) => {
    if (!window.confirm('Delete this gallery item?')) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Login view if not authenticated
  if (!token) {
    return (
      <div className="animate-fade-in" style={{ padding: '80px 0', display: 'flex', justifyContent: 'center', paddingLeft: '16px', paddingRight: '16px' }}>
        <div className="admin-login-card" style={{ background: 'white', padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)', width: '100%', maxWidth: '420px', textAlign: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', margin: '0 auto 20px auto' }}>
            <Lock size={28} />
          </div>
          <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Admin Portal Login</h2>
          <p style={{ color: 'var(--neutral-700)', fontSize: '14px', marginBottom: '24px' }}>Please login to manage site content</p>
          
          {loginError && (
            <div style={{ color: 'white', backgroundColor: '#ef4444', padding: '10px', borderRadius: 'var(--radius-sm)', marginBottom: '16px', fontSize: '14px', fontWeight: 'bold' }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                required 
                className="form-control" 
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                required 
                className="form-control" 
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
              Login Securely
            </button>
          </form>
          <div style={{ marginTop: '20px', fontSize: '12px', color: 'var(--neutral-700)' }}>
            Tip: Default seeded credentials are <b>admin</b> / <b>admin123</b>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ minHeight: '80vh' }}>
      <section style={{ backgroundColor: 'white', borderBottom: '1px solid var(--neutral-200)', padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '24px' }}>Admin Control Center</h2>
            <p style={{ color: 'var(--neutral-700)', fontSize: '13px' }}>Welcome back, administrator</p>
          </div>
          <button className="btn btn-outline" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </section>

      <div className="container" style={{ margin: '30px auto' }}>
        {/* Mobile Tab Bar */}
        <div className="admin-tabs-mobile" style={{ marginBottom: '16px' }}>
          <button
            onClick={() => setActiveTab('enquiries')}
            className="btn"
            style={{ background: activeTab === 'enquiries' ? 'var(--primary)' : '#e2e8f0', color: activeTab === 'enquiries' ? 'white' : 'var(--neutral-800)' }}
          >
            <FileText size={15} /> Enquiries ({enquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('announcements')}
            className="btn"
            style={{ background: activeTab === 'announcements' ? 'var(--primary)' : '#e2e8f0', color: activeTab === 'announcements' ? 'white' : 'var(--neutral-800)' }}
          >
            <Bell size={15} /> Announcements
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className="btn"
            style={{ background: activeTab === 'gallery' ? 'var(--primary)' : '#e2e8f0', color: activeTab === 'gallery' ? 'white' : 'var(--neutral-800)' }}
          >
            <Image size={15} /> Gallery
          </button>
        </div>

        <div className="admin-layout">
        {/* Sidebar Tabs (Desktop) */}
        <div className="admin-sidebar">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>
              <button 
                onClick={() => setActiveTab('enquiries')}
                className="btn" 
                style={{ width: '100%', justifyContent: 'flex-start', background: activeTab === 'enquiries' ? 'var(--primary)' : '#e2e8f0', color: activeTab === 'enquiries' ? 'white' : 'var(--neutral-800)' }}
              >
                <FileText size={16} /> Enquiries ({enquiries.length})
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('announcements')}
                className="btn" 
                style={{ width: '100%', justifyContent: 'flex-start', background: activeTab === 'announcements' ? 'var(--primary)' : '#e2e8f0', color: activeTab === 'announcements' ? 'white' : 'var(--neutral-800)' }}
              >
                <Bell size={16} /> Announcements
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('gallery')}
                className="btn" 
                style={{ width: '100%', justifyContent: 'flex-start', background: activeTab === 'gallery' ? 'var(--primary)' : '#e2e8f0', color: activeTab === 'gallery' ? 'white' : 'var(--neutral-800)' }}
              >
                <Image size={16} /> Gallery
              </button>
            </li>
          </ul>
        </div>

        {/* Dynamic Tab Body */}
        <div style={{ background: 'white', padding: '24px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', overflowX: 'hidden' }}>
          {actionMessage && (
            <div style={{ padding: '10px 16px', background: 'var(--secondary)', color: 'white', borderRadius: 'var(--radius-sm)', marginBottom: '20px', fontWeight: 'bold' }}>
              {actionMessage}
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div>
              <h3 style={{ marginBottom: '20px', fontSize: '20px' }}>Admission & Contact Enquiries</h3>
              {enquiries.length === 0 ? (
                <p style={{ color: 'var(--neutral-700)' }}>No enquiries submitted yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {enquiries.map((enq) => (
                    <div key={enq._id} style={{ border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
                        <h4 style={{ color: 'var(--primary-dark)' }}>{enq.name}</h4>
                        <span style={{ fontSize: '11px', color: 'var(--neutral-700)' }}>{new Date(enq.date).toLocaleString()}</span>
                      </div>
                      <p style={{ fontSize: '13px', marginBottom: '8px', wordBreak: 'break-word' }}>
                        <b>Email:</b> {enq.email}<br/><b>Phone:</b> {enq.phone}
                      </p>
                      <p style={{ fontSize: '14px', background: 'var(--neutral-100)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
                        {enq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'announcements' && (
            <div>
              <h3 style={{ marginBottom: '20px' }}>Manage Announcements</h3>
              
              {/* Create new */}
              <form onSubmit={handleCreateAnn} style={{ border: '1px solid var(--neutral-200)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '30px' }}>
                <h4 style={{ marginBottom: '14px' }}>Add New Announcement</h4>
                <div className="form-group">
                  <label>Title</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={newAnn.title}
                    onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Content</label>
                  <textarea 
                    required 
                    rows="3" 
                    className="form-control"
                    value={newAnn.content}
                    onChange={(e) => setNewAnn({ ...newAnn, content: e.target.value })}
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Image URL (Optional)</label>
                  <input 
                    type="text" 
                    className="form-control"
                    placeholder="https://images.unsplash.com/..."
                    value={newAnn.imageUrl}
                    onChange={(e) => setNewAnn({ ...newAnn, imageUrl: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-secondary">
                  <Plus size={16} /> Publish Announcement
                </button>
              </form>

              {/* List */}
              <h4>Active Announcements</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}>
                {announcements.map((ann) => (
                  <div key={ann._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--neutral-200)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <div>
                      <h5 style={{ fontSize: '15px' }}>{ann.title}</h5>
                      <span style={{ fontSize: '12px', color: 'var(--neutral-700)' }}>{new Date(ann.date).toLocaleDateString()}</span>
                    </div>
                    <button className="btn" onClick={() => handleDeleteAnn(ann._id)} style={{ color: '#ef4444', padding: '8px' }}>
                      <Trash size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div>
              <h3 style={{ marginBottom: '20px' }}>Manage Gallery</h3>
              
              {/* Create new */}
              <form onSubmit={handleCreateGal} style={{ border: '1px solid var(--neutral-200)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '30px' }}>
                <h4 style={{ marginBottom: '14px' }}>Add New Image</h4>
                <div className="form-group">
                  <label>Title</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={newGal.title}
                    onChange={(e) => setNewGal({ ...newGal, title: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    className="form-control"
                    value={newGal.category}
                    onChange={(e) => setNewGal({ ...newGal, category: e.target.value })}
                  >
                    <option value="Events">Events</option>
                    <option value="Sports">Sports</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Academics">Academics</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input 
                    type="text" 
                    required
                    className="form-control"
                    placeholder="https://images.unsplash.com/..."
                    value={newGal.imageUrl}
                    onChange={(e) => setNewGal({ ...newGal, imageUrl: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-secondary">
                  <Plus size={16} /> Upload to Gallery
                </button>
              </form>

              {/* List */}
              <h4>Gallery Images</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px', marginTop: '14px' }}>
                {gallery.map((item) => (
                  <div key={item._id} style={{ border: '1px solid var(--neutral-200)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', position: 'relative' }}>
                    <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                    <div style={{ padding: '8px' }}>
                      <h5 style={{ fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</h5>
                      <span style={{ fontSize: '11px', color: 'var(--secondary)' }}>{item.category}</span>
                    </div>
                    <button 
                      className="btn" 
                      onClick={() => handleDeleteGal(item._id)} 
                      style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(255,255,255,0.9)', color: '#ef4444', padding: '6px', borderRadius: '50%' }}
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        </div>{/* end admin-layout */}
      </div>
    </div>
  );
};

export default AdminDashboard;
