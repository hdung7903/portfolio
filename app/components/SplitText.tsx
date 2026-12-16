'use client';

import { Fragment, type CSSProperties } from 'react';
import type { Phrase } from '../lib/vi';
import { useTr } from './Tx';

/** Splits a heading into per-word spans so each word can lift in separately. */
export default function SplitText({ s }: { s: Phrase }) {
  const words = useTr()(s).split(' ');

  return (
    <span>
      {words.map((word, i) => (
        // The space sits outside the inline-block, where it can't be trimmed.
        <Fragment key={`${word}-${i}`}>
          <span className="split-word" style={{ '--i': String(i) } as CSSProperties}>
            <span>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}
