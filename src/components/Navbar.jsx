import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ThemeContext } from '../App';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_password');
    navigate('/login');
  };

  const navLinks = [
    { path: '/home', label: t.home },
    { path: '/cart', label: t.cart },
    { path: '/orders', label: t.orders },
    { path: '/profile', label: t.profile },
    { path: '/wallet', label: t.wallet },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: 'linear-gradient(90deg, #fd79a8, #e84393, #fd79a8, #fab1d3)',
      padding: '12px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
      flexWrap: 'wrap',
      gap: '10px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Logo */}
      <h2 style={{ color: '#2d3436', fontWeight: 'bold', fontSize: '22px' }}>
        💊 NutriCheck
      </h2>

      <ul style={{
        display: 'flex', gap: '10px',
        listStyle: 'none', margin: 0,
        flexWrap: 'wrap', alignItems: 'center'
      }}>

        {/* Nav Links */}
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              style={{
                textDecoration: 'none',
                padding: '7px 14px',
                borderRadius: '20px',
                fontWeight: 'bold',
                fontSize: '14px',
                display: 'inline-block',
                transition: 'all 0.2s ease',
                background: isActive(link.path)
                  ? 'rgba(0,0,0,0.25)'
                  : 'rgba(255,255,255,0.3)',
                color: isActive(link.path) ? 'white' : '#2d3436',
                boxShadow: isActive(link.path)
                  ? '0 4px 12px rgba(0,0,0,0.3)'
                  : 'none',
                transform: isActive(link.path) ? 'scale(1.08)' : 'scale(1)',
                borderBottom: isActive(link.path)
                  ? '3px solid white'
                  : '3px solid transparent'
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}

        {/* Language Toggle */}
        <li>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            style={{
              padding: '7px 14px',
              background: 'rgba(255,255,255,0.3)',
              color: '#2d3436',
              border: 'none', borderRadius: '20px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
              transition: 'all 0.2s ease'
            }}
          >
            {language === 'en' ? '🌐 தமிழ்' : '🌐 English'}
          </button>
        </li>

        {/* Dark Mode */}
        <li>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: '7px 14px',
              background: darkMode
                ? 'rgba(0,0,0,0.4)'
                : 'rgba(255,255,200,0.6)',
              color: darkMode ? 'white' : '#2d3436',
              border: 'none', borderRadius: '20px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
          >
            {darkMode ? '🌙 Dark' : '☀️ Light'}
          </button>
        </li>

        {/* Logout */}
        <li>
          <button
            onClick={handleLogout}
            style={{
              padding: '7px 14px',
              background: 'linear-gradient(90deg, #fd79a8, #e84393, #fd79a8, #fab1d3)',
              color: 'white',
              border: 'none', borderRadius: '20px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              transition: 'all 0.2s ease'
            }}
          >
            {t.logout}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;