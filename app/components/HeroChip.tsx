'use client';

import { T } from './LocaleProvider';

export function AvailabilityChip() {
  return (
    <p className="status-chip">
      <span className="dot" aria-hidden="true" />
      <T k="available" />
    </p>
  );
}

export function ScrollCue() {
  return (
    <div className="scroll-cue" aria-hidden="true">
      <i />
      <T k="scroll" />
    </div>
  );
}
