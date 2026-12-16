'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';

/** Where each kind of block comes from; the first match wins, default is 'up'. */
const EFFECTS: [string, string][] = [
  ['.rail, .faq-item, .contact-grid > div:first-child > *', 'left'],
  ['.timeline-item, .contact-form, .clink', 'right'],
  ['.tile, .cs-arch-card', 'flip'],
  ['.project-card, .stat-item, .cs-shot', 'zoom'],
];

/** Everything that should animate as it scrolls into view. The hero has its own entry. */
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

const STAGGER_MS = 130;
/** Long enough for the slowest entrance, including staggered heading words. */
const SETTLE_MS = 2200;
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * All scroll motion that needs script:
 *  - blocks enter from their side, and replay in both scroll directions
 *  - each section exposes its progress as --enter and --pass for CSS
 *  - project cards report how far the next one covers them (--cover)
 * Nothing is hidden until this runs, so the page stays readable without JS.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const bands = Array.from(document.querySelectorAll<HTMLElement>('.band'));
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.projects > .project-card'));
    const timers = new Map<HTMLElement, number>();

    const play = (el: HTMLElement, order: number) => {
      el.style.setProperty('--anim-delay', `${Math.min(order, 5) * STAGGER_MS}ms`);
      el.dataset.anim = 'in';
      // 'done' drops the filled animation so hover and stacking styles apply.
      timers.set(el, window.setTimeout(() => (el.dataset.anim = 'done'), SETTLE_MS));
    };

    const enter = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting && (e.target as HTMLElement).dataset.anim === 'out')
          .forEach((e, order) => play(e.target as HTMLElement, order));
      },
      // Start a little way inside either edge, where the motion can be seen.
      { rootMargin: '-12% 0px -12% 0px' },
    );

    const leave = new IntersectionObserver((entries) => {
      for (const e of entries) {
        // Fully off screen: arm it again, to come back from the side it left.
        if (e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        window.clearTimeout(timers.get(el));
        el.dataset.dir = e.boundingClientRect.top < 0 ? 'above' : 'below';
        el.dataset.anim = 'out';
      }
    });

    for (const el of elements) {
      el.dataset.fx = EFFECTS.find(([selector]) => el.matches(selector))?.[1] ?? 'up';
      el.dataset.dir = el.getBoundingClientRect().bottom < 0 ? 'above' : 'below';
      el.dataset.anim = 'out';
      enter.observe(el);
      leave.observe(el);
    }

    for (const band of bands) {
      band.dataset.mark = band.querySelector('.idx')?.textContent ?? '';
    }
    cards.forEach((card, i) => card.style.setProperty('--stack', String(i)));

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const band of bands) {
        const { top, height } = band.getBoundingClientRect();
        band.style.setProperty('--enter', clamp((vh - top) / (vh * 0.75)).toFixed(3));
        band.style.setProperty('--pass', clamp((vh - top) / (vh + height)).toFixed(3));
      }
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const a = card.getBoundingClientRect();
        const gap = next.getBoundingClientRect().top - a.top;
        card.style.setProperty('--cover', clamp(1 - (gap - 20) / a.height).toFixed(3));
      });

      // At either end of the page, what's on screen can't clear the observer margin.
      const atEnd =
        window.scrollY < 4 || window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      if (atEnd) {
        elements
          .filter((el) => {
            if (el.dataset.anim !== 'out') return false;
            const { top, bottom } = el.getBoundingClientRect();
            return bottom > 0 && top < vh;
          })
          .forEach(play);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      enter.disconnect();
      leave.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      for (const el of elements) delete el.dataset.anim;
    };
  }, [pathname]);

  return null;
}
