import { useEffect, useState } from 'react';

/**
 * Returns true once the referenced element has scrolled into view.
 * Fires once; falls back to "visible" when IntersectionObserver is missing.
 */
export default function useReveal(ref, { threshold = 0.15, rootMargin = '0px 0px -8% 0px' } = {}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin]);

  return shown;
}
