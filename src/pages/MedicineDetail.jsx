import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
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

const MedicineDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [reviews, setReviews] = useState([]);

  const med = medicines.find(m => m.id === parseInt(id));

  // Medicine not found
  if (!med) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex',
        justifyContent: 'center', alignItems: 'center',
        background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
        color: 'white', flexDirection: 'column', gap: '20px'
      }}>
        <p style={{ fontSize: '60px' }}>😕</p>
        <p style={{ fontSize: '20px' }}>Medicine not found!</p>
        <button onClick={() => navigate('/home')} style={{
          padding: '12px 25px',
          background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
          border: 'none', borderRadius: '20px',
          color: 'white', cursor: 'pointer', fontWeight: 'bold'
        }}>← Back to Home</button>
      </div>
    );
  }

  const color = cardColors[med.id % cardColors.length];

  const handleAdd = () => {
    addToCart(med);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const addReview = () => {
    if (!review.trim()) return;
    setReviews(prev => [...prev, { text: review, rating, time: new Date().toLocaleTimeString() }]);
    setReview('');
    setRating(0);
  };

  const relatedMeds = medicines
    .filter(m => m.category === med.category && m.id !== med.id)
    .slice(0, 3);

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '30px',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    }}>
      {/* Back Button */}
      <button onClick={() => navigate(-1)} style={{
        padding: '8px 20px',
        background: 'rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '20px', color: 'white',
        cursor: 'pointer', marginBottom: '25px',
        fontSize: '14px', fontWeight: 'bold'
      }}>← Back</button>

      {/* Main Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '25px', marginBottom: '30px'
      }}>

        {/* Left — Image */}
        <div style={{
          background: color, borderRadius: '25px', padding: '25px',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
          minHeight: '320px', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-30px', right: '-30px',
            width: '120px', height: '120px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)'
          }} />
          <img src={med.image} alt={med.name} style={{
            width: '100%', height: '260px',
            objectFit: 'cover', borderRadius: '18px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
          }} />
          <div style={{
            marginTop: '15px', padding: '6px 18px',
            background: 'rgba(255,255,255,0.25)',
            borderRadius: '20px', fontWeight: 'bold', fontSize: '14px'
          }}>
            {med.type === 'Tablet' ? '💊 Tablet' : '🧴 Syrup'}
          </div>
        </div>

        {/* Right — Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

          {/* Category */}
          <span style={{
            display: 'inline-block', padding: '5px 16px',
            borderRadius: '20px', background: color,
            fontSize: '13px', fontWeight: 'bold', width: 'fit-content'
          }}>{med.category}</span>

          {/* Name */}
          <h1 style={{ fontSize: '32px', margin: 0, lineHeight: '1.2' }}>{med.name}</h1>

          {/* Price */}
          <p style={{
            fontSize: '40px', fontWeight: 'bold', margin: 0,
            background: color,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>₹{med.price}</p>

          {/* Description */}
          <div style={{
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '15px', padding: '18px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <h4 style={{ color: '#feca57', marginBottom: '8px', fontSize: '16px' }}>
              📋 About this medicine
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: '1.7', fontSize: '14px' }}>
              {med.description}
            </p>
          </div>

          {/* Info Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {[
              { label: 'Type', value: med.type, icon: med.type === 'Tablet' ? '💊' : '🧴' },
              { label: 'Category', value: med.category, icon: '🏷️' },
              { label: 'Price', value: `₹${med.price}`, icon: '💰' },
              { label: 'Available', value: 'In Stock ✅', icon: '📦' },
            ].map((info, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px', padding: '12px',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>
                  {info.icon} {info.label}
                </p>
                <p style={{ fontWeight: 'bold', fontSize: '14px' }}>{info.value}</p>
              </div>
            ))}
          </div>

          {/* Add to Cart Button */}
          <button onClick={handleAdd} style={{
            padding: '15px',
            background: added ? 'linear-gradient(135deg, #1dd1a1, #10ac84)' : color,
            border: 'none', borderRadius: '15px', cursor: 'pointer',
            color: 'white', fontWeight: 'bold', fontSize: '17px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.25)', transition: 'all 0.3s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {added ? '✅ Added to Cart!' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>

      {/* Rating & Review */}
      <div style={{
        background: 'rgba(255,255,255,0.06)',
        borderRadius: '20px', padding: '25px',
        marginBottom: '25px',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h3 style={{ color: '#feca57', marginBottom: '18px' }}>⭐ Rate & Review</h3>

        {/* Stars */}
        <div style={{ marginBottom: '12px' }}>
          <p style={{ marginBottom: '8px', color: 'rgba(255,255,255,0.7)' }}>Your Rating:</p>
          {[1,2,3,4,5].map(star => (
            <span key={star} onClick={() => setRating(star)} style={{
              fontSize: '30px', cursor: 'pointer', transition: 'transform 0.1s',
              color: star <= rating ? '#feca57' : 'rgba(255,255,255,0.2)'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >★</span>
          ))}
        </div>

        {/* Review Input */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text" placeholder="Write your review..."
            value={review} onChange={(e) => setReview(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addReview()}
            style={{
              flex: 1, padding: '12px', borderRadius: '12px',
              border: '2px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.1)',
              color: 'white', fontSize: '14px', outline: 'none'
            }}
          />
          <button onClick={addReview} style={{
            padding: '12px 22px', background: color,
            border: 'none', borderRadius: '12px',
            color: 'white', cursor: 'pointer', fontWeight: 'bold'
          }}>Submit</button>
        </div>

        {/* Reviews List */}
        <div style={{ marginTop: '15px' }}>
          {reviews.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
              No reviews yet — be the first! 😊
            </p>
          ) : (
            reviews.map((r, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.07)',
                borderRadius: '10px', padding: '12px',
                marginTop: '10px', border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ color: '#feca57' }}>
                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                  </span>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{r.time}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>{r.text}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Related Medicines */}
      {relatedMeds.length > 0 && (
        <div>
          <h3 style={{ color: '#feca57', marginBottom: '15px' }}>
            💊 Related Medicines — {med.category}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
            {relatedMeds.map((rm, i) => {
              const rColor = cardColors[rm.id % cardColors.length];
              return (
                <div key={rm.id}
                  onClick={() => navigate(`/medicine/${rm.id}`)}
                  style={{
                    background: `linear-gradient(rgba(15,15,35,0.85), rgba(15,15,35,0.85)), ${rColor}`,
                    borderRadius: '15px', padding: '15px',
                    cursor: 'pointer', textAlign: 'center',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <img src={rm.image} alt={rm.name} style={{
                    width: '100%', height: '100px', objectFit: 'cover',
                    borderRadius: '10px', marginBottom: '8px'
                  }} />
                  <p style={{ fontWeight: 'bold', fontSize: '14px' }}>{rm.name}</p>
                  <p style={{
                    fontSize: '16px', fontWeight: 'bold',
                    background: rColor,
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                  }}>₹{rm.price}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineDetail;