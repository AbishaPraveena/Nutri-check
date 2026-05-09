import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';
import medicines from '../data/medicines';

const Dashboard = () => {
  const { orders, cart } = useContext(CartContext);
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const rewardPoints = Math.floor(totalSpent / 10);

  const categories = [...new Set(medicines.map(m => m.category))];

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: '📦', color: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' },
    { label: 'Cart Items', value: cart.length, icon: '🛒', color: 'linear-gradient(135deg, #48dbfb, #0abde3)' },
    { label: 'Total Spent', value: `₹${totalSpent}`, icon: '💸', color: 'linear-gradient(135deg, #1dd1a1, #10ac84)' },
    { label: 'Reward Points', value: rewardPoints, icon: '⭐', color: 'linear-gradient(135deg, #feca57, #f9ca24)' },
    { label: 'Medicines', value: medicines.length, icon: '💊', color: 'linear-gradient(135deg, #a29bfe, #6c5ce7)' },
    { label: 'Categories', value: categories.length, icon: '🏷️', color: 'linear-gradient(135deg, #fd79a8, #e84393)' },
  ];

  const quickLinks = [
    { to: '/home', icon: '🏠', label: 'Shop', color: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' },
    { to: '/cart', icon: '🛒', label: 'Cart', color: 'linear-gradient(135deg, #48dbfb, #0abde3)' },
    { to: '/orders', icon: '📦', label: 'Orders', color: 'linear-gradient(135deg, #1dd1a1, #10ac84)' },
    { to: '/wallet', icon: '💰', label: 'Wallet', color: 'linear-gradient(135deg, #feca57, #f9ca24)' },
    { to: '/profile', icon: '👤', label: 'Profile', color: 'linear-gradient(135deg, #a29bfe, #6c5ce7)' },
  ];

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '25px',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #fd79a8, #e84393, #a29bfe, #6c5ce7)',
        borderRadius: '20px', padding: '25px', marginBottom: '25px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        boxShadow: '0 10px 30px rgba(253,121,168,0.4)',
        overflow: 'hidden', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
        <div>
          <h2 style={{ fontSize: '26px', marginBottom: '5px' }}>
            👋 Welcome back!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
            {localStorage.getItem('user_email') || 'User'}
          </p>
        </div>
        <div style={{ fontSize: '60px' }}>💊</div>
      </div>

      {/* Stats Grid */}
      <h3 style={{ color: '#feca57', marginBottom: '15px', fontSize: '18px' }}>📊 Overview</h3>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px', marginBottom: '25px'
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{
            background: stat.color, borderRadius: '18px', padding: '20px',
            textAlign: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 12px 35px rgba(0,0,0,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)'; }}
          >
            <p style={{ fontSize: '32px', marginBottom: '5px' }}>{stat.icon}</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '3px' }}>{stat.value}</p>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <h3 style={{ color: '#feca57', marginBottom: '15px', fontSize: '18px' }}>⚡ Quick Access</h3>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '25px', flexWrap: 'wrap' }}>
        {quickLinks.map((link, i) => (
          <Link key={i} to={link.to} style={{ textDecoration: 'none' }}>
            <div style={{
              background: link.color, borderRadius: '15px',
              padding: '15px 20px', textAlign: 'center',
              minWidth: '90px', boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s', cursor: 'pointer'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <p style={{ fontSize: '28px', marginBottom: '5px' }}>{link.icon}</p>
              <p style={{ fontSize: '12px', fontWeight: 'bold', color: 'white' }}>{link.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <h3 style={{ color: '#feca57', marginBottom: '15px', fontSize: '18px' }}>🕒 Recent Orders</h3>
      {orders.length === 0 ? (
        <div style={{
          background: 'rgba(255,255,255,0.08)', borderRadius: '15px',
          padding: '25px', textAlign: 'center'
        }}>
          <p style={{ fontSize: '40px' }}>📦</p>
          <p style={{ marginTop: '10px', color: 'rgba(255,255,255,0.6)' }}>No orders yet</p>
          <Link to="/home">
            <button style={{
              marginTop: '12px', padding: '10px 25px',
              background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
              border: 'none', borderRadius: '20px',
              color: 'white', cursor: 'pointer', fontWeight: 'bold'
            }}>Shop Now 🛒</button>
          </Link>
        </div>
      ) : (
        orders.slice(-3).reverse().map((order, i) => {
          const colors = [
            'linear-gradient(135deg, #ff6b6b, #ee5a24)',
            'linear-gradient(135deg, #a29bfe, #6c5ce7)',
            'linear-gradient(135deg, #1dd1a1, #10ac84)'
          ];
          return (
            <div key={order.id} style={{
              background: 'rgba(255,255,255,0.08)',
              borderRadius: '15px', padding: '15px',
              marginBottom: '12px', display: 'flex',
              justifyContent: 'space-between', alignItems: 'center',
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'transform 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateX(5px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: colors[i % colors.length],
                  display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '18px'
                }}>📦</div>
                <div>
                  <p style={{ fontWeight: 'bold', fontSize: '14px' }}>Order #{String(order.id).slice(-4)}</p>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{order.items.length} items</p>
                </div>
              </div>
              <p style={{
                fontWeight: 'bold', fontSize: '16px',
                background: colors[i % colors.length],
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
              }}>₹{order.total}</p>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Dashboard;