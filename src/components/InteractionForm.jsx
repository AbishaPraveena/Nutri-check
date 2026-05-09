import React, { useState, useContext } from 'react';
import interactions from '../data/interactions';
import { ThemeContext } from '../App';

const InteractionForm = () => {
  const [medicine, setMedicine] = useState('');
  const [food, setFood] = useState('');
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  const handleCheck = () => {
    const found = interactions.find(
      (item) =>
        item.medicine.toLowerCase() === medicine.toLowerCase() &&
        item.food.toLowerCase() === food.toLowerCase()
    );
    setResult(found);
    setChecked(true);
  };

  return (
    <div style={{
      background: darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(10px)',
      padding: '25px', borderRadius: '15px',
      margin: '20px 0',
      color: darkMode ? 'white' : '#2d3436',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
      border: darkMode ? '1px solid rgba(255,255,255,0.3)' : '1px solid #dfe6e9',
      transition: 'all 0.3s ease'
    }}>
      <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>
        🔍 Check Food–Medicine Interaction
      </h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="💊 Medicine (e.g. Aspirin)"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
          style={{
            flex: 1, padding: '10px', borderRadius: '10px',
            border: 'none', fontSize: '14px', minWidth: '200px'
          }}
        />
        <input
          type="text"
          placeholder="🍎 Food (e.g. Alcohol)"
          value={food}
          onChange={(e) => setFood(e.target.value)}
          style={{
            flex: 1, padding: '10px', borderRadius: '10px',
            border: 'none', fontSize: '14px', minWidth: '200px'
          }}
        />
        <button
          onClick={handleCheck}
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
            color: '#2d3436', border: 'none', borderRadius: '10px',
            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
          }}
        >
          Check ✅
        </button>
      </div>

      {checked && (
        <div style={{
          marginTop: '15px', padding: '12px', borderRadius: '10px',
          backgroundColor: result ? 'rgba(255,107,107,0.3)' : 'rgba(107,255,107,0.3)',
          fontWeight: 'bold', fontSize: '15px'
        }}>
          {result
            ? `⚠️ Warning: ${result.message}`
            : `✅ No known interaction found between "${food}" and "${medicine}".`}
        </div>
      )}
    </div>
  );
};

export default InteractionForm;