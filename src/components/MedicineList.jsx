import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { ThemeContext } from '../App';
import { Link } from 'react-router-dom';

const cardColors = [
  { bg: 'linear-gradient(135deg, #ff6b6b, #ee5a24)', btn: 'linear-gradient(90deg, #ff6b6b, #ee5a24)' },
  { bg: 'linear-gradient(135deg, #feca57, #f9ca24)', btn: 'linear-gradient(90deg, #feca57, #f9ca24)' },
  { bg: 'linear-gradient(135deg, #48dbfb, #0abde3)', btn: 'linear-gradient(90deg, #48dbfb, #0abde3)' },
  { bg: 'linear-gradient(135deg, #ff9ff3, #f368e0)', btn: 'linear-gradient(90deg, #ff9ff3, #f368e0)' },
  { bg: 'linear-gradient(135deg, #54a0ff, #2e86de)', btn: 'linear-gradient(90deg, #54a0ff, #2e86de)' },
  { bg: 'linear-gradient(135deg, #5f27cd, #341f97)', btn: 'linear-gradient(90deg, #5f27cd, #341f97)' },
  { bg: 'linear-gradient(135deg, #1dd1a1, #10ac84)', btn: 'linear-gradient(90deg, #1dd1a1, #10ac84)' },
  { bg: 'linear-gradient(135deg, #fd9644, #e67e22)', btn: 'linear-gradient(90deg, #fd9644, #e67e22)' },
  { bg: 'linear-gradient(135deg, #a29bfe, #6c5ce7)', btn: 'linear-gradient(90deg, #a29bfe, #6c5ce7)' },
  { bg: 'linear-gradient(135deg, #fd79a8, #e84393)', btn: 'linear-gradient(90deg, #fd79a8, #e84393)' },
];

