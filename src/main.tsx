import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import './index.css';

const rootEl = document.getElementById('root');
if (rootEl) {
  const tree = (
    <StrictMode>
      <ErrorBoundary scope="app">
        <App />
      </ErrorBoundary>
    </StrictMode>
  );

  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, tree);
  } else {
    createRoot(rootEl).render(tree);
  }

  if (typeof window !== 'undefined') {
    const startTelemetry = () => {
      void import('./lib/telemetry').then(({ initTelemetry }) => initTelemetry());
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(startTelemetry, { timeout: 2500 });
    } else {
      setTimeout(startTelemetry, 1200);
    }
  }
}
