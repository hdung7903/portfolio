'use client';

import { flushSync } from 'react-dom';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export type Locale = 'EN' | 'VI';

const DICT = {
  EN: {
    navStack: 'Stack',
    navExperience: 'Experience',
    navWork: 'Work',
    navProcess: 'Process',
    navServices: 'Services',
    navFaq: 'FAQ',
    navContact: 'Contact',
    downloadCv: 'Download CV ↓',
    available: 'Available for freelance',
    touch: 'Get in touch',
    view: 'View work',
    viewCv: 'View CV',
    estimate: 'Instant project estimate',
    ask: 'Ask AI',
    scroll: 'Scroll',
  },
  VI: {
    navStack: 'Kỹ năng',
    navExperience: 'Kinh nghiệm',
    navWork: 'Dự án',
    navProcess: 'Quy trình',
    navServices: 'Dịch vụ',
    navFaq: 'Hỏi đáp',
    navContact: 'Liên hệ',
    downloadCv: 'Tải CV ↓',
    available: 'Sẵn sàng nhận dự án',
    touch: 'Liên hệ ngay',
    view: 'Xem dự án',
    viewCv: 'Xem CV',
    estimate: 'Ước tính dự án',
    ask: 'Hỏi AI',
    scroll: 'Cuộn xuống',
  },
} as const;

export type TranslationKey = keyof (typeof DICT)['EN'];

/* ── Tiny external store ───────────────────────────────────────
   The choice lives in localStorage, which React cannot see. Reading it
   through useSyncExternalStore keeps the server render ('EN') and the
   hydrated render consistent without a setState-in-effect round trip. */

const STORAGE_KEY = 'portfolio-locale';
const listeners = new Set<() => void>();
let cached: Locale | null = null;

function readStored(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'VI' || saved === 'EN' ? saved : 'EN';
  } catch {
    return 'EN';
  }
}

function getSnapshot(): Locale {
  if (cached === null) cached = readStored();
  return cached;
}

function getServerSnapshot(): Locale {
  return 'EN';
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

type ViewTransitionCapableDocument = Document & {
  startViewTransition?: (
    arg: (() => void) | { update: () => void; types?: string[] },
  ) => { finished: Promise<void> };
};

function commit(next: Locale) {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode — the choice simply won't persist */
  }
  listeners.forEach((listener) => listener());
}

function writeLocale(next: Locale) {
  if (next === getSnapshot()) return;

  const doc = document as ViewTransitionCapableDocument;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!doc.startViewTransition || reduced) {
    commit(next);
    return;
  }

  // Each translated label carries its own view-transition-name, so the
  // browser animates just those words rather than crossfading the page.
  // flushSync forces the DOM update to land inside the transition callback.
  doc.startViewTransition({
    update: () => flushSync(() => commit(next)),
    types: ['locale-swap'],
  });
}

/* ── Context ───────────────────────────────────────────────── */

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: TranslationKey) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'EN',
  setLocale: () => {},
  t: (key) => DICT.EN[key],
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale === 'VI' ? 'vi' : 'en';
  }, [locale]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: (key) => DICT[locale][key] }),
    [locale, setLocale],
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/**
 * Renders one translated label. The view-transition name and class let the
 * browser animate these words individually when the language changes,
 * instead of crossfading the whole page.
 */
export function T({ k }: { k: TranslationKey }) {
  const { t } = useLocale();
  return (
    <span
      style={
        {
          viewTransitionName: `t-${k}`,
          viewTransitionClass: 'swap',
        } as React.CSSProperties
      }
    >
      {t(k)}
    </span>
  );
}
