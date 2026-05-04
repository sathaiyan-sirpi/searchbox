import React from 'react';
import './CategoryFilter.css';

const CATEGORY_ICONS = {
  all: '🌐',
  "men's clothing": '👔',
  "women's clothing": '👗',
  electronics: '💻',
  jewelery: '💎',
};

/**
 * CategoryFilter Component — wrapped in React.memo
 * Prevents re-render when parent re-renders but category hasn't changed.
 */
const CategoryFilter = React.memo(function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="category-filter">
      <label htmlFor="category-select" className="filter-label">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Category
      </label>
      <div className="category-buttons" role="group" aria-label="Filter by category">
        <button
          id="category-all"
          className={`cat-btn ${selected === 'all' ? 'active' : ''}`}
          onClick={() => onSelect('all')}
          aria-pressed={selected === 'all'}
        >
          <span className="cat-icon">{CATEGORY_ICONS['all']}</span>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            id={`category-${cat.replace(/\s+/g, '-')}`}
            className={`cat-btn ${selected === cat ? 'active' : ''}`}
            onClick={() => onSelect(cat)}
            aria-pressed={selected === cat}
          >
            <span className="cat-icon">{CATEGORY_ICONS[cat] || '🏷️'}</span>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Dropdown fallback for small screens */}
      <select
        id="category-select"
        className="category-select-mobile"
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
});

export default CategoryFilter;
