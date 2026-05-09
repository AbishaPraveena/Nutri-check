import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [paid, setPaid] = useState(false);
  const [points, setPoints] = useState(0);
  const [activeCard, setActiveCard] = useState(0);

  const paymentMethods = [
    { icon: '💳', label: 'Credit Card', color: 'linear-gradient(135deg, #a29bfe, #6c5ce7)' },
    { icon: '🏦', label: 'Debit Card', color: 'linear-gradient(135deg, #54a0ff, #2e86de)' },
    { icon: '📱', label: 'UPI', color: 'linear-gradient(135deg, #1dd1a1, #10ac84)' },
    { icon: '💰', label: 'Net Banking', color: 'linear-gradient(135deg, #feca57, #f9ca24)' },
  ];

  const handlePayment = (e) => {
    e.preventDefault();
    if (!name || !cardNumber || !amount) { alert('Fill all fields'); return; }
    const earned = Math.floor(amount / 10);
    setPoints(earned);
    setPaid(true);
    setTimeout(() => navigate('/orders'), 3000);
  };

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
        url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600')`,
      backgroundSize: 'cover', backgroundPosition: 'center', padding: '30px'
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px)',
        padding: '40px', borderRadius: '25px',
        width: '420px', color: 'white',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        border: '1px solid rgba(255,255,255,0.2)'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '25px', color: '#feca57', fontSize: '26px' }}>
          💳 Payment
        </h2>

        {!paid ? (
          <>
            {/* Payment Method Selector */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '20px' }}>
              {paymentMethods.map((method, i) => (
                <div
                  key={i}
                  onClick={() => setActiveCard(i)}
                  style={{
                    padding: '10px 5px', borderRadius: '12px', textAlign: 'center',
                    cursor: 'pointer', transition: 'all 0.2s',
                    background: activeCard === i ? method.color : 'rgba(255,255,255,0.1)',
                    border: activeCard === i ? 'none' : '1px solid rgba(255,255,255,0.2)',
                    transform: activeCard === i ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: activeCard === i ? '0 6px 20px rgba(0,0,0,0.3)' : 'none'
                  }}
                >
                  <p style={{ fontSize: '20px', marginBottom: '4px' }}>{method.icon}</p>
                  <p style={{ fontSize: '10px', fontWeight: 'bold' }}>{method.label}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handlePayment}>
              {[
                { placeholder: '👤 Cardholder Name', value: name, onChange: setName, type: 'text' },
                { placeholder: '💳 Card Number', value: cardNumber, onChange: setCardNumber, type: 'number' },
                { placeholder: '💰 Amount (₹)', value: amount, onChange: setAmount, type: 'number' },
              ].map((field, i) => (
                <input
                  key={i}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  style={{
                    width: '100%', padding: '12px', margin: '8px 0',
                    borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '15px', boxSizing: 'border-box',
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    color: 'white', outline: 'none'
                  }}
                />
              ))}

              <button type="submit" style={{
                width: '100%', padding: '14px',
                background: paymentMethods[activeCard].color,
                color: 'white', border: 'none', borderRadius: '12px',
                cursor: 'pointer', fontSize: '16px', fontWeight: 'bold',
                marginTop: '10px', boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                transition: 'transform 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                Pay Now 💳
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #1dd1a1, #10ac84)',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              fontSize: '40px', margin: '0 auto 20px',
              boxShadow: '0 8px 25px rgba(29,209,161,0.5)'
            }}>✅</div>
            <h3 style={{ color: '#1dd1a1', fontSize: '24px', marginBottom: '10px' }}>
              Payment Successful!
            </h3>
            <p style={{ fontSize: '16px', marginBottom: '8px' }}>
              You earned <strong style={{ color: '#feca57', fontSize: '20px' }}>{points}</strong> reward points! 🎉
            </p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
              Redirecting to orders...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;