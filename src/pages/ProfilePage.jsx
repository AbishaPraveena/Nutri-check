import React, { useState } from 'react';

const ProfilePage = () => {
  const email = localStorage.getItem('user_email') || 'guest@email.com';
  const [name, setName] = useState(localStorage.getItem('user_name') || '');
  const [phone, setPhone] = useState(localStorage.getItem('user_phone') || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('user_name', name);
    localStorage.setItem('user_phone', phone);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const stats = [
    { label: '📦 Orders', value: '0', color: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' },
    { label: '❤️ Wishlist', value: '0', color: 'linear-gradient(135deg, #fd79a8, #e84393)' },
    { label: '⭐ Points', value: '0', color: 'linear-gradient(135deg, #feca57, #f9ca24)' },
  ];

  return (
    <div style={{
      minHeight: '100vh', width: '100%',
      color: 'white', padding: '30px',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    }}>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #fd79a8, #e84393, #a29bfe, #6c5ce7)',
        borderRadius: '25px', padding: '35px',
        textAlign: 'center', marginBottom: '25px',
        boxShadow: '0 12px 40px rgba(253,121,168,0.4)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '150px', height: '150px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)'
        }} />
        <div style={{
          width: '90px', height: '90px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.25)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          fontSize: '42px', margin: '0 auto 15px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
        }}>👤</div>
        <h2 style={{ fontSize: '22px', marginBottom: '5px' }}>
          {name || 'Your Name'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{email}</p>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px', marginBottom: '25px'
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{
            background: stat.color, borderRadius: '18px',
            padding: '20px', textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <p style={{ fontSize: '26px', fontWeight: 'bold' }}>{stat.value}</p>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Edit Form */}
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px', padding: '25px',
        border: '1px solid rgba(255,255,255,0.15)'
      }}>
        <h3 style={{ color: '#feca57', marginBottom: '20px' }}>✏️ Edit Profile</h3>

        {[
          { placeholder: '📝 Full Name', value: name, onChange: setName, color: 'linear-gradient(135deg, #fd79a8, #e84393)' },
          { placeholder: '📱 Phone Number', value: phone, onChange: setPhone, color: 'linear-gradient(135deg, #48dbfb, #0abde3)' },
        ].map((field, i) => (
          <div key={i} style={{ position: 'relative', marginBottom: '12px' }}>
            <input
              type="text"
              placeholder={field.placeholder}
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              style={{
                width: '100%', padding: '12px',
                borderRadius: '12px',
                border: '2px solid rgba(255,255,255,0.15)',
                fontSize: '15px', boxSizing: 'border-box',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white', outline: 'none'
              }}
            />
          </div>
        ))}

        <input
          type="email" value={email} disabled
          style={{
            width: '100%', padding: '12px',
            borderRadius: '12px', border: '2px solid rgba(255,255,255,0.1)',
            fontSize: '15px', boxSizing: 'border-box',
            backgroundColor: 'rgba(255,255,255,0.05)',
            color: 'rgba(255,255,255,0.5)', marginBottom: '15px'
          }}
        />

        <button
          onClick={handleSave}
          style={{
            width: '100%', padding: '14px',
            background: saved
              ? 'linear-gradient(90deg, #1dd1a1, #10ac84)'
              : 'linear-gradient(90deg, #fd79a8, #e84393, #a29bfe)',
            color: 'white', border: 'none', borderRadius: '12px',
            cursor: 'pointer', fontSize: '16px', fontWeight: 'bold',
            boxShadow: '0 6px 20px rgba(253,121,168,0.4)',
            transition: 'all 0.3s ease'
          }}
        >
          {saved ? '✅ Saved Successfully!' : 'Save Profile 💾'}
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;