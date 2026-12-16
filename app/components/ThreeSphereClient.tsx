'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// `ssr: false` has to live inside a Client Component.
const ThreeSphere = dynamic(() => import('./ThreeSphere'), { ssr: false });

/**
 * The sphere is hidden below 1024px and pointless with reduced motion, so the
 * three.js chunk is only requested when it will actually be seen.
 */
export default function ThreeSphereClient() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1025px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => setEnabled(wide.matches && !reduced.matches);
    sync();

    wide.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      wide.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  if (!enabled) return null;
  return <ThreeSphere />;
}
