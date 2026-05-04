/**
 * PaymentPage.jsx
 * Shows cart items with quantity controls + a payment form.
 * On submit, shows a success modal then clears the cart.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './PaymentPage.css';

// Generate a fake order ID
const makeOrderId = () =>
  'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase();

export default function PaymentPage() {
  const { cartItems, removeItem, updateQty, clearCart, totalItems, totalPrice } =
    useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', card: '', expiry: '', cvv: '', address: '',
  });
  const [success, setSuccess] = useState(false);
  const [orderId] = useState(makeOrderId);
  const [paying, setPaying] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Auto-format card number
    if (name === 'card') {
      const digits = value.replace(/\D/g, '').slice(0, 16);
      const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
      setForm((f) => ({ ...f, card: formatted }));
      return;
    }
    // Auto-format expiry
    if (name === 'expiry') {
      const digits = value.replace(/\D/g, '').slice(0, 4);
      const formatted = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
      setForm((f) => ({ ...f, expiry: formatted }));
      return;
    }
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setPaying(true);
    // Simulate payment processing delay
    setTimeout(() => {
      setPaying(false);
      setSuccess(true);
    }, 1800);
  };

  const handleSuccessClose = () => {
    clearCart();
    navigate('/');
  };

  const shipping = totalPrice > 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  return (
    <div className="payment-page">
      {/* Header */}
      <header className="payment-header">
        <Link to="/" className="back-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to Shop
        </Link>
        <h1 className="payment-header-title">🛒 Checkout</h1>
      </header>

      <div className="payment-body">
        {/* ── Left: Cart Items ── */}
        <div className="cart-summary">
          <h2>
            Your Cart
            <span className="cart-badge">{totalItems}</span>
          </h2>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started.</p>
              <Link to="/" className="go-shopping-btn">
                ← Continue Shopping
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-cat">{item.category}</div>
                </div>

                {/* Qty controls */}
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    aria-label="Decrease quantity"
                  >−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    aria-label="Increase quantity"
                  >+</button>
                </div>

                <div className="cart-item-price">
                  ${(item.price * item.qty).toFixed(2)}
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* ── Right: Payment Form ── */}
        <div className="payment-form-panel">
          <h2>💳 Payment Details</h2>

          {/* Order Summary */}
          <div className="order-summary">
            <div className="order-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="order-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? '🎉 Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="order-row">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="order-row total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} id="payment-form">
            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label htmlFor="pay-name">Full Name</label>
              <input
                id="pay-name"
                name="name"
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label htmlFor="pay-email">Email</label>
              <input
                id="pay-email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label htmlFor="pay-address">Shipping Address</label>
              <input
                id="pay-address"
                name="address"
                type="text"
                placeholder="123 Main St, City"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label htmlFor="pay-card">Card Number</label>
              <input
                id="pay-card"
                name="card"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={form.card}
                onChange={handleChange}
                inputMode="numeric"
                required
              />
            </div>

            <div className="form-row" style={{ marginBottom: '1.25rem' }}>
              <div className="form-group">
                <label htmlFor="pay-expiry">Expiry</label>
                <input
                  id="pay-expiry"
                  name="expiry"
                  type="text"
                  placeholder="MM/YY"
                  value={form.expiry}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="pay-cvv">CVV</label>
                <input
                  id="pay-cvv"
                  name="cvv"
                  type="password"
                  placeholder="•••"
                  maxLength={4}
                  value={form.cvv}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button
              id="pay-now-btn"
              type="submit"
              className="pay-btn"
              disabled={cartItems.length === 0 || paying}
            >
              {paying ? (
                <>Processing…</>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  Pay ${grandTotal.toFixed(2)}
                </>
              )}
            </button>
          </form>

          {/* Secure badges */}
          <div className="secure-badges">
            <span className="secure-badge">🔒 SSL Secured</span>
            <span className="secure-badge">✅ PCI Compliant</span>
            <span className="secure-badge">🛡️ Buyer Protected</span>
          </div>
        </div>
      </div>

      {/* ── Success Modal ── */}
      {success && (
        <div className="success-overlay" role="dialog" aria-modal="true" aria-label="Order confirmed">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <h2>Order Confirmed! 🎉</h2>
            <p>Thank you for your purchase. Your items will be delivered soon.</p>
            <div className="success-order-id">Order ID: {orderId}</div>
            <div className="success-actions">
              <button className="btn-outline" onClick={handleSuccessClose}>
                ← Back to Shop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
