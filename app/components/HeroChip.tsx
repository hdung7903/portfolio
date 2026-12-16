'use client';

import { useLocale } from './LocaleProvider';

export function AvailabilityChip() {
  const { t } = useLocale();
  return (
    <p className="status-chip">
      <span className="dot" aria-hidden="true" />
      {t('available')}
    </p>
  );
}

export function ScrollCue() {
  const { t } = useLocale();
  return (
    <div className="scroll-cue" aria-hidden="true">
      <i />
      {t('scroll')}
    </div>
  );
}
