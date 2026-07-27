import React from 'react';
import { ShoppingBag, User, LogOut, Lock, Utensils } from 'lucide-react';

export default function Navbar({ 
  user, 
  onLogout, 
  cartCount, 
  onCartClick, 
  onAuthClick, 
  activeTab, 
  setActiveTab 
}) {
  return (
    <header className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 24px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('menu')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
            fontWeight: 800,
            fontSize: '1.6rem',
            color: '#ffffff',
            background: 'linear-gradient(to right, #ffffff, var(--accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.03em'
          }}
        >
          <Utensils size={28} style={{ color: 'var(--accent)' }} />
          <span>Gusto</span>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', gap: 8 }}>
          <button 
            className={`btn ${activeTab === 'menu' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('menu')}
            style={{ padding: '8px 16px', borderRadius: '10px' }}
          >
            Menyu
          </button>
          
          <button 
            className={`btn ${activeTab === 'admin' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('admin')}
            style={{ 
              padding: '8px 16px', 
              borderRadius: '10px',
              borderColor: activeTab === 'admin' ? 'transparent' : 'rgba(255,122,0,0.2)'
            }}
          >
            <Lock size={16} />
            Admin Panel
          </button>
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Cart Icon */}
          <button 
            className="btn-icon" 
            onClick={onCartClick}
            style={{ position: 'relative' }}
            title="Savat"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -6,
                right: -6,
                backgroundColor: 'var(--accent)',
                color: '#ffffff',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--bg-secondary)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {/* User profile / Login */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                lineHeight: 1.2
              }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mijoz</span>
              </div>
              <button 
                className="btn-icon" 
                onClick={onLogout}
                title="Chiqish"
                style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={onAuthClick}
              style={{ padding: '8px 16px', borderRadius: '10px' }}
            >
              <User size={16} />
              Kirish
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
