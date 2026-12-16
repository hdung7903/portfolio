/**
 * Hand-built line marks. Each one says something about the service it labels,
 * which the interchangeable ◈ ◉ ◐ glyphs they replace did not.
 */

const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 22 22',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  strokeLinecap: 'square',
  'aria-hidden': true,
} as const;

/** Landing page — a single column with a wide hero block. */
export const MarkPage = () => (
  <svg {...base}>
    <rect x="2.5" y="2.5" width="17" height="17" />
    <path d="M2.5 8.5h17M6 12.5h10M6 15.5h6" />
  </svg>
);

/** Web application — panelled layout with a sidebar. */
export const MarkApp = () => (
  <svg {...base}>
    <rect x="2.5" y="2.5" width="17" height="17" />
    <path d="M8.5 2.5v17M2.5 8.5h6" />
  </svg>
);

/** API — a request crossing a boundary and returning. */
export const MarkApi = () => (
  <svg {...base}>
    <path d="M2.5 7.5h11M10.5 4.5l3 3-3 3" />
    <path d="M19.5 14.5h-11M11.5 11.5l-3 3 3 3" />
  </svg>
);

/** Mobile — a handset outline. */
export const MarkMobile = () => (
  <svg {...base}>
    <rect x="6.5" y="2.5" width="9" height="17" />
    <path d="M9.5 16.5h3" />
  </svg>
);

/** Communication — two overlapping message planes. */
export const MarkSignal = () => (
  <svg {...base}>
    <path d="M2.5 4.5h12v8h-9l-3 3z" />
    <path d="M8.5 15.5h11v-8" />
  </svg>
);

/** Code quality — nested braces. */
export const MarkCode = () => (
  <svg {...base}>
    <path d="M8 3.5H6a2 2 0 00-2 2v3a2 2 0 01-2 2 2 2 0 012 2v3a2 2 0 002 2h2" />
    <path d="M14 3.5h2a2 2 0 012 2v3a2 2 0 002 2 2 2 0 00-2 2v3a2 2 0 01-2 2h-2" />
  </svg>
);

/** Performance — a rising measure. */
export const MarkSpeed = () => (
  <svg {...base}>
    <path d="M2.5 19.5h17" />
    <path d="M5.5 19.5v-4M10 19.5v-9M14.5 19.5v-6M19 19.5V4" />
  </svg>
);

/** Ownership — a key handed over. */
export const MarkKey = () => (
  <svg {...base}>
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5l8 8M15 17l2-2M13 15l2-2" />
  </svg>
);
