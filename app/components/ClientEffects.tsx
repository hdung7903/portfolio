'use client';

import { useEffect } from 'react';

/** Pointer-driven flourishes that would be wasteful to express in React state. */
export default function ClientEffects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cleanups: Array<() => void> = [];

    /* ── Pointer-tracked highlight on buttons and links ───────── */
    const onButtonMove = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest<HTMLElement>(
        '.btn-primary,.btn-ghost,.plink,.clink',
      );
      if (!btn) return;
      const { left, top } = btn.getBoundingClientRect();
      btn.style.setProperty('--btn-x', `${e.clientX - left}px`);
      btn.style.setProperty('--btn-y', `${e.clientY - top}px`);
    };
    document.addEventListener('mousemove', onButtonMove, { passive: true });
    cleanups.push(() => document.removeEventListener('mousemove', onButtonMove));

    /* ── Subtle 3D tilt + glare on tiles ──────────────────────── */
    document.querySelectorAll<HTMLElement>('.tile').forEach((card) => {
      const glare = document.createElement('div');
      glare.className = 'card-glare';
      glare.setAttribute('aria-hidden', 'true');
      card.prepend(glare);

      const move = (e: MouseEvent) => {
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        card.style.transform =
          `perspective(900px) rotateX(${(y - 0.5) * 7}deg) ` +
          `rotateY(${(x - 0.5) * -7}deg) scale3d(1.01,1.01,1.01)`;
        glare.style.background =
          `radial-gradient(circle at ${x * 100}% ${y * 100}%,` +
          `rgba(212,255,0,0.09) 0%, transparent 60%)`;
      };

      const enter = () => {
        card.style.transition = 'border-color .3s, box-shadow .3s';
      };

      const leave = () => {
        card.style.transition =
          'transform .55s cubic-bezier(.23,1,.32,1), border-color .3s, box-shadow .3s';
        card.style.transform = '';
        glare.style.background = 'transparent';
      };

      card.addEventListener('mousemove', move);
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);

      cleanups.push(() => {
        card.removeEventListener('mousemove', move);
        card.removeEventListener('mouseenter', enter);
        card.removeEventListener('mouseleave', leave);
        card.style.transform = '';
        card.style.transition = '';
        glare.remove();
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
