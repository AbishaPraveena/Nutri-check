import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please enter email and password!'); return; }
    const savedEmail = localStorage.getItem('user_email');
    const savedPassword = localStorage.getItem('user_password');
    if (email === savedEmail && password === savedPassword) {
      navigate('/home');
    } else {
      setError('Invalid email or password! Please signup first.');
    }
  };

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      minHeight: '100vh', width: '100%',
      background: 'linear-gradient(135deg, #fd79a8 0%, #e84393 25%, #a29bfe 50%, #6c5ce7 75%, #48dbfb 100%)',
    }}>
      {/* Decorative circles */}
      <div style={{ position: 'fixed', top: '-80px', left: '-80px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
      <div style={{ position: 'fixed', bottom: '-60px', right: '-60px', width: '250px', height: '250px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
      <div style={{ position: 'fixed', top: '40%', left: '-40px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

      <div style={{
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(20px)',
        padding: '45px', borderRadius: '25px',
        width: '400px', color: 'white',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.3)',
        position: 'relative', zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <div style={{
            width: '70px', height: '70px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #feca57, #ff6b6b)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            fontSize: '32px', margin: '0 auto 12px',
            boxShadow: '0 8px 25px rgba(255,107,107,0.5)'
          }}>💊</div>
          <h2 style={{ fontSize: '26px', fontWeight: 'bold', margin: 0 }}>NutriCheck Login</h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', marginTop: '5px' }}>
            Welcome back! 👋
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ position: 'relative', marginBottom: '12px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '12px', fontSize: '18px' }}>📧</span>
            <input
              type="email" placeholder="Email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              style={{
                width: '100%', padding: '12px 12px 12px 42px',
                borderRadius: '12px', border: '2px solid rgba(255,255,255,0.3)',
                fontSize: '15px', boxSizing: 'border-box',
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white', outline: 'none'
              }}
            />
          </div>

          <div style={{ position: 'relative', marginBottom: '12px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '12px', fontSize: '18px' }}>🔒</span>
            <input
              type="password" placeholder="Password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              style={{
                width: '100%', padding: '12px 12px 12px 42px',
                borderRadius: '12px', border: '2px solid rgba(255,255,255,0.3)',
                fontSize: '15px', boxSizing: 'border-box',
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white', outline: 'none'
              }}
            />
          </div>

          {error && (
            <div style={{
              backgroundColor: 'rgba(255,107,107,0.3)', padding: '10px',
              borderRadius: '10px', marginBottom: '10px',
              fontSize: '13px', color: '#ffe0e0', border: '1px solid rgba(255,107,107,0.5)'
            }}>⚠️ {error}</div>
          )}

          <button type="submit" style={{
            width: '100%', padding: '14px',
            background: 'linear-gradient(90deg, #feca57, #ff6b6b, #fd79a8)',
            color: 'white', border: 'none', borderRadius: '12px',
            cursor: 'pointer', fontSize: '16px', fontWeight: 'bold',
            marginTop: '8px', boxShadow: '0 6px 20px rgba(255,107,107,0.4)',
            transition: 'transform 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Login 🚀
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#feca57', fontWeight: 'bold', textDecoration: 'none' }}>
            Sign up ✨
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;