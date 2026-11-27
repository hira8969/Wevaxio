import { useEffect, useState } from 'react';

/**
 * Returns true when vertical window scroll exceeds `thresholdPx`.
 */
export function useScrollThreshold(thresholdPx = 24): boolean {
  const [exceeded, setExceeded] = useState(false);

  useEffect(() => {
    const onScroll = () => setExceeded(window.scrollY > thresholdPx);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [thresholdPx]);

  return exceeded;
}

