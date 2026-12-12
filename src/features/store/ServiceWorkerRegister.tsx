'use client';

import { useEffect } from 'react';

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    navigator.serviceWorker
      .register('/sw.js', { scope: '/store' })
      .catch(() => {
        // Ignore registration errors in unsupported/private contexts.
      });
  }, []);

  return null;
}
