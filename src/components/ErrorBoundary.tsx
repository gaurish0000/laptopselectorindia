import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Prevent uncaught error bubbling; user can recover cleanly with reset
  }

  handleReset = () => {
    try {
      window.localStorage.removeItem('vela_india_filters_v1');
      window.localStorage.removeItem('vela_india_compare_v1');
    } catch {
      // Ignore storage errors
    }
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F9FA] text-[#111315] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E5E7EB] rounded-xl p-8 text-center">
            <h1 className="text-xl font-semibold tracking-tight text-[#111315]">
              Something interrupted the view
            </h1>
            <p className="mt-3 text-sm text-[#525866] leading-relaxed">
              Your session state can be restored cleanly without losing access to the India laptop index.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
            >
              Restore Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
