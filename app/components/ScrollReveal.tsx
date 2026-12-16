'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';

/** Everything that should fade in as it scrolls into view. The hero has its own entry. */
const TARGETS = [
  '.rail',
  '.h2',
  '.lede',
  '.timeline-item',
  '.project-card',
  '.tile',
  '.stat-item',
  '.estimator-tool > *',
  '.faq-item',
  '.contact-grid > div > *:not(form):not(.contact-links)',
  '.contact-form',
  '.clink',
  '#contact > .eyebrow',
  '.back-link',
  '.cs-header',
  '.cs-meta-grid > div',
  '.cs-section-title',
  '.cs-section-text',
  '.cs-shot',
  '.cs-links',
  '.cs-list-item',
  '.cs-arch-card',
  '.cs-challenge-card',
  '.case-study-footer',
  '.footer-inner',
].join(',');

const STAGGER_MS = 90;
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Hides elements below the fold and plays them in when they are reached.
 * Nothing is hidden until this runs, so the page stays readable without JS.
 * A CSS animation is used, not a transition, so it can't collide with the
 * hover transitions the cards set on themselves.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const play = (el: HTMLElement, order: number) => {
      observer.unobserve(el);
      el.style.setProperty('--anim-delay', `${Math.min(order, 5) * STAGGER_MS}ms`);
      el.dataset.anim = 'in';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Elements that arrive together play one after another.
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => play(entry.target as HTMLElement, order));
      },
      // Fire a little way inside the screen, where the motion can be seen.
      { rootMargin: '0px 0px -10% 0px' },
    );

    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    for (const el of elements) {
      // Already scrolled past (deep link, back navigation): leave it alone.
      if (el.getBoundingClientRect().bottom < 0) continue;
      el.dataset.anim = 'out';
      observer.observe(el);
    }

    // The last few pixels of a page never clear the margin above.
    const onScroll = () => {
      const { scrollHeight } = document.documentElement;
      if (window.scrollY + window.innerHeight < scrollHeight - 4) return;
      elements.filter((el) => el.dataset.anim === 'out').forEach(play);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      for (const el of elements) delete el.dataset.anim;
    };
  }, [pathname]);

  return null;
}
