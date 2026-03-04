import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <h2>오류가 발생했습니다</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            <summary>오류 상세 정보</summary>
            <p>{this.state.error?.message}</p>
          </details>
          <button 
            onClick={() => this.setState({ hasError: false })}
            className="btn btn-primary mt-4"
          >
            다시 시도
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}