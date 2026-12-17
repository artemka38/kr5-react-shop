import { useEffect, useState } from 'react';
import { getProductById, getProducts } from '../api/productsApi.js';

export function useProducts(productId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const data = productId === undefined
          ? await getProducts(signal)
          : productId === null ? null : await getProductById(productId, signal);
        if (!signal.aborted) setResult({ productId, attempt, data });
      } catch (error) {
        if (!signal.aborted && error.name !== 'AbortError') {
          setResult({ productId, attempt, error: error.message });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [productId, attempt]);

  const current = result?.productId === productId && result?.attempt === attempt ? result : null;
  return { data: current?.data, error: current?.error, loading: current === null, retry: () => setAttempt((n) => n + 1) };
}
