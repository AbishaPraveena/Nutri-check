import React, { useState } from 'react';

const responses = {
  'paracetamol': '💊 Paracetamol is used for fever and mild pain. Avoid alcohol while taking it.',
  'ibuprofen': '💊 Ibuprofen reduces pain and inflammation. Take with food to avoid stomach upset.',
  'aspirin': '💊 Aspirin is a blood thinner. Avoid if you have stomach ulcers.',
  'cetirizine': '💊 Cetirizine is an antihistamine for allergies. May cause drowsiness.',
  'dolo': '💊 Dolo 650 contains Paracetamol 650mg. Good for fever relief.',
  'vitamin': '🌿 Multivitamins help fill nutritional gaps. Take with meals.',
  'syrup': '🧴 Always shake syrups before use. Store in cool dry place.',
  'side effect': '⚠️ Common side effects include nausea, dizziness. Consult a doctor if severe.',
  'dosage': '📋 Always follow prescribed dosage. Never self-medicate.',
  'hello': '👋 Hello! I am NutriCheck Bot. Ask me about any medicine!',
  'hi': '👋 Hi there! How can I help you today?',
  'help': '🤖 Ask me about Paracetamol, Ibuprofen, Aspirin etc!',
};

const botColors = [
  'linear-gradient(135deg, #fd79a8, #e84393)',
  'linear-gradient(135deg, #a29bfe, #6c5ce7)',
  'linear-gradient(135deg, #48dbfb, #0abde3)',
  'linear-gradient(135deg, #1dd1a1, #10ac84)',
  'linear-gradient(135deg, #feca57, #f9ca24)',
  'linear-gradient(135deg, #ff6b6b, #ee5a24)',
];

const getResponse = (input) => {
  const lower = input.toLowerCase();
  for (const key in responses) {
    if (lower.includes(key)) return responses[key];
  }
  return "🤔 I'm not sure about that. Please consult a doctor for specific medical advice.";
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hi! I am NutriCheck Bot. Ask me about medicines!', colorIndex: 0 }
  ]);
  const [input, setInput] = useState('');
  const [colorIndex, setColorIndex] = useState(0);

  const sendMessage = () => {
    if (!input.trim()) return;
    const nextColor = (colorIndex + 1) % botColors.length;
    const userMsg = { from: 'user', text: input, colorIndex: nextColor };
    const botMsg = { from: 'bot', text: getResponse(input), colorIndex: nextColor };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setColorIndex(nextColor);
    setInput('');
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
      {open && (
        <div style={{
          width: '330px', height: '440px',
          background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
          borderRadius: '22px',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
          display: 'flex', flexDirection: 'column',
          marginBottom: '12px', overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(90deg, #fd79a8, #e84393, #a29bfe)',
            padding: '14px 18px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.3)',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                fontSize: '16px'
              }}>💊</div>
              <div>
                <p style={{ fontWeight: 'bold', color: 'white', fontSize: '14px', margin: 0 }}>
                  NutriCheck Bot
                </p>
                <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                  🟢 Online
                </p>
              </div>
            </div>
            <span
              onClick={() => setOpen(false)}
              style={{ cursor: 'pointer', color: 'white', fontSize: '20px', fontWeight: 'bold' }}
            >✕</span>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: 'auto', padding: '15px',
            display: 'flex', flexDirection: 'column', gap: '10px'
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                background: msg.from === 'user'
                  ? botColors[msg.colorIndex]
                  : 'rgba(255,255,255,0.1)',
                color: 'white',
                padding: '10px 14px',
                borderRadius: msg.from === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                maxWidth: '82%', fontSize: '13px', lineHeight: '1.5',
                boxShadow: msg.from === 'user' ? '0 4px 12px rgba(0,0,0,0.2)' : 'none',
                border: msg.from === 'bot' ? '1px solid rgba(255,255,255,0.1)' : 'none'
              }}>
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{
            padding: '12px',
            display: 'flex', gap: '8px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.05)'
          }}>
            <input
              type="text"
              placeholder="Ask about medicine..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              style={{
                flex: 1, padding: '10px 14px',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: '13px', outline: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            />
            <button
              onClick={sendMessage}
              style={{
                padding: '10px 16px',
                background: botColors[colorIndex],
                border: 'none', borderRadius: '20px',
                cursor: 'pointer', fontWeight: 'bold',
                color: 'white', fontSize: '13px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
              }}
            >Send ➤</button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '62px', height: '62px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #fd79a8, #e84393, #a29bfe)',
          border: 'none', cursor: 'pointer', fontSize: '28px',
          boxShadow: '0 6px 20px rgba(253,121,168,0.5)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          transition: 'transform 0.2s'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  );
};

export default Chatbot;