'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function useNavigationListener(callback: () => void): void {
  const pathname = usePathname();

  useEffect(() => {
    // Call callback on pathname change (but not on initial mount)
    callback();
  }, [pathname]); // Intentionally not including callback to avoid initial mount trigger
}
