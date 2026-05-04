import { useState, useEffect } from 'react';

/**
 * Custom Hook: useFetchProducts
 * Fetches product data from FakeStore API on mount.
 * Demonstrates: useEffect, useState, error handling, loading state.
 */
export function useFetchProducts(retryKey = 0) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // cleanup flag to prevent state update on unmounted component

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();
        if (isMounted) {
          setData(json);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch products');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    // Cleanup: prevent setting state after unmount
    return () => {
      isMounted = false;
    };
  }, [retryKey]); // retryKey bump → re-fetch

  return { data, loading, error };
}
