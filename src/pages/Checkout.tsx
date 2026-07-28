import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, ArrowLeft, CreditCard, Smartphone, Banknote } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Checkout: React.FC = () => {
  const { cart, subtotal, discount, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'upi'
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div style={{ maxWidth: '1280px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '16px' }}>Your Shopping Bag is Empty</h2>
        <Link to="/shop" className="btn btn-primary">
          <ArrowLeft size={18} /> Continue Shopping
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = 'ASH-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(newOrderId);
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '40px auto', padding: '0 24px', minHeight: '80vh' }}>
      <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '0.9rem', fontWeight: 600 }}>
        <ArrowLeft size={18} /> Return to Shop
      </Link>

      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#fff', marginBottom: '32px' }}>
        Secure Checkout
      </h1>

      {orderPlaced ? (
        <div
          style={{
            maxWidth: '600px',
            margin: '40px auto',
            background: 'var(--color-card)',
            padding: '48px 36px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-primary)',
            textAlign: 'center',
            boxShadow: 'var(--shadow-glow)'
          }}
        >
          <CheckCircle2 size={64} style={{ color: 'var(--color-success)', margin: '0 auto 16px auto' }} />
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#fff', marginBottom: '12px' }}>
            Order Placed Successfully!
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', marginBottom: '20px' }}>
            Thank you for shopping with Ashapura. Your Order Reference ID is:
          </p>
          <div style={{ background: 'rgba(255,255,255,0.06)', padding: '12px 24px', borderRadius: 'var(--radius-md)', display: 'inline-block', fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-accent)', marginBottom: '30px' }}>
            {orderId}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-subtle)', marginBottom: '30px' }}>
            We have dispatched your order details to your phone number and email address.
          </p>
          <button onClick={() => navigate('/')} className="btn btn-primary" style={{ padding: '14px 28px' }}>
            Back to Home Page
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '36px' }} className="checkout-layout">
          {/* Left Column: Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Delivery Address */}
            <div style={{ background: 'var(--color-card)', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-card-border)' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px', fontWeight: 700 }}>1. Delivery Address</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--color-card-border)', color: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--color-card-border)', color: '#fff' }}
                  />
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Street Address *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="House / Flat No., Colony, Landmark"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--color-card-border)', color: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>City *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Jaipur"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--color-card-border)', color: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Pincode *</label>
                  <input
                    type="text"
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 302001"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--color-card-border)', color: '#fff' }}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div style={{ background: 'var(--color-card)', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-card-border)' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px', fontWeight: 700 }}>2. Select Payment Method</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'upi', label: 'UPI / Google Pay / PhonePe', icon: Smartphone },
                  { id: 'card', label: 'Credit or Debit Card', icon: CreditCard },
                  { id: 'cod', label: 'Cash on Delivery', icon: Banknote }
                ].map((pm) => {
                  const IconComp = pm.icon;
                  const isSelected = formData.paymentMethod === pm.id;
                  return (
                    <label
                      key={pm.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '14px',
                        borderRadius: 'var(--radius-sm)',
                        background: isSelected ? 'var(--color-primary-light)' : 'rgba(255,255,255,0.04)',
                        border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-card-border)',
                        cursor: 'pointer'
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.id}
                        checked={isSelected}
                        onChange={() => setFormData({ ...formData, paymentMethod: pm.id })}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      <IconComp size={20} style={{ color: 'var(--color-accent)' }} />
                      <span style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>{pm.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '16px', fontSize: '1.1rem' }}>
              <ShieldCheck size={20} />
              <span>Confirm & Place Order (₹{totalPrice.toLocaleString('en-IN')})</span>
            </button>
          </form>

          {/* Right Column: Order Summary */}
          <div
            style={{
              background: 'var(--color-card)',
              padding: '24px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-card-border)',
              height: 'fit-content'
            }}
          >
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px', fontWeight: 700 }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px', maxHeight: '300px', overflowY: 'auto' }}>
              {cart.map((item) => (
                <div key={item.product.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <img src={item.product.image} alt={item.product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>{item.product.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Qty: {item.quantity}</span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-success)' }}>
                  <span>Discount</span>
                  <span>-₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
                <span>Shipping</span>
                <span style={{ color: 'var(--color-success)' }}>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800, color: '#fff', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <span>Grand Total</span>
                <span style={{ color: 'var(--color-accent)' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
