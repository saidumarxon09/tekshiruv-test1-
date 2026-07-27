import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ClientHome from './components/ClientHome';
import Auth from './components/Auth';
import Cart from './components/Cart';
import AdminPanel from './components/AdminPanel';
import { getItems, getLoggedInUser, logoutUser } from './db';

function App() {
  const [activeTab, setActiveTab] = useState('menu'); // menu, admin
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  const [items, setItems] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Load initial data
  useEffect(() => {
    setItems(getItems());
    setUser(getLoggedInUser());
  }, []);

  // Toast notification helper
  const addToast = (text, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const handleAddToCart = (item, qty) => {
    setCartItems((prev) => {
      const existing = prev.find((it) => it.id === item.id);
      if (existing) {
        addToast(`"${item.name}" miqdori oshirildi!`, 'success');
        return prev.map((it) => 
          it.id === item.id ? { ...it, quantity: it.quantity + qty } : it
        );
      }
      addToast(`"${item.name}" savatga qo'shildi!`, 'success');
      return [...prev, { ...item, quantity: qty }];
    });
  };

  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) => 
      prev.map((it) => it.id === itemId ? { ...it, quantity: newQty } : it)
    );
  };

  const handleRemoveItem = (itemId) => {
    const item = cartItems.find((it) => it.id === itemId);
    setCartItems((prev) => prev.filter((it) => it.id !== itemId));
    if (item) {
      addToast(`"${item.name}" savatdan olib tashlandi.`, 'info');
    }
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setCartItems([]);
    addToast("Tizimdan chiqdingiz.", "info");
  };

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleItemsChange = (newItems) => {
    setItems(newItems);
  };

  const handleOrderSuccess = () => {
    setCartItems([]); // Clear cart items after successful checkout
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onAuthClick={() => setIsAuthOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container */}
      <main className="main-content">
        {activeTab === 'menu' ? (
          <ClientHome 
            items={items} 
            onAddToCart={handleAddToCart}
          />
        ) : (
          <AdminPanel 
            items={items} 
            onItemsChange={handleItemsChange}
            addToast={addToast}
          />
        )}
      </main>

      {/* Footer Design */}
      <footer style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '30px 24px',
        textAlign: 'center',
        marginTop: '60px'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <p style={{ fontWeight: 600, color: '#ffffff', marginBottom: 8, fontSize: '1.1rem' }}>Gusto Premium Fast Food & Delivery</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            &copy; {new Date().getFullYear()} Gusto. Barcha huquqlar himoyalangan. Dastur Senior darajasida yaratilgan.
          </p>
        </div>
      </footer>

      {/* Modals & Overlays */}
      {isCartOpen && (
        <Cart 
          cartItems={cartItems} 
          onUpdateQuantity={handleUpdateQuantity} 
          onRemoveItem={handleRemoveItem}
          onClose={() => setIsCartOpen(false)}
          user={user}
          onAuthClick={() => {
            setIsCartOpen(false);
            setIsAuthOpen(true);
          }}
          onOrderSuccess={handleOrderSuccess}
          addToast={addToast}
        />
      )}

      {isAuthOpen && (
        <Auth 
          onClose={() => setIsAuthOpen(false)}
          onAuthSuccess={handleAuthSuccess}
          addToast={addToast}
        />
      )}

      {/* Global Toast Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span>{toast.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
