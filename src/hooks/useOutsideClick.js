import { useEffect, useRef } from 'react';

/** Invokes the handler when a click happens outside the referenced element. */
export function useOutsideClick(handler, active = true) {
  const ref = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler(event);
    };
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [handler, active]);

  return ref;
}

export default useOutsideClick;
