'use client';

import { useRef, type ReactNode } from 'react';

export default function ProjectCard({ children }: { children: ReactNode }) {
  const cardRef = useRef<HTMLElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    card.style.transform =
      `perspective(1100px) rotateX(${(y - 0.5) * 6}deg) ` +
      `rotateY(${(x - 0.5) * -6}deg) scale3d(1.006,1.006,1.006)`;
    if (glareRef.current) {
      glareRef.current.style.background =
        `radial-gradient(circle at ${x * 100}% ${y * 100}%,` +
        `rgba(212,255,0,0.10) 0%, transparent 55%)`;
    }
  };

  const onEnter = () => {
    const card = cardRef.current;
    if (card) card.style.transition = 'border-color .3s, box-shadow .3s';
  };

  const onLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transition =
        'transform .6s cubic-bezier(.23,1,.32,1), border-color .3s, box-shadow .3s';
      card.style.transform = '';
    }
    if (glareRef.current) glareRef.current.style.background = 'transparent';
  };

  return (
    <article
      ref={cardRef}
      className="project-card"
      data-reveal=""
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div ref={glareRef} className="card-glare" aria-hidden="true" />
      {children}
    </article>
  );
}
