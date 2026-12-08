import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs an async task and exposes its lifecycle state.
 * @param {Function} asyncFn - function returning a promise.
 * @param {Object} options - { immediate, initialData, deps }
 */
export function useAsync(asyncFn, { immediate = true, initialData = null, deps = [] } = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(Boolean(immediate));
  const [error, setError] = useState(null);
  const fnRef = useRef(asyncFn);
  fnRef.current = asyncFn;

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fnRef.current(...args);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message ?? 'Ocorreu um erro inesperado.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (immediate) execute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [execute, immediate, ...deps]);

  return { data, loading, error, execute, setData };
}

export default useAsync;
