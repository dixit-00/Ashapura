import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      style={{
        background: 'var(--color-card)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-card-border)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        position: 'relative'
      }}
      className="product-card"
    >
      {/* Product Image Container */}
      <div style={{ position: 'relative', width: '100%', height: '240px', overflow: 'hidden', background: '#000' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
          className="product-img"
        />

        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {product.isNew && <span className="badge badge-gold">NEW</span>}
          {discountPercent > 0 && <span className="badge badge-green">{discountPercent}% OFF</span>}
        </div>

        {/* Quick Overlay Action */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(9, 13, 22, 0.4)',
            opacity: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            transition: 'opacity 0.25s ease'
          }}
          className="card-overlay"
        >
          <Link
            to={`/product/${product.id}`}
            className="btn btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem', background: 'rgba(255,255,255,0.9)', color: '#000' }}
          >
            <Eye size={16} /> Quick View
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-accent)', letterSpacing: '1px', fontWeight: 700 }}>
            {product.category}
          </span>
          <Link to={`/product/${product.id}`}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-main)', margin: '6px 0 10px 0', lineHeight: 1.4 }}>
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
            <div style={{ display: 'flex', color: '#f59e0b' }}>
              <Star size={14} fill="#f59e0b" />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{product.rating}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>({product.reviewCount})</span>
          </div>
        </div>

        {/* Price & Action */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-subtle)', textDecoration: 'line-through', marginLeft: '8px' }}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            className="btn btn-primary"
            style={{ padding: '8px 12px', fontSize: '0.85rem', borderRadius: 'var(--radius-sm)' }}
            title="Add to Shopping Bag"
          >
            <ShoppingBag size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
