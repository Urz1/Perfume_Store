import React, { Component, ErrorInfo, ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-ink flex items-center justify-center px-6">
          <div className="max-w-2xl text-center">
            <div className="vignette" />
            
            <h1 className="font-serif text-display text-parchment mb-6">
              Something Went Wrong
            </h1>
            
            <p className="font-sans text-body-lg text-muted-foreground mb-8">
              We encountered an unexpected error. Our apologies for the disruption.
            </p>
            
            {this.state.error && (
              <div className="mb-8 p-4 bg-ink-light border border-burgundy/30 rounded-sm">
                <p className="text-sm text-burgundy-light font-mono">
                  {this.state.error.message}
                </p>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="btn-gold"
              >
                Refresh Page
              </button>
              <Link to="/" className="btn-bloom">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
