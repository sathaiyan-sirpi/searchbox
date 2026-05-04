import React from 'react';
import './ErrorMessage.css';

/**
 * ErrorMessage — shown when the API fetch fails.
 * onRetry is passed from parent to refetch data.
 */
const ErrorMessage = React.memo(function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container" role="alert" aria-live="assertive">
      <div className="error-card">
        <div className="error-icon">⚠️</div>
        <h2 className="error-title">Something went wrong</h2>
        <p className="error-message">{message}</p>
        <p className="error-hint">Check your internet connection or try again later.</p>
        {onRetry && (
          <button className="retry-btn" onClick={onRetry} id="retry-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
});

export default ErrorMessage;
