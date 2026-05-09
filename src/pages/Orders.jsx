import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';

const statusSteps = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

const cardColors = [
  { bg: 'linear-gradient(135deg, #ff6b6b, #ee5a24)', shadow: 'rgba(255,107,107,0.3)' },
  { bg: 'linear-gradient(135deg, #48dbfb, #0abde3)', shadow: 'rgba(72,219,251,0.3)' },
  { bg: 'linear-gradient(135deg, #ff9ff3, #f368e0)', shadow: 'rgba(255,159,243,0.3)' },
  { bg: 'linear-gradient(135deg, #54a0ff, #2e86de)', shadow: 'rgba(84,160,255,0.3)' },
  { bg: 'linear-gradient(135deg, #1dd1a1, #10ac84)', shadow: 'rgba(29,209,161,0.3)' },
  { bg: 'linear-gradient(135deg, #feca57, #f9ca24)', shadow: 'rgba(254,202,87,0.3)' },
  { bg: 'linear-gradient(135deg, #a29bfe, #6c5ce7)', shadow: 'rgba(162,155,254,0.3)' },
  { bg: 'linear-gradient(135deg, #fd79a8, #e84393)', shadow: 'rgba(253,121,168,0.3)' },
];

const Orders = () => {
  const { orders } = useContext(CartContext);
  const [activeStatus, setActiveStatus] = useState({});

  const updateStatus = (orderId) => {
    setActiveStatus((prev) => {
      const current = prev[orderId] || 0;
      if (current < statusSteps.length - 1) {
        return { ...prev, [orderId]: current + 1 };
      }
      return prev;
    });
  };

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '30px',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
        url('https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=1600')`,
      backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed'
    }}>
      <h2 style={{ fontSize: '30px', marginBottom: '25px', color: '#feca57' }}>
        📦 My Orders
      </h2>

      {orders.length === 0 ? (
        <div style={{
          textAlign: 'center', marginTop: '80px',
          background: 'rgba(255,255,255,0.1)',
          padding: '40px', borderRadius: '20px'
        }}>
          <p style={{ fontSize: '60px' }}>📦</p>
          <p style={{ fontSize: '20px', marginTop: '15px' }}>No orders yet 😊</p>
        </div>
      ) : (
        orders.map((order, index) => {
          const color = cardColors[index % cardColors.length];
          const statusIndex = activeStatus[order.id] || 0;
          return (
            <div key={order.id} style={{
              backgroundImage: `linear-gradient(rgba(15,15,35,0.9), rgba(15,15,35,0.9)), ${color.bg}`,
              backdropFilter: 'blur(10px)',
              margin: '15px 0', padding: '22px',
              borderRadius: '18px',
              border: '1px solid rgba(255,255,255,0.15)',
              boxShadow: `0 8px 25px ${color.shadow}`,
              transition: 'transform 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {/* Order header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%',
                    background: color.bg,
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    fontSize: '18px'
                  }}>📦</div>
                  <p style={{ fontWeight: 'bold', color: '#feca57' }}>
                    Order #{String(order.id).slice(-4)}
                  </p>
                </div>
                <span style={{
                  padding: '4px 12px', borderRadius: '15px',
                  background: color.bg, fontSize: '12px',
                  fontWeight: 'bold', color: 'white'
                }}>
                  {statusSteps[statusIndex]}
                </span>
              </div>

              {/* Items */}
              {order.items.map((item, i) => (
                <p key={i} style={{
                  margin: '5px 0', fontSize: '14px',
                  padding: '6px 10px',
                  background: 'rgba(255,255,255,0.07)',
                  borderRadius: '8px'
                }}>
                  💊 {item.name} — <span style={{ color: '#feca57' }}>₹{item.price}</span>
                </p>
              ))}

              <p style={{
                fontWeight: 'bold', marginTop: '12px', fontSize: '18px',
                background: color.bg,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Total: ₹{order.total}
              </p>

              {/* Status Steps */}
              <div style={{ marginTop: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  {statusSteps.map((step, i) => (
                    <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                      <div style={{
                        width: '32px', height: '32px', borderRadius: '50%',
                        background: i <= statusIndex ? color.bg : 'rgba(255,255,255,0.15)',
                        margin: '0 auto 5px',
                        display: 'flex', justifyContent: 'center', alignItems: 'center',
                        fontSize: '13px', fontWeight: 'bold',
                        color: 'white',
                        boxShadow: i <= statusIndex ? `0 4px 12px ${color.shadow}` : 'none'
                      }}>
                        {i <= statusIndex ? '✓' : i + 1}
                      </div>
                      <p style={{
                        fontSize: '10px',
                        color: i <= statusIndex ? '#feca57' : 'rgba(255,255,255,0.4)'
                      }}>{step}</p>
                    </div>
                  ))}
                </div>

                {statusIndex < statusSteps.length - 1 ? (
                  <button
                    onClick={() => updateStatus(order.id)}
                    style={{
                      marginTop: '12px', padding: '8px 20px',
                      background: color.bg,
                      color: 'white', border: 'none',
                      borderRadius: '20px', cursor: 'pointer',
                      fontWeight: 'bold', fontSize: '13px',
                      boxShadow: `0 4px 15px ${color.shadow}`
                    }}
                  >Update Status ➡️</button>
                ) : (
                  <p style={{ color: '#1dd1a1', fontWeight: 'bold', marginTop: '10px' }}>
                    ✅ Order Delivered!
                  </p>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Orders;