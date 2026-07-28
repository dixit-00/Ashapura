import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Crown, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      {/* Top Notification Bar */}
      <div style={{ background: 'linear-gradient(90deg, #78350f, #d97706, #78350f)', color: '#fff', fontSize: '0.8rem', padding: '6px 16px', textAlign: 'center', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
        <Sparkles size={14} />
        <span>Festive Collection 2026: Enjoy Free Express Shipping across India on orders over ₹1,999!</span>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--gradient-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: 'var(--shadow-glow)' }}>
            <Crown size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 700, color: '#f8fafc', lineHeight: 1 }}>
              ASHAPURA
            </h1>
            <span style={{ fontSize: '0.65rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-accent)', fontWeight: 600 }}>
              Luxury E-Commerce
            </span>
          </div>
        </Link>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearchSubmit} style={{ flex: 1, maxWidth: '480px', position: 'relative' }} className="desktop-search">
          <input
            type="text"
            placeholder="Search for Sarees, Kundan Jewelry, Home Decor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 42px 10px 16px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--color-card-border)',
              color: '#fff',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
          <button type="submit" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>
            <Search size={18} />
          </button>
        </form>

        {/* Desktop Nav Links & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <nav style={{ display: 'flex', gap: '20px', fontWeight: 600, fontSize: '0.95rem' }} className="desktop-nav">
            <Link to="/" style={{ color: 'var(--color-text-main)', transition: 'color 0.2s' }}>Home</Link>
            <Link to="/shop" style={{ color: 'var(--color-text-main)', transition: 'color 0.2s' }}>Shop All</Link>
          </nav>

          <button
            onClick={() => setIsCartOpen(true)}
            style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--color-card-border)',
              padding: '10px 16px',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#fff',
              transition: 'all 0.2s'
            }}
          >
            <ShoppingBag size={20} style={{ color: 'var(--color-accent)' }} />
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Bag</span>
            {totalItems > 0 && (
              <span style={{
                background: 'var(--color-primary)',
                color: '#fff',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 800
              }}>
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: '#fff' }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{ background: 'var(--color-surface)', padding: '16px 24px', borderTop: '1px solid var(--color-card-border)' }}>
          <form onSubmit={handleSearchSubmit} style={{ marginBottom: '16px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 40px 10px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--color-card-border)',
                color: '#fff',
                fontSize: '0.9rem',
              }}
            />
            <button type="submit" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>
              <Search size={18} />
            </button>
          </form>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontWeight: 600 }}>
            <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>Home</Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>Shop All</Link>
          </div>
        </div>
      )}
    </header>
  );
};
