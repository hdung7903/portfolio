'use client';

import { useEffect, useState } from 'react';
import { T } from './LocaleProvider';

export default function CVViewer() {
  const [isOpen, setIsOpen] = useState(false);

  // Escape to dismiss, and stop the page behind from scrolling.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  return (
    <>
      <button className="btn-ghost" onClick={() => setIsOpen(true)}>
        <T k="viewCv" /> <span aria-hidden="true">&#8599;</span>
      </button>

      {isOpen && (
        <div
          className="cv-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="CV preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className="cv-modal">
            <div className="cv-modal-header">
              <span className="cv-modal-title">Hoàng Dũng — CV</span>
              <div className="cv-modal-actions">
                <a className="cv-download" href="/cv.pdf" download>
                  Download PDF ↓
                </a>
                <button
                  className="cv-close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close CV preview"
                  autoFocus
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="cv-frame-wrap">
              <iframe
                src="/cv.pdf#navpanes=0&scrollbar=1&view=FitH"
                className="cv-frame"
                title="Hoàng Dũng CV"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
