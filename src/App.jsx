/**
 * App.jsx — Smart Search Dashboard
 *
 * Hooks demonstrated:
 * ├── useState     → search text, selected category
 * ├── useEffect    → fetch data on mount, debounce tracking
 * ├── useMemo      → derived categories list, filtered results
 * ├── useCallback  → stable handleSearchChange, handleCategoryChange
 * └── Custom hooks → useFetchProducts, useDebounce
 *
 * Child component optimization:
 * └── SearchBar, CategoryFilter, ProductCard, ResultsGrid → React.memo
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

import { useFetchProducts } from './hooks/useFetchProducts';
import { useDebounce }      from './hooks/useDebounce';
import { useCart }          from './context/CartContext';

import SearchBar      from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ResultsGrid    from './components/ResultsGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage   from './components/ErrorMessage';
import PaymentPage    from './pages/PaymentPage';

// ─────────────────────────────────────────────────────────────────────────────
// Stats Card sub-component (pure display, no hook needed, memoized externally)
// ─────────────────────────────────────────────────────────────────────────────
function StatsCard({ label, value, icon, color }) {
  return (
    <div className="stats-card" style={{ '--stats-color': color }}>
      <span className="stats-icon">{icon}</span>
      <div>
        <div className="stats-value">{value}</div>
        <div className="stats-label">{label}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// App (Root Component)
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  // ── useState ──────────────────────────────────────────────────────────────
  const [searchText, setSearchText]       = useState('');     // raw input value (immediate)
  const [selectedCategory, setCategory]  = useState('all');  // chosen filter category
  const [retryKey, setRetryKey]          = useState(0);       // bumping this triggers a re-fetch

  // ── Custom Hook: useFetchProducts ─────────────────────────────────────────
  // Fetches all products once on mount (or when retryKey changes).
  // Returns { data, loading, error }
  const { data: products, loading, error } = useFetchProducts(retryKey);

  // ── Custom Hook: useDebounce ──────────────────────────────────────────────
  // Delays the search text by 500ms to avoid filtering on every keystroke.
  const debouncedSearch = useDebounce(searchText, 500);

  // ── Track if debounce is still "pending" (input differs from debounced) ───
  const isDebouncing = searchText !== debouncedSearch;

  // ── useEffect: Update document title when search/category changes ─────────
  useEffect(() => {
    const base = 'Smart Search Dashboard';
    const parts = [];
    if (debouncedSearch)          parts.push(`"${debouncedSearch}"`);
    if (selectedCategory !== 'all') parts.push(selectedCategory);
    document.title = parts.length ? `${base} — ${parts.join(', ')}` : base;
  }, [debouncedSearch, selectedCategory]);

  // ── useMemo: Derive unique category list from raw data ────────────────────
  // Re-runs only when products array reference changes (i.e. on first load).
  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return Array.from(cats).sort();
  }, [products]);

  // ── useMemo: Filter products ──────────────────────────────────────────────
  // Re-computes ONLY when debouncedSearch or selectedCategory changes.
  // This avoids expensive filtering on every render.
  const filteredProducts = useMemo(() => {
    const term = debouncedSearch.toLowerCase().trim();
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'all' || p.category === selectedCategory;
      const matchesSearch =
        !term ||
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [products, debouncedSearch, selectedCategory]);

  // ── useMemo: Dashboard stats ──────────────────────────────────────────────
  const stats = useMemo(() => {
    if (!products.length) return null;
    const avgPrice = products.reduce((s, p) => s + p.price, 0) / products.length;
    const avgRating = products.reduce((s, p) => s + p.rating.rate, 0) / products.length;
    return {
      total: products.length,
      filtered: filteredProducts.length,
      avgPrice: avgPrice.toFixed(2),
      avgRating: avgRating.toFixed(1),
    };
  }, [products, filteredProducts]);

  // ── useCallback: Search handler (stable reference for child components) ───
  // Without useCallback, a new function would be created on every render,
  // causing React.memo'd children to re-render unnecessarily.
  const handleSearchChange = useCallback((value) => {
    setSearchText(value);
  }, []); // No dependencies → created once, stays stable forever

  // ── useCallback: Category handler ────────────────────────────────────────
  const handleCategoryChange = useCallback((cat) => {
    setCategory(cat);
  }, []);

  // ── useCallback: Retry handler ────────────────────────────────────────────
  const handleRetry = useCallback(() => {
    setRetryKey((k) => k + 1);
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // Cart (from context)
  // ─────────────────────────────────────────────────────────────────────────
  const { totalItems } = useCart();

  // ─────────────────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <Routes>
      {/* ── Dashboard route ── */}
      <Route path="/" element={
        <div className="app">
          {/* Header */}
          <header className="app-header">
            <div className="header-inner">
              <div className="header-brand">
                <div className="brand-logo" aria-hidden="true">⚡</div>
                <div>
                  <h1 className="brand-name">Smart Search</h1>
                  <span className="brand-sub">Dashboard — React Hooks Demo</span>
                </div>
              </div>

              {/* Cart icon → payment page */}
              <Link to="/payment" className="cart-icon-btn" aria-label={`Cart (${totalItems} items)`} id="cart-header-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                {totalItems > 0 && (
                  <span className="cart-count" aria-label={`${totalItems} items in cart`}>{totalItems}</span>
                )}
              </Link>
            </div>
          </header>

          <main className="app-main">
            {/* Stats Bar */}
            {stats && !loading && !error && (
              <section className="stats-bar" aria-label="Dashboard statistics">
                <StatsCard label="Total Products" value={stats.total}        icon="📦" color="var(--accent-primary)" />
                <StatsCard label="Showing"        value={stats.filtered}     icon="🔍" color="var(--accent-cyan)" />
                <StatsCard label="Avg. Price"     value={`$${stats.avgPrice}`} icon="💵" color="var(--accent-green)" />
                <StatsCard label="Avg. Rating"    value={`${stats.avgRating}★`} icon="⭐" color="#fbbf24" />
              </section>
            )}

            {/* Controls */}
            <section className="controls-panel" aria-label="Search and filter controls">
              <SearchBar
                value={searchText}
                onSearch={handleSearchChange}
                isDebouncing={isDebouncing}
              />
              {!loading && !error && categories.length > 0 && (
                <CategoryFilter
                  categories={categories}
                  selected={selectedCategory}
                  onSelect={handleCategoryChange}
                />
              )}
            </section>

            {/* Products */}
            <section className="content-area">
              {loading && <LoadingSpinner />}
              {error && <ErrorMessage message={error} onRetry={handleRetry} />}
              {!loading && !error && (
                <ResultsGrid
                  products={filteredProducts}
                  searchTerm={debouncedSearch}
                  category={selectedCategory}
                />
              )}
            </section>
          </main>

          <footer className="app-footer">
            <p>Built with React Hooks · <span>useState · useEffect · useMemo · useCallback · React.memo · Custom Hooks</span></p>
          </footer>
        </div>
      } />

      {/* ── Payment route ── */}
      <Route path="/payment" element={<PaymentPage />} />
    </Routes>
  );
}
