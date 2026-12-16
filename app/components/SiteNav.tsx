'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { T, useLocale, type TranslationKey } from './LocaleProvider';
import { useTr } from './Tx';

const NAV_LINKS: { id: string; key: TranslationKey }[] = [
  { id: 'stack', key: 'navStack' },
  { id: 'experience', key: 'navExperience' },
  { id: 'work', key: 'navWork' },
  { id: 'process', key: 'navProcess' },
  { id: 'services', key: 'navServices' },
  { id: 'faq', key: 'navFaq' },
  { id: 'contact', key: 'navContact' },
];

export default function SiteNav() {
  const { locale, setLocale } = useLocale();
  const tr = useTr();
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section currently occupying the middle of the viewport.
  useEffect(() => {
    const elements = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile sheet on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav
      className="site-nav"
      data-scrolled={scrolled}
      style={{ viewTransitionName: 'site-header' }}
    >
      <div className="nav-inner">
        <Link href="/" className="logo" aria-label="hdung7903 — home">
          hdung7903<b>.id.vn</b>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <i aria-hidden="true">
            <span />
            <span />
            <span />
          </i>
          {tr(open ? 'Close' : 'Menu')}
        </button>

        <div className={`nav-links${open ? ' is-open' : ''}`} id="primary-navigation">
          {NAV_LINKS.map(({ id, key }) => (
            <a
              key={id}
              href={`/#${id}`}
              className={activeId === id ? 'nav-active' : undefined}
              onClick={() => setOpen(false)}
            >
              <T k={key} />
            </a>
          ))}
          <a href="/cv.pdf" download className="mobile-cv">
            <T k="downloadCv" />
          </a>
        </div>

        <div className="locale-toggle" role="group" aria-label="Language">
          {(['EN', 'VI'] as const).map((code) => (
            <button
              key={code}
              className={locale === code ? 'active' : undefined}
              onClick={() => setLocale(code)}
              aria-pressed={locale === code}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
