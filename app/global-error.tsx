'use client';

/** Replaces the root layout, so it cannot rely on global styles or fonts. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeContent: 'center',
          textAlign: 'center',
          gap: '1rem',
          padding: '2rem',
          background: '#08080a',
          color: '#f2f0ea',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <title>Something broke — Hoàng Dũng</title>
        <h1 style={{ fontWeight: 400 }}>Something broke</h1>
        <p>Trying again usually fixes it.</p>
        <button
          onClick={() => retry()}
          style={{
            justifySelf: 'center',
            padding: '0.8rem 1.6rem',
            border: 0,
            background: '#d4ff00',
            color: '#0a0b06',
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
