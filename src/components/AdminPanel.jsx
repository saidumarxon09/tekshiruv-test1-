import React, { useState } from 'react';
import { 
  TrendingUp, ShoppingBag, Trash2, Edit3, 
  X, Eye, EyeOff, PlusCircle, LayoutDashboard, 
  UtensilsCrossed, Calendar, MapPin, Phone, User
} from 'lucide-react';
import { 
  getOrders, updateOrderStatus, 
  deleteItem, addItem, editItem 
} from '../db';

export default function AdminPanel({ items, onItemsChange, addToast }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [activeSubTab, setActiveSubTab] = useState('dashboard'); // dashboard, orders, products
  const [orders, setOrders] = useState(() => getOrders());
  
  // Products Management State
  const [isEditingItem, setIsEditingItem] = useState(false);
  const [itemForm, setItemForm] = useState({ id: '', name: '', price: '', category: 'Burgers', description: '', image: '' });
  
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'Admin123') {
      setIsAuthenticated(true);
      setOrders(getOrders());
      addToast("Admin panelga muvaffaqiyatli kirdingiz!", "success");
    } else {
      addToast("Noto'g'ri parol! Qayta urinib ko'ring.", "error");
    }
  };

  const refreshOrders = () => {
    setOrders(getOrders());
  };

  const handleStatusChange = (orderId, newStatus) => {
    const updated = updateOrderStatus(orderId, newStatus);
    setOrders(updated);
    addToast(`Buyurtma holati "${newStatus}" ga o'zgartirildi`, "success");
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Haqiqatan ham ushbu mahsulotni o'chirmoqchimisiz?")) {
      const updated = deleteItem(id);
      onItemsChange(updated);
      addToast("Mahsulot o'chirildi", "success");
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!itemForm.name || !itemForm.price || !itemForm.image || !itemForm.description) {
      addToast("Iltimos, barcha maydonlarni to'ldiring!", "error");
      return;
    }

    const priceNum = parseFloat(itemForm.price);
    if (isNaN(priceNum) || priceNum <= 0) {
      addToast("Narx noto'g'ri kiritilgan!", "error");
      return;
    }

    const itemData = {
      ...itemForm,
      price: priceNum
    };

    let updated;
    if (itemForm.id) {
      // Edit
      updated = editItem(itemData);
      addToast("Mahsulot muvaffaqiyatli tahrirlandi", "success");
    } else {
      // Add
      updated = addItem(itemData);
      addToast("Yangi mahsulot qo'shildi", "success");
    }

    onItemsChange(updated);
    setIsEditingItem(false);
    setItemForm({ id: '', name: '', price: '', category: 'Burgers', description: '', image: '' });
  };

  const handleEditClick = (item) => {
    setItemForm({
      id: item.id,
      name: item.name,
      price: item.price.toString(),
      category: item.category,
      description: item.description,
      image: item.image
    });
    setIsEditingItem(true);
  };

  // Calculations for Dashboard
  const completedOrders = orders.filter(o => o.status === "Yetkazildi");
  const activeOrders = orders.filter(o => o.status === "Tayyorlanmoqda" || o.status === "Yo'lda");
  const totalSalesVal = completedOrders.reduce((sum, o) => sum + o.total, 0);

  if (!isAuthenticated) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '70vh'
      }}>
        <div className="card glass" style={{
          width: '100%',
          maxWidth: '400px',
          padding: '32px',
          boxShadow: 'var(--card-shadow)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: 8 }}>Admin Kirish</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Tizimni boshqarish uchun parolni kiriting
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="admin-pass">Parol</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="admin-pass"
                  placeholder="Parolni kiriting" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', paddingRight: '44px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Tizimga kirish
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Admin Header with stats & sub tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 20,
        marginBottom: 32
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#ffffff' }}>Boshqaruv Paneli</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Fast Food faoliyati va mahsulotlar boshqaruvi</p>
        </div>

        {/* Action button: add product */}
        {activeSubTab === 'products' && (
          <button 
            className="btn btn-primary"
            onClick={() => {
              setItemForm({ id: '', name: '', price: '', category: 'Burgers', description: '', image: '' });
              setIsEditingItem(true);
            }}
          >
            <PlusCircle size={18} />
            Yangi Mahsulot
          </button>
        )}
      </div>

      {/* Sub Tabs Selection */}
      <div style={{
        display: 'flex',
        gap: 12,
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '16px',
        marginBottom: '32px'
      }}>
        <button
          className={`btn ${activeSubTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => { setActiveSubTab('dashboard'); refreshOrders(); }}
          style={{ padding: '8px 16px', borderRadius: '10px' }}
        >
          <LayoutDashboard size={16} />
          Dashboard
        </button>

        <button
          className={`btn ${activeSubTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => { setActiveSubTab('orders'); refreshOrders(); }}
          style={{ padding: '8px 16px', borderRadius: '10px' }}
        >
          <ShoppingBag size={16} />
          Buyurtmalar ({orders.length})
        </button>

        <button
          className={`btn ${activeSubTab === 'products' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveSubTab('products')}
          style={{ padding: '8px 16px', borderRadius: '10px' }}
        >
          <UtensilsCrossed size={16} />
          Mahsulotlar ({items.length})
        </button>
      </div>

      {/* Dashboard SubTab */}
      {activeSubTab === 'dashboard' && (
        <div>
          {/* Metrics grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
            marginBottom: 32
          }}>
            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: 'rgba(255, 122, 0, 0.1)', color: 'var(--accent)' }}>
                <TrendingUp size={28} />
              </div>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Jami Savdo (Yetkazilganlar)</span>
                <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginTop: 4 }}>
                  {totalSalesVal.toLocaleString('uz-UZ')} UZS
                </h3>
              </div>
            </div>

            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                <ShoppingBag size={28} />
              </div>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Jami Buyurtmalar</span>
                <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginTop: 4 }}>
                  {orders.length} ta
                </h3>
              </div>
            </div>

            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
                <Calendar size={28} />
              </div>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Faol Buyurtmalar</span>
                <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginTop: 4 }}>
                  {activeOrders.length} ta
                </h3>
              </div>
            </div>
          </div>

          {/* Active Orders Quick List */}
          <div className="card" style={{ padding: 24, backgroundColor: 'var(--bg-secondary)' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: 20 }}>Faol Buyurtmalar Ro'yxati</h3>
            
            {activeOrders.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Hozirda faol buyurtmalar yo'q.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {activeOrders.map(order => (
                  <div 
                    key={order.id}
                    style={{
                      padding: 18,
                      border: '1px solid var(--border-color)',
                      borderRadius: '16px',
                      backgroundColor: 'var(--bg-tertiary)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 16
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>#{order.id}</span>
                        <span className={`badge badge-${order.status === 'Tayyorlanmoqda' ? 'preparing' : 'delivering'}`}>
                          {order.status}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <User size={14} />
                          <span style={{ color: '#ffffff', fontWeight: 500 }}>{order.user.name}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <Phone size={14} />
                          <span>{order.user.phone}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <MapPin size={14} />
                          <span>{order.user.location}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 800, color: '#ffffff' }}>
                        {order.total.toLocaleString('uz-UZ')} UZS
                      </span>

                      {/* Transition controls */}
                      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                        {order.status === 'Tayyorlanmoqda' && (
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            onClick={() => handleStatusChange(order.id, 'Yo\'lda')}
                          >
                            Yo'lga chiqarish
                          </button>
                        )}
                        {order.status === 'Yo\'lda' && (
                          <button 
                            className="btn" 
                            style={{ padding: '6px 12px', fontSize: '0.8rem', backgroundColor: 'var(--success)', border: 'none', color: '#ffffff' }}
                            onClick={() => handleStatusChange(order.id, 'Yetkazildi')}
                          >
                            Yetkazib berildi
                          </button>
                        )}
                        <button 
                          className="btn btn-danger" 
                          style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                          onClick={() => handleStatusChange(order.id, 'Bekor qilindi')}
                        >
                          Bekor qilish
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Orders SubTab (Historical and active list) */}
      {activeSubTab === 'orders' && (
        <div className="card" style={{ padding: 24, backgroundColor: 'var(--bg-secondary)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 20 }}>Barcha Buyurtmalar</h3>

          {orders.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Sotuvlar tarixi bo'sh.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {orders.map(order => (
                <div 
                  key={order.id}
                  style={{
                    padding: 20,
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    backgroundColor: 'var(--bg-tertiary)'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--border-color)',
                    paddingBottom: 12,
                    marginBottom: 12
                  }}>
                    <div>
                      <span style={{ fontWeight: 'bold', color: 'var(--accent)', marginRight: 10 }}>#{order.id}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(order.createdAt).toLocaleString('uz-UZ')}
                      </span>
                    </div>

                    <span className={`badge badge-${
                      order.status === 'Tayyorlanmoqda' ? 'preparing' : 
                      order.status === 'Yo\'lda' ? 'delivering' : 
                      order.status === 'Yetkazildi' ? 'delivered' : 'cancelled'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                    {/* User profile */}
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <h4 style={{ fontSize: '0.9rem', marginBottom: 6, color: '#ffffff' }}>Mijoz Ma'lumotlari:</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ism: <strong style={{ color: '#fff' }}>{order.user.name}</strong></p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Tel: {order.user.phone}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manzil: {order.user.location}</p>
                    </div>

                    {/* Ordered items list */}
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <h4 style={{ fontSize: '0.9rem', marginBottom: 6, color: '#ffffff' }}>Taomlar:</h4>
                      <ul style={{ listStyle: 'none', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {order.items.map((it, idx) => (
                          <li key={idx} style={{ marginBottom: 4 }}>
                            {it.name} - <strong style={{ color: '#fff' }}>{it.quantity} ta</strong> x {it.price.toLocaleString('uz-UZ')} UZS
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price and actions */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between', minWidth: '150px' }}>
                      <div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Jami summa:</span>
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent)' }}>
                          {order.total.toLocaleString('uz-UZ')} UZS
                        </h4>
                      </div>

                      {/* State transitions */}
                      <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                        {order.status === 'Tayyorlanmoqda' && (
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                            onClick={() => handleStatusChange(order.id, 'Yo\'lda')}
                          >
                            Yo'lda
                          </button>
                        )}
                        {order.status === 'Yo\'lda' && (
                          <button 
                            className="btn" 
                            style={{ padding: '6px 10px', fontSize: '0.75rem', backgroundColor: 'var(--success)', border: 'none', color: '#ffffff' }}
                            onClick={() => handleStatusChange(order.id, 'Yetkazildi')}
                          >
                            Muvaffaqiyatli
                          </button>
                        )}
                        {order.status !== 'Yetkazildi' && order.status !== 'Bekor qilindi' && (
                          <button 
                            className="btn btn-danger" 
                            style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                            onClick={() => handleStatusChange(order.id, 'Bekor qilindi')}
                          >
                            Bekor qilish
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Menu / Products SubTab */}
      {activeSubTab === 'products' && (
        <div className="card" style={{ padding: 24, backgroundColor: 'var(--bg-secondary)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 20 }}>Barcha Mahsulotlar ({items.length})</h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '12px 8px' }}>Rasm</th>
                  <th style={{ padding: '12px 8px' }}>Nomi</th>
                  <th style={{ padding: '12px 8px' }}>Kategoriya</th>
                  <th style={{ padding: '12px 8px' }}>Narxi</th>
                  <th style={{ padding: '12px 8px' }}>Tavsif</th>
                  <th style={{ padding: '12px 8px', textAlign: 'right' }}>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '12px 8px' }}>
                      <img src={item.image} alt={item.name} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} />
                    </td>
                    <td style={{ padding: '12px 8px', fontWeight: 600 }}>{item.name}</td>
                    <td style={{ padding: '12px 8px' }}>
                      <span className="badge badge-preparing">{item.category}</span>
                    </td>
                    <td style={{ padding: '12px 8px', color: 'var(--accent)', fontWeight: 'bold' }}>
                      {item.price.toLocaleString('uz-UZ')} UZS
                    </td>
                    <td style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '0.8rem', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.description}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button 
                          className="btn-icon" 
                          style={{ width: '32px', height: '32px' }}
                          onClick={() => handleEditClick(item)}
                          title="Tahrirlash"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button 
                          className="btn-icon" 
                          style={{ width: '32px', height: '32px', color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.2)' }}
                          onClick={() => handleDeleteProduct(item.id)}
                          title="O'chirish"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit / Add Modal Form */}
      {isEditingItem && (
        <div className="modal-overlay" onClick={() => setIsEditingItem(false)}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '500px', padding: '28px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: '1.4rem' }}>{itemForm.id ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}</h2>
              <button 
                onClick={() => setIsEditingItem(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="input-group">
                <label htmlFor="prod-name">Mahsulot nomi</label>
                <input 
                  type="text" 
                  id="prod-name"
                  value={itemForm.name} 
                  onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                  placeholder="Masalan: Classic Cheeseburger"
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <div className="input-group" style={{ flex: 1 }}>
                  <label htmlFor="prod-price">Narxi (UZS)</label>
                  <input 
                    type="number" 
                    id="prod-price"
                    value={itemForm.price} 
                    onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
                    placeholder="35000"
                    required
                  />
                </div>

                <div className="input-group" style={{ flex: 1 }}>
                  <label htmlFor="prod-cat">Kategoriya</label>
                  <select 
                    id="prod-cat"
                    value={itemForm.category}
                    onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                  >
                    <option value="Burgers">Burgers</option>
                    <option value="Pizzas">Pizzas</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Desserts">Desserts</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="prod-img">Rasm havolasi (URL)</label>
                <input 
                  type="url" 
                  id="prod-img"
                  value={itemForm.image} 
                  onChange={(e) => setItemForm({ ...itemForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="prod-desc">Mahsulot tavsifi</label>
                <textarea 
                  id="prod-desc"
                  value={itemForm.description} 
                  onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                  placeholder="Mahsulot tarkibi va souslari haqida batafsil..."
                  rows="3"
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  style={{ flex: 1 }}
                  onClick={() => setIsEditingItem(false)}
                >
                  Bekor qilish
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ flex: 1 }}
                >
                  {itemForm.id ? "Saqlash" : "Qo'shish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
