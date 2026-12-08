import type { Metric } from 'web-vitals';
import { CLIENT_ENV } from './env';

type SentryModule = typeof import('@sentry/react');

let sentryInstance: SentryModule | null = null;
let initialized = false;

export function isPrivacyOptedOut(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;
  if (navigator.doNotTrack === '1') return true;
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  if (gpc === true) return true;
  try {
    return window.localStorage.getItem('nb_telemetry_opt_out') === '1';
  } catch {
    return false;
  }
}

function recordVital(metric: Metric): void {
  if (!sentryInstance) return;
  sentryInstance.addBreadcrumb({
    category: 'web-vital',
    level: 'info',
    data: {
      name: metric.name,
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      rating: metric.rating,
    },
  });
}

export async function initTelemetry(): Promise<void> {
  if (initialized || typeof window === 'undefined' || isPrivacyOptedOut()) {
    return;
  }
  initialized = true;

  const dsn = CLIENT_ENV.VITE_SENTRY_DSN.trim();
  const analyticsEnabled = CLIENT_ENV.VITE_ENABLE_ANALYTICS === 'true';

  if (dsn) {
    try {
      const Sentry = await import('@sentry/react');
      Sentry.init({
        dsn,
        environment: import.meta.env.MODE,
        tracesSampleRate: 0.1,
        beforeSend(event) {
          if (event.user) {
            delete event.user.email;
            delete event.user.ip_address;
          }
          if (event.request?.headers) {
            delete event.request.headers.cookie;
            delete event.request.headers.authorization;
          }
          return event;
        },
      });
      sentryInstance = Sentry;
    } catch {
      // Telemetry initialization must never interrupt user sessions
    }
  }

  if (analyticsEnabled) {
    try {
      const { onCLS, onFCP, onINP, onLCP, onTTFB } = await import('web-vitals');
      onCLS(recordVital);
      onFCP(recordVital);
      onINP(recordVital);
      onLCP(recordVital);
      onTTFB(recordVital);
    } catch {
      // Ignore analytics failures gracefully
    }
  }
}

export function reportBoundaryError(
  error: Error,
  scope: 'app' | 'section',
  componentStack?: string | null
): void {
  if (!sentryInstance || isPrivacyOptedOut()) return;
  sentryInstance.withScope((s) => {
    s.setTag('boundary_scope', scope);
    if (componentStack) {
      s.setContext('react', { componentStack: componentStack.slice(0, 1200) });
    }
    sentryInstance?.captureException(error);
  });
}
