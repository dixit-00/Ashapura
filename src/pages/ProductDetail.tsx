import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, ArrowLeft, ShieldCheck, Truck, RotateCcw, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div style={{ maxWidth: '1280px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '16px' }}>Product Not Found</h2>
        <Link to="/shop" className="btn btn-primary">
          <ArrowLeft size={18} /> Back to Shop
        </Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div style={{ maxWidth: '1280px', margin: '40px auto', padding: '0 24px' }}>
      {/* Breadcrumb / Back Link */}
      <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '0.9rem', fontWeight: 600 }}>
        <ArrowLeft size={18} /> Back to Collection
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '48px', marginBottom: '80px' }}>
        {/* Left: Product Image Display */}
        <div style={{ background: 'var(--color-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-card-border)', overflow: 'hidden', height: '500px' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Right: Product Details & Purchase Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-gold" style={{ marginBottom: '12px' }}>
              {product.category.toUpperCase()}
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: '#fff', marginBottom: '12px', lineHeight: 1.2 }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', color: '#f59e0b' }}>
                <Star size={18} fill="#f59e0b" />
              </div>
              <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{product.rating}</span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>({product.reviewCount} customer reviews)</span>
            </div>

            {/* Pricing */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '1.2rem', color: 'var(--color-text-subtle)', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              <span style={{ color: 'var(--color-success)', fontSize: '0.9rem', fontWeight: 700 }}>Inclusive of all taxes</span>
            </div>

            {/* Description */}
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '28px' }}>
              {product.description}
            </p>

            {/* Key Features */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px' }}>Product Highlights</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {product.features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-main)' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Add to Bag */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-card-border)',
                  padding: '4px'
                }}
              >
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ padding: '8px 14px', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}
                >
                  -
                </button>
                <span style={{ padding: '0 16px', fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ padding: '8px 14px', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}
                >
                  +
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="btn btn-primary"
                style={{ flex: 1, padding: '16px', fontSize: '1.05rem' }}
              >
                <ShoppingBag size={20} />
                <span>Add to Shopping Bag</span>
              </button>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div
            style={{
              background: 'var(--color-card)',
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-card-border)',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              textAlign: 'center'
            }}
          >
            <div>
              <Truck size={20} style={{ color: 'var(--color-accent)', margin: '0 auto 6px auto' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Free Express Shipping</span>
            </div>
            <div>
              <ShieldCheck size={20} style={{ color: 'var(--color-accent)', margin: '0 auto 6px auto' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>100% Authentic Art</span>
            </div>
            <div>
              <RotateCcw size={20} style={{ color: 'var(--color-accent)', margin: '0 auto 6px auto' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Easy 7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section style={{ borderTop: '1px solid var(--color-card-border)', paddingTop: '60px' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#fff', marginBottom: '28px' }}>
            You May Also Like
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
