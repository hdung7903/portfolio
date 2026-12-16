'use client';

import { useEffect } from 'react';

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">Something broke on this page</h1>
        <p className="not-found-desc">
          Trying again usually fixes it. If it doesn&apos;t, email
          leduyhoangdung6i@gmail.com.
        </p>
        <button className="btn-primary" onClick={() => retry()}>
          Try again
        </button>
      </div>
    </div>
  );
}
