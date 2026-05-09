import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const cardColors = [
  'linear-gradient(135deg, #ff6b6b, #ee5a24)',
  'linear-gradient(135deg, #feca57, #f9ca24)',
  'linear-gradient(135deg, #48dbfb, #0abde3)',
  'linear-gradient(135deg, #ff9ff3, #f368e0)',
  'linear-gradient(135deg, #54a0ff, #2e86de)',
  'linear-gradient(135deg, #1dd1a1, #10ac84)',
  'linear-gradient(135deg, #a29bfe, #6c5ce7)',
  'linear-gradient(135deg, #fd79a8, #e84393)',
];

const CartPage = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '30px',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
        url('https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=1600')`,
      backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed'
    }}>
      <h2 style={{ fontSize: '30px', marginBottom: '25px', color: '#feca57' }}>
        🛒 Your Cart
      </h2>

      {cart.length === 0 ? (
        <div style={{
          textAlign: 'center', marginTop: '80px',
          background: 'rgba(255,255,255,0.1)',
          padding: '40px', borderRadius: '20px',
          backdropFilter: 'blur(10px)'
        }}>
          <p style={{ fontSize: '60px', marginBottom: '15px' }}>🛒</p>
          <p style={{ fontSize: '20px', marginBottom: '20px' }}>Your cart is empty!</p>
          <Link to="/home">
            <button style={{
              padding: '12px 30px',
              background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
              border: 'none', borderRadius: '25px',
              cursor: 'pointer', fontWeight: 'bold',
              fontSize: '16px', color: 'white',
              boxShadow: '0 6px 20px rgba(255,107,107,0.4)'
            }}>
              🛍️ Shop Now
            </button>
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item, index) => {
            const color = cardColors[index % cardColors.length];
            return (
              <div key={index} style={{
                backdropFilter: 'blur(10px)',
                borderRadius: '18px',
                marginBottom: '15px',
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundImage: `linear-gradient(rgba(20,20,40,0.85), rgba(20,20,40,0.85)), ${color}`,
                border: '1px solid rgba(255,255,255,0.15)',
                transition: 'transform 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(5px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  {/* Color circle */}
                  <div style={{
                    width: '50px', height: '50px', borderRadius: '50%',
                    background: color,
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    fontSize: '22px', flexShrink: 0
                  }}>
                    {item.type === 'Tablet' ? '💊' : '🧴'}
                  </div>
                  <img
                    src={item.image} alt={item.name}
                    style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '12px' }}
                  />
                  <div>
                    <h4 style={{ margin: 0, fontSize: '17px' }}>{item.name}</h4>
                    <span style={{
                      display: 'inline-block', padding: '2px 10px',
                      borderRadius: '15px', fontSize: '11px',
                      background: color, color: 'white', marginTop: '4px'
                    }}>
                      {item.type}
                    </span>
                    <p style={{
                      margin: '4px 0 0', fontWeight: 'bold', fontSize: '18px',
                      background: color,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>₹{item.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    padding: '8px 18px',
                    background: 'linear-gradient(90deg, #ff6b6b, #ee5a24)',
                    color: 'white', border: 'none',
                    borderRadius: '20px', cursor: 'pointer',
                    fontWeight: 'bold', fontSize: '13px',
                    boxShadow: '0 4px 12px rgba(255,107,107,0.4)'
                  }}
                >❌ Remove</button>
              </div>
            );
          })}

          {/* Total */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(253,121,168,0.2), rgba(162,155,254,0.2))',
            backdropFilter: 'blur(10px)',
            padding: '25px', borderRadius: '18px',
            marginTop: '20px',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: '#feca57', fontSize: '22px' }}>Total: ₹{total}</h3>
              <Link to="/checkout">
                <button style={{
                  padding: '12px 30px',
                  background: 'linear-gradient(90deg, #fd79a8, #a29bfe, #48dbfb)',
                  color: 'white', border: 'none',
                  borderRadius: '25px', cursor: 'pointer',
                  fontSize: '16px', fontWeight: 'bold',
                  boxShadow: '0 6px 20px rgba(162,155,254,0.4)'
                }}>
                  Checkout 🚀
                </button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;