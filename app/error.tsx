'use client';

import { useEffect } from 'react';
import Tx from './components/Tx';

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
        <h1 className="not-found-title"><Tx s={"Something broke on this page"} /></h1>
        <p className="not-found-desc">
          <Tx s="Trying again usually fixes it. If it doesn't, email" />{' '}
          leduyhoangdung6i@gmail.com.
        </p>
        <button className="btn-primary" onClick={() => retry()}>
          <Tx s={"Try again"} />
        </button>
      </div>
    </div>
  );
}
