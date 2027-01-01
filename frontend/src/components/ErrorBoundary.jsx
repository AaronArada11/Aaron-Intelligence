import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          className="mx-auto my-8 max-w-2xl rounded-xl border border-[var(--ctp-surface1)] bg-[var(--ctp-mantle)] p-6 text-sm text-[var(--ctp-text)]"
        >
          <p className="font-semibold">Something went wrong loading this section.</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-3 inline-flex min-h-9 items-center rounded-lg border border-[var(--ctp-surface1)] px-3 py-1.5 text-xs font-medium hover:border-[var(--ctp-accent)]"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
