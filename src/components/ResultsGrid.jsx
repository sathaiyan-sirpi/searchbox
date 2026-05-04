import React from 'react';
import ProductCard from './ProductCard';
import './ResultsGrid.css';

/**
 * ResultsGrid Component — wrapped in React.memo
 * Receives the already-filtered products list (computed via useMemo in App).
 */
const ResultsGrid = React.memo(function ResultsGrid({ products, searchTerm, category }) {
  if (products.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <div className="empty-icon">🔍</div>
        <h3 className="empty-title">No results found</h3>
        <p className="empty-subtitle">
          {searchTerm
            ? `No products match "${searchTerm}"${category !== 'all' ? ` in ${category}` : ''}`
            : `No products in "${category}"`}
        </p>
        <p className="empty-hint">Try adjusting your search or category filter</p>
      </div>
    );
  }

  return (
    <section aria-label="Product results">
      <p className="results-count" role="status" aria-live="polite">
        Showing <strong>{products.length}</strong> product{products.length !== 1 ? 's' : ''}
        {searchTerm && <> matching <em>"{searchTerm}"</em></>}
        {category !== 'all' && <> in <em>{category}</em></>}
      </p>
      <div className="results-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
});

export default ResultsGrid;
