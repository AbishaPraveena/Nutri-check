import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const COUPONS = {
  'NUTRI10': 10,
  'HEALTH20': 20,
  'FIRST50': 50,
};

const Checkout = () => {
  const { cart, placeOrder } = useContext(CartContext);
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [address, setAddress] = useState({
    name: '', phone: '', street: '', city: '', pincode: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const total = Math.max(0, subtotal - discount);

  const applyCoupon = () => {
    if (COUPONS[coupon.toUpperCase()]) {
      setDiscount(COUPONS[coupon.toUpperCase()]);
      setCouponMsg(`✅ Coupon applied! ₹${COUPONS[coupon.toUpperCase()]} discount!`);
    } else {
      setDiscount(0);
      setCouponMsg('❌ Invalid coupon code!');
    }
  };

  const handleOrder = () => {
    if (!address.name || !address.phone || !address.street || !address.city || !address.pincode) {
      alert('Please fill delivery address!');
      return;
    }
    placeOrder();
    navigate('/orders');
  };

  return (
    <div style={{
      minHeight: '100vh', width: '100%', color: 'white', padding: '30px',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
        url('https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=1600')`,
      backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed'
    }}>
      <h2 style={{ color: '#feca57', fontSize: '28px', marginBottom: '25px' }}>🧾 Checkout</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', flexWrap: 'wrap' }}>

          {/* Left — Address */}
          <div>
            <div style={{
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)',
              padding: '20px', borderRadius: '15px', marginBottom: '20px',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <h3 style={{ color: '#feca57', marginBottom: '15px' }}>📍 Delivery Address</h3>
              {[
                { key: 'name', placeholder: '👤 Full Name' },
                { key: 'phone', placeholder: '📱 Phone Number' },
                { key: 'street', placeholder: '🏠 Street Address' },
                { key: 'city', placeholder: '🏙️ City' },
                { key: 'pincode', placeholder: '📮 Pincode' },
              ].map((field) => (
                <input
                  key={field.key}
                  type="text"
                  placeholder={field.placeholder}
                  value={address[field.key]}
                  onChange={(e) => setAddress({ ...address, [field.key]: e.target.value })}
                  style={{
                    width: '100%', padding: '10px', margin: '6px 0',
                    borderRadius: '10px', border: 'none', fontSize: '14px',
                    boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.9)'
                  }}
                />
              ))}
            </div>

            {/* Coupon */}
            <div style={{
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)',
              padding: '20px', borderRadius: '15px',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <h3 style={{ color: '#feca57', marginBottom: '15px' }}>🎯 Coupon Code</h3>
              <p style={{ fontSize: '12px', color: '#dfe6e9', marginBottom: '10px' }}>
                Try: NUTRI10, HEALTH20, FIRST50
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  style={{
                    flex: 1, padding: '10px', borderRadius: '10px',
                    border: 'none', fontSize: '14px'
                  }}
                />
                <button
                  onClick={applyCoupon}
                  style={{
                    padding: '10px 16px',
                    background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
                    color: '#2d3436', border: 'none', borderRadius: '10px',
                    cursor: 'pointer', fontWeight: 'bold'
                  }}
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p style={{
                  marginTop: '10px', fontSize: '13px',
                  color: discount > 0 ? '#6bff6b' : '#ff6b6b'
                }}>
                  {couponMsg}
                </p>
              )}
            </div>
          </div>

          {/* Right — Order Summary */}
          <div>
            <div style={{
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)',
              padding: '20px', borderRadius: '15px',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <h3 style={{ color: '#feca57', marginBottom: '15px' }}>🛒 Order Summary</h3>
              {cart.map((item, index) => (
                <div key={index} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                  <span>💊 {item.name}</span>
                  <span style={{ color: '#feca57' }}>₹{item.price}</span>
                </div>
              ))}

              <div style={{ marginTop: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#6bff6b' }}>
                    <span>Discount</span>
                    <span>- ₹{discount}</span>
                  </div>
                )}
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontWeight: 'bold', fontSize: '18px', color: '#feca57',
                  borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '10px'
                }}>
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                onClick={handleOrder}
                style={{
                  width: '100%', marginTop: '20px', padding: '14px',
                  background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
                  color: '#2d3436', border: 'none', borderRadius: '15px',
                  cursor: 'pointer', fontSize: '16px', fontWeight: 'bold'
                }}
              >
                Place Order ✅
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;