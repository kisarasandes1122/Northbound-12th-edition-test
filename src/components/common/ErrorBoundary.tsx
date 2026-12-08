import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  scope?: 'app' | 'section';
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    this.props.onError?.(error, info);
    void import('../../lib/telemetry').then(({ reportBoundaryError }) => {
      reportBoundaryError(error, this.props.scope ?? 'section', info.componentStack);
    });
    if (import.meta.env.DEV) {
      console.error(`[ErrorBoundary:${this.props.scope ?? 'section'}]`, error, info.componentStack);
    }
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      if (this.props.scope === 'app') {
        return (
          <div
            role="alert"
            className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] p-[24px] text-center text-[var(--ink)]"
          >
            <h1 className="type-h3 uppercase">NORTHBOUND 12th</h1>
            <p className="mt-[12px] max-w-[42ch] text-[1.8rem] leading-[1.35] text-[var(--muted-light)]">
              A rendering error interrupted the page. Please reload to restore the experience.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-[24px] cursor-pointer rounded-[5px] bg-[var(--ink)] px-[20px] py-[12px] text-[1.6rem] text-[var(--white)]"
            >
              Reload
            </button>
          </div>
        );
      }

      return null;
    }

    return this.props.children;
  }
}
