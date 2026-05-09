import React, { useState } from 'react';
import medicines from '../data/medicines';

const cardColors = [
  'linear-gradient(135deg, #ff6b6b, #ee5a24)',
  'linear-gradient(135deg, #48dbfb, #0abde3)',
  'linear-gradient(135deg, #ff9ff3, #f368e0)',
  'linear-gradient(135deg, #54a0ff, #2e86de)',
  'linear-gradient(135deg, #1dd1a1, #10ac84)',
  'linear-gradient(135deg, #feca57, #f9ca24)',
  'linear-gradient(135deg, #a29bfe, #6c5ce7)',
  'linear-gradient(135deg, #fd79a8, #e84393)',
];

const Reminder = () => {
  const [reminders, setReminders] = useState([]);
  const [medicine, setMedicine] = useState('');
  const [time, setTime] = useState('');
  const [frequency, setFrequency] = useState('Daily');

  const addReminder = () => {
    if (!medicine || !time) { alert('Please fill all fields!'); return; }
    setReminders(prev => [...prev, {
      id: Date.now(), medicine, time, frequency,
      active: true
    }]);
    setMedicine('');
    setTime('');
  };

  const toggleReminder = (id) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '30px',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    }}>
      <h2 style={{ fontSize: '28px', marginBottom: '25px', color: '#feca57' }}>
        ⏰ Medicine Reminders
      </h2>

      {/* Add Reminder */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(162,155,254,0.2), rgba(108,92,231,0.2))',
        borderRadius: '20px', padding: '25px', marginBottom: '25px',
        border: '1px solid rgba(162,155,254,0.3)'
      }}>
        <h3 style={{ color: '#a29bfe', marginBottom: '18px' }}>➕ Add New Reminder</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '15px' }}>
          <select
            value={medicine}
            onChange={(e) => setMedicine(e.target.value)}
            style={{
              padding: '12px', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)',
              fontSize: '14px', background: 'rgba(255,255,255,0.1)',
              color: 'white', outline: 'none'
            }}
          >
            <option value="" style={{ background: '#1a1a2e' }}>💊 Select Medicine</option>
            {medicines.map(m => (
              <option key={m.id} value={m.name} style={{ background: '#1a1a2e' }}>{m.name}</option>
            ))}
          </select>

          <input
            type="time" value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{
              padding: '12px', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)',
              fontSize: '14px', background: 'rgba(255,255,255,0.1)',
              color: 'white', outline: 'none'
            }}
          />

          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            style={{
              padding: '12px', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)',
              fontSize: '14px', background: 'rgba(255,255,255,0.1)',
              color: 'white', outline: 'none'
            }}
          >
            {['Daily', 'Morning', 'Evening', 'After Meals', 'Before Meals'].map(f => (
              <option key={f} value={f} style={{ background: '#1a1a2e' }}>{f}</option>
            ))}
          </select>
        </div>

        <button onClick={addReminder} style={{
          padding: '12px 30px',
          background: 'linear-gradient(90deg, #a29bfe, #6c5ce7)',
          border: 'none', borderRadius: '12px', cursor: 'pointer',
          color: 'white', fontWeight: 'bold', fontSize: '15px',
          boxShadow: '0 6px 20px rgba(162,155,254,0.4)'
        }}>
          ➕ Add Reminder
        </button>
      </div>

      {/* Reminders List */}
      {reminders.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '40px',
          background: 'rgba(255,255,255,0.05)', borderRadius: '20px'
        }}>
          <p style={{ fontSize: '50px' }}>⏰</p>
          <p style={{ marginTop: '15px', color: 'rgba(255,255,255,0.5)' }}>No reminders yet!</p>
        </div>
      ) : (
        reminders.map((r, i) => {
          const color = cardColors[i % cardColors.length];
          return (
            <div key={r.id} style={{
              backgroundImage: `linear-gradient(rgba(15,15,35,0.9), rgba(15,15,35,0.9)), ${color}`,
              borderRadius: '18px', padding: '18px', marginBottom: '12px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              border: '1px solid rgba(255,255,255,0.1)',
              opacity: r.active ? 1 : 0.5, transition: 'all 0.3s'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  width: '45px', height: '45px', borderRadius: '50%',
                  background: color,
                  display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px'
                }}>⏰</div>
                <div>
                  <p style={{ fontWeight: 'bold', fontSize: '16px' }}>💊 {r.medicine}</p>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                    🕐 {r.time} • {r.frequency}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => toggleReminder(r.id)} style={{
                  padding: '7px 14px',
                  background: r.active ? 'linear-gradient(135deg, #1dd1a1, #10ac84)' : 'rgba(255,255,255,0.1)',
                  border: 'none', borderRadius: '20px', cursor: 'pointer',
                  color: 'white', fontSize: '12px', fontWeight: 'bold'
                }}>
                  {r.active ? '✅ ON' : '⏸ OFF'}
                </button>
                <button onClick={() => deleteReminder(r.id)} style={{
                  padding: '7px 14px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                  border: 'none', borderRadius: '20px', cursor: 'pointer',
                  color: 'white', fontSize: '12px', fontWeight: 'bold'
                }}>🗑️</button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Reminder;