import { useEffect, useState } from 'react';
import { getProductById, getProducts } from '../api/productsApi.js';

const loading = { data: null, isLoading: true, error: false };

export function useProductsRequest(productId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const data = productId === undefined
          ? await getProducts(signal)
          : await getProductById(productId, signal);

        if (!signal.aborted) {
          setResult({ productId, attempt, data, error: false });
        }
      } catch (error) {
        if (!signal.aborted && error.name !== 'AbortError') {
          setResult({ productId, attempt, data: null, error: true });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [productId, attempt]);

  const settled = result?.productId === productId && result?.attempt === attempt;

  return {
    ...(settled ? { data: result.data, isLoading: false, error: result.error } : loading),
    retry: () => setAttempt((current) => current + 1),
  };
}
