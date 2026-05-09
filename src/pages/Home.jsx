import React, { useState, useContext } from 'react';
import InteractionForm from '../components/InteractionForm';
import MedicineList from '../components/MedicineList';
import medicines from '../data/medicines';
import { ThemeContext } from '../App';

const categories = ['All', ...new Set(medicines.map(m => m.category))];

const Home = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(200);
  const { darkMode } = useContext(ThemeContext);

  const filtered = medicines.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || m.type === filter;
    const matchCategory = category === 'All' || m.category === category;
    const matchPrice = m.price <= priceRange;
    return matchSearch && matchFilter && matchCategory && matchPrice;
  });

  const bg = darkMode
    ? `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1600')`
    : `linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1600')`;

  return (
    <div style={{
      minHeight: '100vh', width: '100%',
      color: darkMode ? 'white' : '#2d3436', padding: '20px',
      backgroundImage: bg, backgroundSize: 'cover',
      backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed', transition: 'all 0.3s ease'
    }}>
      <h1 style={{
        textAlign: 'center', fontSize: '36px', marginBottom: '10px',
        color: darkMode ? '#feca57' : '#e17055',
        textShadow: darkMode ? '2px 2px 10px rgba(0,0,0,0.8)' : 'none'
      }}>
        🌿 Welcome to NutriCheck 💊
      </h1>
      <p style={{ textAlign: 'center', fontSize: '16px', marginBottom: '25px', color: darkMode ? '#dfe6e9' : '#636e72' }}>
        Check food-medicine interactions & order medicines easily!
      </p>

      <InteractionForm />

      {/* Search */}
      <div style={{ margin: '20px 0' }}>
        <input
          type="text" placeholder="🔍 Search medicine..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '14px', borderRadius: '12px',
            border: 'none', fontSize: '15px', boxSizing: 'border-box',
            background: 'rgba(255,255,255,0.9)', outline: 'none'
          }}
        />
      </div>

      {/* Type Filter */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {['All', 'Tablet', 'Syrup'].map((type) => (
          <button key={type} onClick={() => setFilter(type)} style={{
            padding: '8px 20px',
            background: filter === type
              ? 'linear-gradient(90deg, #ff6b6b, #feca57)'
              : darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
            color: filter === type ? 'white' : darkMode ? 'white' : '#2d3436',
            border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold'
          }}>
            {type === 'All' ? '🌟 All' : type === 'Tablet' ? '💊 Tablet' : '🧴 Syrup'}
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '15px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} style={{
            padding: '6px 14px', fontSize: '12px',
            background: category === cat
              ? 'linear-gradient(90deg, #a29bfe, #6c5ce7)'
              : darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
            color: category === cat ? 'white' : darkMode ? 'white' : '#2d3436',
            border: 'none', borderRadius: '15px', cursor: 'pointer', fontWeight: 'bold'
          }}>{cat}</button>
        ))}
      </div>

      {/* Price Range */}
      <div style={{
        background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
        borderRadius: '15px', padding: '15px', marginBottom: '20px',
        border: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontWeight: 'bold' }}>🏷️ Price Range</span>
          <span style={{ color: '#feca57', fontWeight: 'bold' }}>₹0 — ₹{priceRange}</span>
        </div>
        <input
          type="range" min="20" max="200" value={priceRange}
          onChange={(e) => setPriceRange(parseInt(e.target.value))}
          style={{ width: '100%', accentColor: '#ff6b6b', cursor: 'pointer' }}
        />
      </div>

      <h2 style={{ color: darkMode ? '#feca57' : '#e17055', marginBottom: '10px' }}>
        🛒 Medicines ({filtered.length} found)
      </h2>
      <MedicineList medicines={filtered} />
    </div>
  );
};

export default Home;