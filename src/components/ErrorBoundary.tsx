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
      errorMessage: error.message || 'An unexpected rendering issue occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio ErrorBoundary caught an error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-[#101010] hairline-border rounded-xl p-8 space-y-5">
            <p className="text-xs font-mono text-[#D7FF00]">Recovery</p>
            <h1 className="text-2xl font-semibold text-[#FFFFFF]">
              Something interrupted this view
            </h1>
            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              {this.state.errorMessage}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, errorMessage: '' });
                  window.location.href = '/';
                }}
                className="px-5 py-2.5 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] transition-colors cursor-pointer"
              >
                Return Home
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-lg bg-[#000000] hairline-border text-sm font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors cursor-pointer"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
