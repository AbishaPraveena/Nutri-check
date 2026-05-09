import React, { useState, useEffect } from 'react';

const Notifications = ({ orders }) => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [prevCount, setPrevCount] = useState(0);

  useEffect(() => {
    if (orders.length > prevCount) {
      setNotifications((prev) => [
        {
          id: Date.now(),
          message: `✅ New order placed! Order ID: ${orders[orders.length - 1].id}`,
          time: new Date().toLocaleTimeString()
        },
        ...prev
      ]);
      setPrevCount(orders.length);
    }
  }, [orders, prevCount]);

  const unread = notifications.length;

  return (
    <div style={{ position: 'fixed', top: '70px', right: '20px', zIndex: 999 }}>
      {/* Bell Button */}
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button
          onClick={() => setOpen(!open)}
          style={{
            width: '45px', height: '45px', borderRadius: '50%',
            background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
            border: 'none', cursor: 'pointer', fontSize: '20px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
          }}
        >
          🔔
        </button>
        {unread > 0 && (
          <span style={{
            position: 'absolute', top: '-5px', right: '-5px',
            background: '#e17055', color: 'white',
            borderRadius: '50%', width: '20px', height: '20px',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            fontSize: '11px', fontWeight: 'bold'
          }}>
            {unread}
          </span>
        )}
      </div>

      {/* Notification Panel */}
      {open && (
        <div style={{
          position: 'absolute', right: 0, top: '55px',
          width: '300px',
          background: 'rgba(20,20,40,0.97)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          overflow: 'hidden'
        }}>
          <div style={{
            background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
            padding: '12px 15px',
            display: 'flex', justifyContent: 'space-between'
          }}>
            <span style={{ fontWeight: 'bold', color: '#2d3436' }}>🔔 Notifications</span>
            <span
              onClick={() => { setNotifications([]); setOpen(false); }}
              style={{ cursor: 'pointer', color: '#2d3436', fontSize: '12px', fontWeight: 'bold' }}
            >
              Clear All
            </span>
          </div>

          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <p style={{ color: '#dfe6e9', padding: '20px', textAlign: 'center' }}>
                No notifications yet 😊
              </p>
            ) : (
              notifications.map((n) => (
                <div key={n.id} style={{
                  padding: '12px 15px',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  color: 'white'
                }}>
                  <p style={{ fontSize: '13px', marginBottom: '4px' }}>{n.message}</p>
                  <p style={{ fontSize: '11px', color: '#feca57' }}>{n.time}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;