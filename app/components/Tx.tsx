'use client';

import { useCallback } from 'react';
import { VI, type Phrase } from '../lib/vi';
import { useLocale } from './LocaleProvider';

/** Translator for attributes and strings built in client components. */
export function useTr() {
  const { locale } = useLocale();
  return useCallback((s: Phrase): string => (locale === 'VI' ? VI[s] : s), [locale]);
}

/** One piece of page copy, usable from server components. */
export default function Tx({ s }: { s: Phrase }) {
  const tr = useTr();
  return <>{tr(s)}</>;
}
