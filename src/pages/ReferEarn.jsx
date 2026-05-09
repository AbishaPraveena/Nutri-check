import React, { useState } from 'react';

const ReferEarn = () => {
  const referCode = 'NUTRI' + (localStorage.getItem('user_email') || 'USER').slice(0, 4).toUpperCase();
  const [copied, setCopied] = useState(false);
  const [friendEmail, setFriendEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [referrals] = useState([
    { name: 'Friend 1', status: 'Joined', reward: 50, color: 'linear-gradient(135deg, #1dd1a1, #10ac84)' },
    { name: 'Friend 2', status: 'Pending', reward: 0, color: 'linear-gradient(135deg, #feca57, #f9ca24)' },
  ]);

  const copyCode = () => {
    navigator.clipboard.writeText(referCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendInvite = () => {
    if (!friendEmail) { alert('Enter email!'); return; }
    setSent(true);
    setFriendEmail('');
    setTimeout(() => setSent(false), 2000);
  };

  const cardColors = [
    'linear-gradient(135deg, #ff6b6b, #ee5a24)',
    'linear-gradient(135deg, #48dbfb, #0abde3)',
    'linear-gradient(135deg, #1dd1a1, #10ac84)',
  ];

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '30px',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    }}>
      <h2 style={{ fontSize: '28px', marginBottom: '25px', color: '#feca57' }}>
        🎁 Refer & Earn
      </h2>

      {/* Hero Card */}
      <div style={{
        background: 'linear-gradient(135deg, #fd79a8, #e84393, #a29bfe, #6c5ce7)',
        borderRadius: '25px', padding: '35px', marginBottom: '25px',
        textAlign: 'center', boxShadow: '0 12px 40px rgba(253,121,168,0.4)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
        <p style={{ fontSize: '50px', marginBottom: '10px' }}>🎁</p>
        <h3 style={{ fontSize: '22px', marginBottom: '8px' }}>Refer Friends & Earn ₹50!</h3>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
          For every friend who joins, you earn ₹50 wallet credit!
        </p>
      </div>

      {/* How it works */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '25px' }}>
        {[
          { icon: '📤', title: 'Share Code', desc: 'Share your unique referral code', color: cardColors[0] },
          { icon: '👥', title: 'Friend Joins', desc: 'Friend signs up using your code', color: cardColors[1] },
          { icon: '💰', title: 'Earn ₹50', desc: 'Get ₹50 added to your wallet!', color: cardColors[2] },
        ].map((step, i) => (
          <div key={i} style={{
            background: step.color, borderRadius: '18px', padding: '20px',
            textAlign: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <p style={{ fontSize: '32px', marginBottom: '8px' }}>{step.icon}</p>
            <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>{step.title}</p>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)' }}>{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Referral Code */}
      <div style={{
        background: 'rgba(255,255,255,0.08)', borderRadius: '20px',
        padding: '25px', marginBottom: '20px',
        border: '1px solid rgba(255,255,255,0.15)'
      }}>
        <h3 style={{ color: '#feca57', marginBottom: '15px' }}>🏷️ Your Referral Code</h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{
            flex: 1, padding: '15px', borderRadius: '15px',
            background: 'linear-gradient(135deg, rgba(162,155,254,0.2), rgba(108,92,231,0.2))',
            border: '2px dashed rgba(162,155,254,0.5)',
            textAlign: 'center', fontSize: '22px', fontWeight: 'bold',
            letterSpacing: '4px', color: '#a29bfe'
          }}>
            {referCode}
          </div>
          <button onClick={copyCode} style={{
            padding: '15px 25px',
            background: copied
              ? 'linear-gradient(135deg, #1dd1a1, #10ac84)'
              : 'linear-gradient(135deg, #a29bfe, #6c5ce7)',
            border: 'none', borderRadius: '15px', cursor: 'pointer',
            color: 'white', fontWeight: 'bold', fontSize: '15px',
            boxShadow: '0 6px 20px rgba(162,155,254,0.4)'
          }}>
            {copied ? '✅ Copied!' : '📋 Copy'}
          </button>
        </div>
      </div>

      {/* Send Invite */}
      <div style={{
        background: 'rgba(255,255,255,0.08)', borderRadius: '20px',
        padding: '25px', marginBottom: '25px',
        border: '1px solid rgba(255,255,255,0.15)'
      }}>
        <h3 style={{ color: '#feca57', marginBottom: '15px' }}>📧 Invite by Email</h3>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            type="email" placeholder="Friend's email address"
            value={friendEmail}
            onChange={(e) => setFriendEmail(e.target.value)}
            style={{
              flex: 1, padding: '12px', borderRadius: '12px',
              border: '2px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)', color: 'white',
              fontSize: '14px', outline: 'none'
            }}
          />
          <button onClick={sendInvite} style={{
            padding: '12px 25px',
            background: sent
              ? 'linear-gradient(135deg, #1dd1a1, #10ac84)'
              : 'linear-gradient(135deg, #fd79a8, #e84393)',
            border: 'none', borderRadius: '12px', cursor: 'pointer',
            color: 'white', fontWeight: 'bold',
            boxShadow: '0 6px 20px rgba(253,121,168,0.4)'
          }}>
            {sent ? '✅ Sent!' : '📤 Send'}
          </button>
        </div>
      </div>

      {/* Referral History */}
      <h3 style={{ color: '#feca57', marginBottom: '15px' }}>👥 Referral History</h3>
      {referrals.map((ref, i) => (
        <div key={i} style={{
          background: 'rgba(255,255,255,0.08)', borderRadius: '15px',
          padding: '15px', marginBottom: '10px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: ref.color,
              display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '18px'
            }}>👤</div>
            <div>
              <p style={{ fontWeight: 'bold' }}>{ref.name}</p>
              <span style={{
                padding: '2px 10px', borderRadius: '10px',
                background: ref.color, fontSize: '11px', color: 'white'
              }}>{ref.status}</span>
            </div>
          </div>
          <p style={{ fontWeight: 'bold', color: ref.reward > 0 ? '#1dd1a1' : 'rgba(255,255,255,0.4)' }}>
            {ref.reward > 0 ? `+₹${ref.reward}` : 'Pending'}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ReferEarn;