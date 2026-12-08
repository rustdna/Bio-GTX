import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let readableMessage = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed && typeof parsed.error === 'string') {
          readableMessage = `Sync error (${parsed.operationType || 'operation'}): ${parsed.error}`;
        }
      } catch {
        // Keep original string if not JSON
      }

      return (
        <div className="min-h-screen bg-[#050706] text-[#F2F5F3] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#0D110E] border border-[#2C3A31] rounded-lg p-6 space-y-4">
            <h1 className="text-xl font-semibold text-[#76B900]">Sync Interrupted</h1>
            <p className="text-sm text-[#98A59C] leading-relaxed">{readableMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-medium bg-[#76B900] text-[#050706] rounded-md hover:bg-[#8EE000] transition-colors cursor-pointer"
            >
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
