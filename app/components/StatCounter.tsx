'use client';

import { useEffect, useRef, useState } from 'react';
import type { Phrase } from '../lib/vi';
import Tx from './Tx';

interface Props {
  /** Full display string, e.g. "<24h", "100%", "7+", "∞". */
  value: string;
  label: Phrase;
}

/** Splits "<24h" into ["<", 24, "h"]; returns null when there is no number. */
function parse(value: string) {
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  if (!match) return null;
  return { prefix: match[1], target: Number(match[2]), suffix: match[3] };
}

export default function StatCounter({ value, label }: Props) {
  const parts = parse(value);
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<string>(
    parts ? `${parts.prefix}0${parts.suffix}` : value,
  );

  useEffect(() => {
    if (!parts) return;
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const DURATION = 1100;

    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / DURATION);
        // easeOutCubic — fast start, settled finish
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(
          `${parts.prefix}${Math.round(parts.target * eased)}${parts.suffix}`,
        );
        if (p < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        // Honour reduced motion by jumping straight to the final figure.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setShown(value);
          return;
        }
        run();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
    // `parts` is derived from `value`, so `value` is the real dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-value">{shown}</span>
      <span className="stat-label"><Tx s={label} /></span>
    </div>
  );
}
