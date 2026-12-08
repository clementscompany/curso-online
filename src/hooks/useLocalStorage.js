import { useEffect, useState } from 'react';
import { storage } from '@/utils/storage';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => storage.get(key, initialValue));

  useEffect(() => {
    storage.set(key, value);
  }, [key, value]);

  return [value, setValue];
}

/** Locks page scroll (used by modals / mobile drawers). */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}

/** Scrolls the window back to the top on mount. */
export function useScrollTop(deps = []) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default useLocalStorage;
