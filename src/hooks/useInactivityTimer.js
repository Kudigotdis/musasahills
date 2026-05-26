import { useEffect, useRef, useCallback } from 'react';

const DEFAULT_TIMEOUT = 30 * 60 * 1000;

export function useInactivityTimer({ timeout = DEFAULT_TIMEOUT, onTimeout, enabled = true } = {}) {
  const timerRef = useRef(null);

  const reset = useCallback(() => {
    if (!enabled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onTimeout?.();
    }, timeout);
  }, [timeout, onTimeout, enabled]);

  useEffect(() => {
    if (!enabled) return;
    const events = ['mousedown', 'keydown', 'touchstart', 'scroll', 'mousemove'];
    events.forEach(e => window.addEventListener(e, reset));
    reset();
    return () => {
      events.forEach(e => window.removeEventListener(e, reset));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [reset, enabled]);

  return { reset };
}
