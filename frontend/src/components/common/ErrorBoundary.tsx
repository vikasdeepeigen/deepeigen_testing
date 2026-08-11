import React, { Component} from 'react';
import ConnectionError from './ConnectionError';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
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

  public componentDidCatch(error: Error) {
    console.error('Uncaught React ErrorBoundary error:', error);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <ConnectionError
          title="Something Went Wrong"
          message="An unexpected error occurred. Try refreshing the page or checking your internet connection."
          onRetry={this.handleReset}
          fullPage={true}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
