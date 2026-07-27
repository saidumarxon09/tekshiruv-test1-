import React, { useState } from 'react';
import { Search, ShoppingCart, Plus, Minus, X } from 'lucide-react';

export default function ClientHome({ items, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemQuantity, setItemQuantity] = useState(1);

  const categories = ['All', 'Burgers', 'Pizzas', 'Drinks', 'Desserts'];

  // Filter items
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenDetail = (item) => {
    setSelectedItem(item);
    setItemQuantity(1);
  };

  const handleAddToCartFromModal = () => {
    if (selectedItem) {
      onAddToCart(selectedItem, itemQuantity);
      setSelectedItem(null);
    }
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-text">
          <span style={{
            textTransform: 'uppercase',
            fontSize: '0.8rem',
            fontWeight: 800,
            color: 'var(--accent)',
            letterSpacing: '0.15em',
            display: 'inline-block',
            marginBottom: '8px'
          }}>
            Tezkor & Premium Yetkazib Berish
          </span>
          <h1>Issiq va Mazali Fast Food Buyurtma Bering!</h1>
          <p>
            Bizning master oshpazlarimiz tomonidan tayyorlangan eng lazzatli burgerlar, pitsalar va shirinliklar. Gusto bilan buyurtmangiz juda tez yetkaziladi.
          </p>
          
          {/* Search bar inside banner */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--bg-tertiary)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '4px 8px 4px 16px',
            maxWidth: '480px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            gap: 12
          }}>
            <Search size={20} style={{ color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Qanday taom qidiryapsiz?" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                outline: 'none',
                width: '100%',
                padding: '12px 0',
                fontSize: '0.95rem'
              }}
            />
          </div>
        </div>
        
        {/* Banner decorative image (Fast food illustration/image) */}
        <div style={{ 
          maxWidth: '350px',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1
        }} className="hidden-mobile">
          <img 
            src="https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=400&q=80" 
            alt="Gusto Food" 
            style={{ 
              width: '100%', 
              borderRadius: '24px', 
              boxShadow: '0 10px 40px rgba(255, 122, 0, 0.25)',
              border: '2px solid rgba(255, 122, 0, 0.3)',
              transform: 'rotate(2deg)'
            }} 
          />
        </div>
      </section>

      {/* Category Pills & Section Title */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        marginBottom: 32
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16
        }}>
          <h2>Bizning Menyu</h2>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {filteredItems.length} ta mahsulot topildi
          </span>
        </div>

        {/* Categories list */}
        <div style={{ 
          display: 'flex', 
          gap: 10, 
          overflowX: 'auto', 
          paddingBottom: 8,
          scrollbarWidth: 'none' // For Firefox
        }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className="btn"
              style={{
                backgroundColor: activeCategory === category ? 'var(--accent)' : 'var(--bg-secondary)',
                color: '#ffffff',
                border: activeCategory === category ? 'none' : '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '8px 18px',
                whiteSpace: 'nowrap'
              }}
            >
              {category === 'All' ? 'Barchasi' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Food Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid-menu">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
            >
              {/* Card Image */}
              <div 
                style={{ 
                  height: '180px', 
                  position: 'relative', 
                  overflow: 'hidden',
                  cursor: 'pointer' 
                }}
                onClick={() => handleOpenDetail(item)}
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                />
                <span style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  color: '#ffffff',
                  padding: '4px 8px',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backdropFilter: 'blur(4px)'
                }}>
                  {item.category}
                </span>
              </div>

              {/* Card Body */}
              <div style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                flex: 1
              }}>
                <h3 
                  style={{ fontSize: '1.2rem', marginBottom: 8, cursor: 'pointer' }}
                  onClick={() => handleOpenDetail(item)}
                >
                  {item.name}
                </h3>
                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem',
                  marginBottom: 16,
                  flex: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {item.description}
                </p>

                {/* Card Action / Price */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 'auto'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Narxi</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent)' }}>
                      {item.price.toLocaleString('uz-UZ')} UZS
                    </span>
                  </div>

                  <button
                    className="btn btn-primary"
                    style={{ padding: '8px 12px', borderRadius: '10px' }}
                    onClick={() => onAddToCart(item, 1)}
                  >
                    <Plus size={16} />
                    Qo'shish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          border: '1px dashed var(--border-color)',
          borderRadius: '20px'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Hech qanday taom topilmadi. Qidiruv so'zini o'zgartirib ko'ring!
          </p>
        </div>
      )}

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '500px' }}
          >
            {/* Modal Header Image */}
            <div style={{ height: '240px', position: 'relative' }}>
              <img 
                src={selectedItem.image} 
                alt={selectedItem.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button 
                onClick={() => setSelectedItem(null)}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  border: 'none',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(4px)'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px' }}>
              <span className="badge badge-preparing" style={{ display: 'inline-block', marginBottom: 12 }}>
                {selectedItem.category}
              </span>
              
              <h2 style={{ fontSize: '1.5rem', marginBottom: 12 }}>{selectedItem.name}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: 24, lineHeight: 1.6 }}>
                {selectedItem.description}
              </p>

              {/* Quantity selector & Add to cart */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <button 
                    className="btn-icon"
                    onClick={() => setItemQuantity(prev => Math.max(1, prev - 1))}
                    style={{ borderRadius: '50%', width: '32px', height: '32px' }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold', width: '20px', textAlign: 'center' }}>
                    {itemQuantity}
                  </span>
                  <button 
                    className="btn-icon"
                    onClick={() => setItemQuantity(prev => prev + 1)}
                    style={{ borderRadius: '50%', width: '32px', height: '32px' }}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Jami narx</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent)', marginBottom: 8 }}>
                    {(selectedItem.price * itemQuantity).toLocaleString('uz-UZ')} UZS
                  </span>
                  <button 
                    className="btn btn-primary"
                    onClick={handleAddToCartFromModal}
                    style={{ padding: '10px 18px', borderRadius: '10px' }}
                  >
                    <ShoppingCart size={16} />
                    Savatga qo'shish
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
