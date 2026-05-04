import React from 'react';
import './LoadingSpinner.css';

/**
 * LoadingSpinner — displayed while API data is being fetched.
 * Uses CSS animations for a premium shimmer skeleton effect.
 */
const LoadingSpinner = React.memo(function LoadingSpinner() {
  return (
    <div className="loading-container" role="status" aria-label="Loading products">
      <div className="spinner-wrapper">
        <div className="spinner">
          <div className="spinner-ring" />
          <div className="spinner-ring spinner-ring--delay" />
        </div>
        <p className="loading-text">Fetching products<span className="loading-dots" /></p>
      </div>

      {/* Skeleton cards */}
      <div className="skeleton-grid" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-image shimmer" />
            <div className="skeleton-body">
              <div className="skeleton-badge shimmer" />
              <div className="skeleton-title shimmer" />
              <div className="skeleton-title shimmer short" />
              <div className="skeleton-desc shimmer" />
              <div className="skeleton-desc shimmer short" />
              <div className="skeleton-footer">
                <div className="skeleton-stars shimmer" />
                <div className="skeleton-price shimmer" />
              </div>
              <div className="skeleton-btn shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default LoadingSpinner;
