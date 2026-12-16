'use client';

import CVViewer from './CVViewer';
import { useLocale } from './LocaleProvider';

export default function HeroCta() {
  const { t } = useLocale();
  return (
    <div className="hero-cta">
      <a href="#contact" className="btn-primary">
        {t('touch')} →
      </a>
      <a href="#work" className="btn-ghost">
        {t('view')}
      </a>
      <CVViewer />
    </div>
  );
}
