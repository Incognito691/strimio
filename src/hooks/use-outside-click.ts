import { useEffect, RefObject } from 'react';

interface UseOutsideClickOptions {
  enabled?: boolean;
}

export function useOutsideClick(
  ref: RefObject<HTMLElement>,
  handler: () => void,
  options: UseOutsideClickOptions = { enabled: true }
): void {
  useEffect(() => {
    if (!options.enabled) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      
      // Do nothing if clicking ref's element or descendent elements
      if (!ref.current || ref.current.contains(target)) {
        return;
      }

      handler();
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler, options.enabled]);
}
