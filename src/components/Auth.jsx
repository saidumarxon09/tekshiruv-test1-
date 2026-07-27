import React, { useState } from 'react';
import { X, User, Phone, MapPin, LogIn, UserPlus } from 'lucide-react';
import { registerUser, loginUser } from '../db';

export default function Auth({ onClose, onAuthSuccess, addToast }) {
  const [isRegister, setIsRegister] = useState(false);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone) {
      addToast("Telefon raqamingizni kiriting!", "error");
      return;
    }

    if (isRegister) {
      if (!name || !location) {
        addToast("Barcha maydonlarni to'ldiring!", "error");
        return;
      }
      const res = registerUser(name, phone, location);
      if (res.success) {
        addToast(`Xush kelibsiz, ${res.user.name}!`, "success");
        onAuthSuccess(res.user);
        onClose();
      } else {
        addToast(res.message, "error");
      }
    } else {
      const res = loginUser(phone);
      if (res.success) {
        addToast(`Xush kelibsiz, ${res.user.name}!`, "success");
        onAuthSuccess(res.user);
        onClose();
      } else {
        addToast(res.message, "error");
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '440px', padding: '32px' }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {/* Form Title */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff', marginBottom: 8 }}>
            {isRegister ? "Ro'yxatdan o'tish" : "Tizimga kirish"}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {isRegister 
              ? "Gusto orqali mazali taomlarga buyurtma bering!" 
              : "Buyurtma berish uchun telefon raqamingizni kiriting"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="input-group">
              <label htmlFor="name">Ismingiz</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  id="name"
                  placeholder="Ismingizni kiriting" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', paddingLeft: '44px' }}
                  required
                />
                <User size={18} style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }} />
              </div>
            </div>
          )}

          <div className="input-group">
            <label htmlFor="phone">Telefon raqam</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="tel" 
                id="phone"
                placeholder="+998 (90) 123-45-67" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', paddingLeft: '44px' }}
                required
              />
              <Phone size={18} style={{
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }} />
            </div>
          </div>

          {isRegister && (
            <div className="input-group">
              <label htmlFor="location">Manzilingiz (Lokatsiya)</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  id="location"
                  placeholder="Shahar, tuman, ko'cha, uy raqami" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                  style={{ width: '100%', paddingLeft: '44px' }}
                  required
                />
                <MapPin size={18} style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }} />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '12px', marginTop: '10px' }}
          >
            {isRegister ? (
              <>
                <UserPlus size={18} />
                Ro'yxatdan o'tish
              </>
            ) : (
              <>
                <LogIn size={18} />
                Tizimga kirish
              </>
            )}
          </button>
        </form>

        {/* Toggle between Register/Login */}
        <div style={{ 
          marginTop: 24, 
          textAlign: 'center', 
          fontSize: '0.9rem',
          color: 'var(--text-muted)'
        }}>
          {isRegister ? (
            <>
              Profilingiz bormi?{" "}
              <span 
                onClick={() => setIsRegister(false)}
                style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }}
              >
                Kirish
              </span>
            </>
          ) : (
            <>
              Yangi foydalanuvchimisiz?{" "}
              <span 
                onClick={() => setIsRegister(true)}
                style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }}
              >
                Ro'yxatdan o'tish
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
