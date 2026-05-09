import React, { createContext, useState, useContext } from 'react';

export const LanguageContext = createContext();

export const translations = {
  en: {
    welcome: '🌿 Welcome to NutriCheck 💊',
    subtitle: 'Check food-medicine interactions & order medicines easily!',
    buyMedicines: '🛒 Buy Medicines',
    addToCart: '🛒 Add to Cart',
    cart: '🛒 Cart',
    orders: '📦 Orders',
    profile: '👤 Profile',
    wallet: '💰 Wallet',
    logout: '🔐 Logout',
    home: '🏠 Home',
    search: '🔍 Search medicine...',
    checkInteraction: '🔍 Check Food–Medicine Interaction',
  },
  ta: {
    welcome: '🌿 NutriCheck-க்கு வரவேற்கிறோம் 💊',
    subtitle: 'உணவு-மருந்து தொடர்புகளை சரிபார்க்கவும் & மருந்துகளை ஆர்டர் செய்யவும்!',
    buyMedicines: '🛒 மருந்துகள் வாங்க',
    addToCart: '🛒 கார்ட்டில் சேர்',
    cart: '🛒 கார்ட்',
    orders: '📦 ஆர்டர்கள்',
    profile: '👤 சுயவிவரம்',
    wallet: '💰 வாலட்',
    logout: '🔐 வெளியேறு',
    home: '🏠 முகப்பு',
    search: '🔍 மருந்து தேடுங்கள்...',
    checkInteraction: '🔍 உணவு-மருந்து தொடர்பு சரிபார்க்கவும்',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const t = translations[language];
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);