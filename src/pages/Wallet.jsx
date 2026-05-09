import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Wallet = () => {
  const { orders } = useContext(CartContext);
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const rewardPoints = Math.floor(totalSpent / 10);
  const walletBalance = rewardPoints * 2;

  const transactions = orders.map((order, index) => ({
    id: order.id,
    amount: order.total,
    points: Math.floor(order.total / 10),
    index
  }));

  const cardColors = [
    { bg: 'linear-gradient(135deg, #ff6b6b, #ee5a24)', shadow: 'rgba(255,107,107,0.4)' },
    { bg: 'linear-gradient(135deg, #48dbfb, #0abde3)', shadow: 'rgba(72,219,251,0.4)' },
    { bg: 'linear-gradient(135deg, #ff9ff3, #f368e0)', shadow: 'rgba(255,159,243,0.4)' },
    { bg: 'linear-gradient(135deg, #54a0ff, #2e86de)', shadow: 'rgba(84,160,255,0.4)' },
    { bg: 'linear-gradient(135deg, #1dd1a1, #10ac84)', shadow: 'rgba(29,209,161,0.4)' },
    { bg: 'linear-gradient(135deg, #feca57, #f9ca24)', shadow: 'rgba(254,202,87,0.4)' },
    { bg: 'linear-gradient(135deg, #a29bfe, #6c5ce7)', shadow: 'rgba(162,155,254,0.4)' },
    { bg: 'linear-gradient(135deg, #fd79a8, #e84393)', shadow: 'rgba(253,121,168,0.4)' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      color: 'white',
      padding: '30px',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
        url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      <h2 style={{ fontSize: '28px', marginBottom: '25px', color: '#feca57' }}>
        💰 My Wallet
      </h2>

      {/* Main Wallet Card */}
      <div style={{
        background: 'linear-gradient(135deg, #fd79a8, #e84393, #a29bfe, #6c5ce7)',
        borderRadius: '24px',
        padding: '35px',
        maxWidth: '420px',
        marginBottom: '30px',
        boxShadow: '0 12px 40px rgba(253,121,168,0.5)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '-30px', right: '-30px',
          width: '120px', height: '120px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)'
        }} />
        <div style={{
          position: 'absolute', bottom: '-20px', left: '-20px',
          width: '80px', height: '80px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)'
        }} />

        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '5px' }}>
          💊 NutriCheck Wallet
        </p>
        <h1 style={{ color: 'white', fontSize: '44px', margin: '10px 0', fontWeight: 'bold' }}>
          ₹{walletBalance}
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px' }}>
          Available Balance
        </p>

        {/* Divider */}
        <div style={{
          height: '1px', background: 'rgba(255,255,255,0.3)',
          margin: '20px 0'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>Reward Points</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>⭐ {rewardPoints}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>Total Orders</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>📦 {orders.length}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>Total Spent</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>₹{totalSpent}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px',
        maxWidth: '650px',
        marginBottom: '30px'
      }}>
        {[
          { label: '🛒 Total Orders', value: orders.length, color: cardColors[0] },
          { label: '💸 Total Spent', value: `₹${totalSpent}`, color: cardColors[2] },
          { label: '⭐ Reward Points', value: rewardPoints, color: cardColors[6] },
        ].map((stat, i) => (
          <div key={i} style={{
            background: stat.color.bg,
            borderRadius: '18px',
            padding: '20px',
            textAlign: 'center',
            boxShadow: `0 8px 25px ${stat.color.shadow}`,
            transition: 'transform 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <p style={{ fontSize: '26px', fontWeight: 'bold', color: 'white' }}>
              {stat.value}
            </p>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)' }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px',
        maxWidth: '650px',
        marginBottom: '30px'
      }}>
        {[
          { icon: '💊', text: 'Every ₹10 spent', sub: '= 1 Reward Point', color: cardColors[1] },
          { icon: '💰', text: '1 Reward Point', sub: '= ₹2 Balance', color: cardColors[4] },
          { icon: '🎁', text: 'Use Balance', sub: 'On next order!', color: cardColors[7] },
        ].map((item, i) => (
          <div key={i} style={{
            background: item.color.bg,
            borderRadius: '18px',
            padding: '20px',
            textAlign: 'center',
            boxShadow: `0 8px 25px ${item.color.shadow}`,
            transition: 'transform 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <p style={{ fontSize: '30px', marginBottom: '8px' }}>{item.icon}</p>
            <p style={{ fontWeight: 'bold', color: 'white', fontSize: '14px' }}>{item.text}</p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '12px' }}>{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Transaction History */}
      <div style={{ maxWidth: '650px' }}>
        <h3 style={{ color: '#feca57', marginBottom: '15px', fontSize: '20px' }}>
          🧾 Transaction History
        </h3>

        {transactions.length === 0 ? (
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '15px', padding: '25px',
            textAlign: 'center'
          }}>
            <p>No transactions yet 😊</p>
          </div>
        ) : (
          transactions.map((txn) => {
            const color = cardColors[txn.index % cardColors.length];
            return (
              <div key={txn.id} style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                padding: '15px 20px',
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid rgba(255,255,255,0.15)',
                borderLeft: `4px solid`,
                borderLeftColor: 'transparent',
                backgroundImage: `linear-gradient(rgba(30,30,50,0.7), rgba(30,30,50,0.7)), ${color.bg}`,
                transition: 'transform 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(5px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '42px', height: '42px', borderRadius: '50%',
                    background: color.bg,
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    fontSize: '18px', boxShadow: `0 4px 12px ${color.shadow}`
                  }}>
                    🛒
                  </div>
                  <div>
                    <p style={{ fontWeight: 'bold', fontSize: '14px' }}>
                      Order #{String(txn.id).slice(-4)}
                    </p>
                    <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                      +{txn.points} reward points earned
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{
                    fontWeight: 'bold', fontSize: '16px',
                    background: color.bg,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    ₹{txn.amount}
                  </p>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Spent</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Wallet;