import React, { useCallback } from 'react';
import './SearchBar.css';

/**
 * SearchBar Component — wrapped in React.memo
 *
 * React.memo: prevents re-render if props haven't changed.
 * Accepts `onSearch` (useCallback from parent) to stay referentially stable.
 */
const SearchBar = React.memo(function SearchBar({ value, onSearch, isDebouncing }) {
  return (
    <div className="search-bar-wrapper">
      <label htmlFor="search-input" className="sr-only">Search products</label>
      <div className="search-bar">
        <span className="search-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input
          id="search-input"
          type="text"
          className="search-input"
          placeholder="Search products by name or description…"
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          autoComplete="off"
          spellCheck="false"
          aria-label="Search products"
        />
        {isDebouncing && (
          <span className="debounce-indicator" title="Searching…" aria-live="polite">
            <span className="dot-pulse" />
          </span>
        )}
        {value && !isDebouncing && (
          <button
            className="clear-btn"
            onClick={() => onSearch('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
});

export default SearchBar;
