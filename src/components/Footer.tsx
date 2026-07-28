import React from 'react';
import { Crown, Mail, Phone, MapPin, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer style={{ background: '#050811', borderTop: '1px solid var(--color-card-border)', marginTop: '80px', color: 'var(--color-text-muted)' }}>
      {/* Value Proposition Highlights */}
      <div style={{ borderBottom: '1px solid var(--color-card-border)', padding: '30px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Truck size={28} style={{ color: 'var(--color-accent)' }} />
            <div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>Express Delivery</h4>
              <p style={{ fontSize: '0.8rem' }}>Insured shipping across India</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Award size={28} style={{ color: 'var(--color-accent)' }} />
            <div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>Authentic Heritage</h4>
              <p style={{ fontSize: '0.8rem' }}>100% handcrafted original products</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <RefreshCw size={28} style={{ color: 'var(--color-accent)' }} />
            <div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>Easy Returns</h4>
              <p style={{ fontSize: '0.8rem' }}>Hassle-free 7-day return policy</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <ShieldCheck size={28} style={{ color: 'var(--color-accent)' }} />
            <div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>Secure Checkout</h4>
              <p style={{ fontSize: '0.8rem' }}>Encrypted payments via UPI & Cards</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
        {/* Brand Column */}
        <div style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--gradient-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <Crown size={20} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff', fontWeight: 700 }}>
              ASHAPURA
            </h2>
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: '1.6', marginBottom: '20px', maxWidth: '320px' }}>
            Celebrating timeless craftsmanship, royal ethnic attire, and handcrafted artisanal home decor straight from master artisans.
          </p>
          <div style={{ display: 'flex', gap: '12px', color: '#fff', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={16} /> Rajasthan, India</div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>Categories</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
            <li><Link to="/shop?category=fashion">Ethnic & Fashion</Link></li>
            <li><Link to="/shop?category=jewelry">Jewelry & Ornaments</Link></li>
            <li><Link to="/shop?category=handicrafts">Artisan Handicrafts</Link></li>
            <li><Link to="/shop?category=home">Home & Decor</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>Customer Support</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={16} style={{ color: 'var(--color-accent)' }} />
              <span>+91 98765 43210</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={16} style={{ color: 'var(--color-accent)' }} />
              <span>support@ashapuraecom.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 24px', textAlign: 'center', fontSize: '0.8rem' }}>
        <p>© 2026 Ashapura E-Commerce Platform. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