const MedicineList = ({ medicines }) => {
  const { addToCart } = useContext(CartContext);
  const { darkMode } = useContext(ThemeContext);
  const [wishlist, setWishlist] = useState([]);
  const [ratings, setRatings] = useState({});
  const [reviews, setReviews] = useState({});
  const [reviewInput, setReviewInput] = useState({});
  const [expanded, setExpanded] = useState(null);
  const [added, setAdded] = useState({});

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  };

  const setRating = (id, star) => {
    setRatings((prev) => ({ ...prev, [id]: star }));
  };

  const addReview = (id) => {
    if (!reviewInput[id]) return;
    setReviews((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), reviewInput[id]]
    }));
    setReviewInput((prev) => ({ ...prev, [id]: '' }));
  };

  const handleAddToCart = (med) => {
    addToCart(med);
    setAdded((prev) => ({ ...prev, [med.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [med.id]: false })), 1500);
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      padding: '20px'
    }}>
      {medicines.map((med, index) => {
        const color = cardColors[index % cardColors.length];
        return (
          <div key={med.id} style={{
            background: darkMode ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '18px',
            padding: '0',
            color: darkMode ? 'white' : '#2d3436',
            textAlign: 'center',
            boxShadow: '0 6px 25px rgba(0,0,0,0.25)',
            border: `2px solid transparent`,
            backgroundImage: darkMode
              ? `linear-gradient(rgba(30,30,50,0.85), rgba(30,30,50,0.85)), ${color.bg}`
              : `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.92)), ${color.bg}`,
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box',
            transition: 'transform 0.2s, box-shadow 0.2s',
            overflow: 'hidden'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {/* Color top bar */}
            <div style={{
              height: '6px',
              background: color.bg,
              width: '100%'
            }} />

            <div style={{ padding: '15px' }}>
              {/* Wishlist */}
              <div style={{ textAlign: 'right' }}>
                <span
                  onClick={() => toggleWishlist(med.id)}
                  style={{ cursor: 'pointer', fontSize: '22px' }}
                >
                  {wishlist.includes(med.id) ? '❤️' : '🤍'}
                </span>
              </div>

              {/* Image */}
              <img
                src={med.image}
                alt={med.name}
                style={{
                  width: '100%', height: '120px',
                  objectFit: 'cover', borderRadius: '12px',
                  marginBottom: '10px',
                  border: `2px solid rgba(255,255,255,0.2)`
                }}
              />

              {/* Name & Type */}
              <h3 style={{ marginBottom: '4px', fontSize: '15px' }}>{med.name}</h3>

              {/* Type badge */}
              <span style={{
                display: 'inline-block',
                padding: '3px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                background: color.bg,
                color: 'white',
                marginBottom: '6px'
              }}>
                {med.type === 'Tablet' ? '💊 Tablet' : '🧴 Syrup'}
              </span>

              {/* Price */}
              <p style={{
                fontSize: '20px', fontWeight: 'bold',
                marginBottom: '8px',
                background: color.bg,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                ₹{med.price}
              </p>

              {/* Star Rating */}
              <div style={{ margin: '6px 0' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setRating(med.id, star)}
                    style={{
                      cursor: 'pointer', fontSize: '16px',
                      color: star <= (ratings[med.id] || 0) ? '#feca57' : '#636e72'
                    }}
                  >★</span>
                ))}
                {ratings[med.id] && (
                  <span style={{ fontSize: '11px', marginLeft: '4px', color: '#feca57' }}>
                    {ratings[med.id]}/5
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(med)}
                style={{
                  padding: '9px 20px',
                  background: added[med.id] ? 'linear-gradient(90deg, #1dd1a1, #10ac84)' : color.btn,
                  color: 'white',
                  border: 'none',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  marginTop: '6px',
                  fontSize: '13px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
              >
                {added[med.id] ? '✅ Added!' : '🛒 Add to Cart'}
              </button>
{/* View Detail Button */}
<Link to={`/medicine/${med.id}`} style={{ textDecoration: 'none', display: 'block', width: '100%' }}>
  <button style={{
    padding: '7px 20px', marginTop: '6px',
    background: 'rgba(255,255,255,0.15)',
    color: darkMode ? 'white' : '#2d3436',
    border: `1px solid rgba(255,255,255,0.2)`,
    borderRadius: '20px', cursor: 'pointer',
    fontSize: '12px', width: '100%', fontWeight: 'bold'
  }}>
    🔎 View Details
  </button>
</Link>
              {/* Reviews Toggle */}
              <button
                onClick={() => setExpanded(expanded === med.id ? null : med.id)}
                style={{
                  marginTop: '8px', padding: '6px 14px',
                  background: 'rgba(255,255,255,0.15)',
                  color: darkMode ? 'white' : '#2d3436',
                  border: `1px solid rgba(255,255,255,0.2)`,
                  borderRadius: '20px',
                  cursor: 'pointer', fontSize: '12px', width: '100%'
                }}
              >
                {expanded === med.id ? '🔼 Hide Reviews' : '⭐ Reviews'}
              </button>

              {/* Reviews Section */}
              {expanded === med.id && (
                <div style={{ marginTop: '10px', textAlign: 'left' }}>
                  {(reviews[med.id] || []).length === 0 ? (
                    <p style={{ fontSize: '12px', color: '#b2bec3', textAlign: 'center' }}>
                      No reviews yet 😊
                    </p>
                  ) : (
                    (reviews[med.id] || []).map((r, i) => (
                      <p key={i} style={{
                        fontSize: '12px', padding: '5px 8px',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '8px', marginBottom: '5px'
                      }}>
                        ⭐ {r}
                      </p>
                    ))
                  )}
                  <div style={{ display: 'flex', gap: '5px', marginTop: '8px' }}>
                    <input
                      type="text"
                      placeholder="Write review..."
                      value={reviewInput[med.id] || ''}
                      onChange={(e) => setReviewInput((prev) => ({ ...prev, [med.id]: e.target.value }))}
                      style={{
                        flex: 1, padding: '6px', borderRadius: '8px',
                        border: 'none', fontSize: '12px', outline: 'none'
                      }}
                    />
                    <button
                      onClick={() => addReview(med.id)}
                      style={{
                        padding: '6px 10px',
                        background: color.btn,
                        border: 'none', borderRadius: '8px',
                        cursor: 'pointer', fontSize: '12px',
                        color: 'white', fontWeight: 'bold'
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MedicineList;