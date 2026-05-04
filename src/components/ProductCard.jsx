import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const RATING_STARS = (rate) => {
  const full = Math.floor(rate);
  const half = rate % 1 >= 0.5;
  return Array.from({ length: 5 }, (_, i) => {
    if (i < full) return '★';
    if (i === full && half) return '½';
    return '☆';
  }).join('');
};

const CATEGORY_COLOR = {
  "electronics":      'var(--accent-cyan)',
  "jewelery":         'var(--accent-pink)',
  "men's clothing":   'var(--accent-primary)',
  "women's clothing": 'var(--accent-orange)',
};

/**
 * ProductCard Component — wrapped in React.memo
 * "Add to Cart" adds the item via CartContext then navigates to /payment.
 */
const ProductCard = React.memo(function ProductCard({ product }) {
  const { title, price, category, image, rating, description } = product;
  const accentColor = CATEGORY_COLOR[category] || 'var(--accent-primary)';

  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(product);       // dispatch ADD_ITEM to CartContext
    navigate('/payment');     // redirect to payment page
  };

  return (
    <article className="product-card" role="article" aria-label={title}>
      <div className="card-image-wrapper">
        <img
          src={image}
          alt={title}
          className="card-image"
          loading="lazy"
        />
        <div className="card-overlay" />
      </div>

      <div className="card-body">
        <span
          className="card-badge"
          style={{ '--badge-color': accentColor }}
        >
          {category}
        </span>

        <h3 className="card-title">{title}</h3>

        <p className="card-description">
          {description.length > 90 ? description.slice(0, 90) + '…' : description}
        </p>

        <div className="card-footer">
          <div className="card-rating" aria-label={`Rating: ${rating.rate} out of 5`}>
            <span className="stars">{RATING_STARS(rating.rate)}</span>
            <span className="rating-count">({rating.count})</span>
          </div>
          <span className="card-price">${price.toFixed(2)}</span>
        </div>

        <button
          className="card-btn"
          onClick={handleAddToCart}
          aria-label={`Add ${title} to cart`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Add to Cart
        </button>
      </div>
    </article>
  );
});

export default ProductCard;
