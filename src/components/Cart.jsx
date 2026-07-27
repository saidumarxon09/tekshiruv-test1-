import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MapPin, Phone, CheckCircle, Clock, Truck } from 'lucide-react';
import { placeOrder, getOrders } from '../db';

export default function Cart({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClose, 
  user, 
  onAuthClick, 
  onOrderSuccess,
  addToast
}) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState(user ? user.location : '');
  const [deliveryPhone, setDeliveryPhone] = useState(user ? user.phone : '');
  const [placedOrder, setPlacedOrder] = useState(null);

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      addToast("Buyurtma berish uchun tizimga kiring!", "error");
      onAuthClick();
      return;
    }
    if (!deliveryLocation || !deliveryPhone) {
      addToast("Iltimos, manzil va telefon raqamingizni tasdiqlang!", "error");
      return;
    }

    // Place the order in the simulated database
    const orderUser = { ...user, location: deliveryLocation, phone: deliveryPhone };
    const order = placeOrder(orderUser, cartItems, totalAmount);
    
    setPlacedOrder(order);
    onOrderSuccess(); // clear cart callback
    addToast("Buyurtmangiz muvaffaqiyatli qabul qilindi!", "success");
  };

  const getStatusStepClass = (currentStatus, targetStatus) => {
    const orderFlow = ["Tayyorlanmoqda", "Yo'lda", "Yetkazildi"];
    const currentIndex = orderFlow.indexOf(currentStatus);
    const targetIndex = orderFlow.indexOf(targetStatus);

    if (currentIndex >= targetIndex) {
      return {
        bg: 'var(--accent)',
        text: '#ffffff',
        border: 'var(--accent)'
      };
    }
    return {
      bg: 'var(--bg-tertiary)',
      text: 'var(--text-muted)',
      border: 'var(--border-color)'
    };
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxWidth: '520px', 
          height: '90vh', 
          display: 'flex', 
          flexDirection: 'column' 
        }}
      >
        {/* Header */}
        <div style={{ 
          padding: '24px', 
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={22} style={{ color: 'var(--accent)' }} />
            {placedOrder ? "Buyurtma holati" : "Sizning savatingiz"}
          </h2>
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {placedOrder ? (
            /* Order success & Tracking view */
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                color: 'var(--success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto'
              }}>
                <CheckCircle size={40} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Rahmat! Buyurtma qabul qilindi</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 24 }}>
                Buyurtma raqami: <strong style={{ color: 'var(--accent)' }}>#{placedOrder.id}</strong>
              </p>

              {/* Status Stepper */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                position: 'relative',
                margin: '40px 0',
                padding: '0 20px'
              }}>
                {/* Connector line */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  left: '40px',
                  right: '40px',
                  height: '2px',
                  backgroundColor: 'var(--border-color)',
                  zIndex: 0
                }} />

                {/* Step 1 */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, gap: 8, flex: 1 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: getStatusStepClass(placedOrder.status, 'Tayyorlanmoqda').bg,
                    color: getStatusStepClass(placedOrder.status, 'Tayyorlanmoqda').text,
                    border: `2px solid ${getStatusStepClass(placedOrder.status, 'Tayyorlanmoqda').border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition)'
                  }}>
                    <Clock size={18} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Tayyorlanmoqda</span>
                </div>

                {/* Step 2 */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, gap: 8, flex: 1 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: getStatusStepClass(placedOrder.status, "Yo'lda").bg,
                    color: getStatusStepClass(placedOrder.status, "Yo'lda").text,
                    border: `2px solid ${getStatusStepClass(placedOrder.status, "Yo'lda").border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition)'
                  }}>
                    <Truck size={18} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Yo'lda</span>
                </div>

                {/* Step 3 */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, gap: 8, flex: 1 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: getStatusStepClass(placedOrder.status, 'Yetkazildi').bg,
                    color: getStatusStepClass(placedOrder.status, 'Yetkazildi').text,
                    border: `2px solid ${getStatusStepClass(placedOrder.status, 'Yetkazildi').border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition)'
                  }}>
                    <CheckCircle size={18} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Yetkazildi</span>
                </div>
              </div>

              {/* Delivery info summary */}
              <div className="card" style={{ padding: 20, textAlign: 'left', backgroundColor: 'var(--bg-tertiary)' }}>
                <h4 style={{ marginBottom: 12, fontSize: '1rem' }}>Etkazib berish ma'lumotlari:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <MapPin size={16} style={{ color: 'var(--accent)' }} />
                    <span>{placedOrder.user.location}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Phone size={16} style={{ color: 'var(--accent)' }} />
                    <span>{placedOrder.user.phone}</span>
                  </div>
                </div>
              </div>

              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '12px', marginTop: 24 }}
                onClick={onClose}
              >
                Tushunarli
              </button>
            </div>
          ) : (
            /* Standard Cart Items List */
            <>
              {cartItems.length === 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <div style={{
                    textAlign: 'center',
                    padding: '24px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16
                  }}>
                    <ShoppingBag size={48} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />
                    <p style={{ color: 'var(--text-muted)' }}>Savatingiz hozircha bo'sh.</p>
                    <button className="btn btn-primary" onClick={onClose}>Taom tanlash</button>
                  </div>
                  
                  {/* User's active/past orders list */}
                  {user && getOrders().filter(o => o.user.id === user.id).length > 0 && (
                    <div style={{
                      borderTop: '1px solid var(--border-color)',
                      paddingTop: '20px'
                    }}>
                      <h4 style={{ fontSize: '1rem', marginBottom: 14, color: '#ffffff' }}>Buyurtmalaringiz holati:</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {getOrders().filter(o => o.user.id === user.id).map(order => (
                          <div 
                            key={order.id}
                            style={{
                              padding: '14px',
                              borderRadius: '12px',
                              border: '1px solid var(--border-color)',
                              backgroundColor: 'var(--bg-secondary)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center'
                            }}
                          >
                            <div>
                              <div style={{ fontWeight: 'bold', color: 'var(--accent)', fontSize: '0.9rem', marginBottom: 4 }}>
                                #{order.id}
                              </div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                {new Date(order.createdAt).toLocaleTimeString('uz-UZ', {hour: '2-digit', minute:'2-digit'})} | {order.total.toLocaleString('uz-UZ')} UZS
                              </div>
                            </div>
                            <span className={`badge badge-${
                              order.status === 'Tayyorlanmoqda' ? 'preparing' : 
                              order.status === 'Yo\'lda' ? 'delivering' : 
                              order.status === 'Yetkazildi' ? 'delivered' : 'cancelled'
                            }`} style={{ fontSize: '0.75rem' }}>
                              {order.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {cartItems.map(item => (
                    <div 
                      key={item.id} 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: '12px',
                        borderRadius: '16px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-secondary)'
                      }}
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }}
                      />
                      
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '0.95rem', marginBottom: 4 }}>{item.name}</h4>
                        <span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '0.9rem' }}>
                          {item.price.toLocaleString('uz-UZ')} UZS
                        </span>
                      </div>

                      {/* Quantity Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <button 
                          className="btn-icon"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          style={{ width: '28px', height: '28px', borderRadius: '50%' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.9rem', fontWeight: 'bold', width: '16px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button 
                          className="btn-icon"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          style={{ width: '28px', height: '28px', borderRadius: '50%' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Delete */}
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--danger)',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                        title="O'chirish"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}

                  {/* Checkout Confirm Form (shows when user clicks 'Buyurtma berish') */}
                  {isCheckingOut && (
                    <form 
                      onSubmit={handleCheckoutSubmit}
                      style={{
                        marginTop: 20,
                        padding: 20,
                        border: '1px solid var(--border-color)',
                        borderRadius: '16px',
                        backgroundColor: 'var(--bg-tertiary)'
                      }}
                    >
                      <h4 style={{ marginBottom: 16, fontSize: '1.05rem', color: '#ffffff' }}>
                        Etkazib berish ma'lumotlarini tasdiqlang
                      </h4>
                      
                      <div className="input-group">
                        <label htmlFor="checkout-phone">Telefon raqamingiz</label>
                        <input 
                          type="tel" 
                          id="checkout-phone"
                          value={deliveryPhone} 
                          onChange={(e) => setDeliveryPhone(e.target.value)}
                          required 
                        />
                      </div>

                      <div className="input-group">
                        <label htmlFor="checkout-location">Yetkazib berish manzili</label>
                        <input 
                          type="text" 
                          id="checkout-location"
                          value={deliveryLocation} 
                          onChange={(e) => setDeliveryLocation(e.target.value)}
                          required 
                        />
                      </div>

                      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                        <button 
                          type="button" 
                          className="btn btn-secondary" 
                          style={{ flex: 1, padding: '10px' }}
                          onClick={() => setIsCheckingOut(false)}
                        >
                          Orqaga
                        </button>
                        <button 
                          type="submit" 
                          className="btn btn-primary" 
                          style={{ flex: 1, padding: '10px' }}
                        >
                          Buyurtmani tasdiqlash
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer (Total and Place Order Trigger) */}
        {!placedOrder && cartItems.length > 0 && !isCheckingOut && (
          <div style={{ 
            padding: '24px', 
            borderTop: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20
            }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Jami to'lov:</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent)' }}>
                {totalAmount.toLocaleString('uz-UZ')} UZS
              </span>
            </div>

            {user ? (
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '14px' }}
                onClick={() => {
                  setDeliveryLocation(user.location);
                  setDeliveryPhone(user.phone);
                  setIsCheckingOut(true);
                }}
              >
                Buyurtma berish
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--warning)', textAlign: 'center' }}>
                  Buyurtma berish uchun avval tizimga kiring!
                </span>
                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '14px' }}
                  onClick={onAuthClick}
                >
                  Tizimga kirish
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
