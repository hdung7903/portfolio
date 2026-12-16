import type { CSSProperties } from 'react';

interface Props {
  children: string;
  className?: string;
  /** Word index to start counting from, so adjacent headings stay in sequence. */
  offset?: number;
}

/**
 * Splits a heading into per-word spans so each word can be masked and lifted
 * on its own scroll range. Pure markup — no client JS, no layout measurement.
 */
export default function SplitText({ children, className, offset = 0 }: Props) {
  const words = children.split(' ');

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="split-word"
          style={{ '--i': String(i + offset) } as CSSProperties}
        >
          <span>{word}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
