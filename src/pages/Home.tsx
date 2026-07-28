import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Banner */}
      <section
        style={{
          position: 'relative',
          padding: '100px 24px',
          background: 'linear-gradient(180deg, rgba(9, 13, 22, 0.4) 0%, rgba(9, 13, 22, 0.95) 100%), url("https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderBottom: '1px solid var(--color-card-border)',
          display: 'flex',
          alignItems: 'center',
          minHeight: '520px'
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <div style={{ maxWidth: '640px' }}>
            <span className="badge badge-gold" style={{ marginBottom: '16px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} /> Royal Collection 2026
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', fontWeight: 700, lineHeight: 1.15, color: '#fff', marginBottom: '20px' }}>
              Timeless Luxury & Handcrafted Heritage
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '30px', lineHeight: 1.6 }}>
              Discover handcrafted Banarasi sarees, Kundan jewelry, and exquisite artisan home decor curated directly from master craftsmen.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                <span>Explore Catalog</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/shop?category=jewelry" className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                <span>View Jewelry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section style={{ maxWidth: '1280px', margin: '60px auto 0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ color: 'var(--color-accent)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
            Curated Selections
          </span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#fff', marginTop: '6px' }}>
            Shop By Category
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              style={{
                position: 'relative',
                height: '280px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--color-card-border)',
                display: 'block'
              }}
              className="category-card"
            >
              <img
                src={cat.image}
                alt={cat.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 40%, rgba(9, 13, 22, 0.95) 100%)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end'
                }}
              >
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                  {cat.name}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section style={{ maxWidth: '1280px', margin: '80px auto 0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '36px' }}>
          <div>
            <span style={{ color: 'var(--color-accent)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
              Handpicked Essentials
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#fff', marginTop: '6px' }}>
              Featured Creations
            </h2>
          </div>
          <Link to="/shop" style={{ color: 'var(--color-accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>View All</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '28px' }}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotional Callout Banner */}
      <section style={{ maxWidth: '1280px', margin: '80px auto 0 auto', padding: '0 24px' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-card-border)',
            padding: '48px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '30px',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ maxWidth: '540px' }}>
            <span className="badge badge-gold" style={{ marginBottom: '12px' }}>Festive Privilege</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#fff', marginBottom: '12px' }}>
              Exclusive Artisan Heritage Crafting
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
              Every piece in our royal collection carries the legacy of generational art. Receive a complimentary silk pouch & authenticity certificate with every jewelry order.
            </p>
          </div>
          <Link to="/shop" className="btn btn-primary" style={{ padding: '14px 28px' }}>
            <span>Shop Heritage Collection</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section style={{ maxWidth: '1280px', margin: '80px auto 0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#fff' }}>
            Trusted By Connoisseurs
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {[
            {
              name: 'Priya Sharma',
              location: 'Mumbai',
              comment: 'The Banarasi silk saree quality exceeded all expectations! The zari work is stunningly detailed.'
            },
            {
              name: 'Rajesh Verma',
              location: 'Delhi',
              comment: 'Ordered Kundan jewelry for my daughter’s wedding. Exceptional craftsmanship and royal packaging.'
            },
            {
              name: 'Ananya Mehta',
              location: 'Bengaluru',
              comment: 'Super fast delivery and authentic artisan quality. The brassware urli makes our living room look majestic.'
            }
          ].map((t, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--color-card)',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-card-border)'
              }}
            >
              <div style={{ display: 'flex', color: '#f59e0b', marginBottom: '12px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" />
                ))}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', fontStyle: 'italic', marginBottom: '16px' }}>
                "{t.comment}"
              </p>
              <div>
                <strong style={{ color: '#fff', fontSize: '0.95rem' }}>{t.name}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
