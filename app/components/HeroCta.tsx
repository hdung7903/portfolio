'use client';

import CVViewer from './CVViewer';
import { T } from './LocaleProvider';

export default function HeroCta() {
  return (
    <div className="hero-cta">
      <a href="#contact" className="btn-primary">
        <T k="touch" /> <span aria-hidden="true">&rarr;</span>
      </a>
      <a href="#work" className="btn-ghost">
        <T k="view" />
      </a>
      <CVViewer />
    </div>
  );
}
