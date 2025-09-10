'use client';

import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="bg-zinc-900 border-2 border-red-600 p-8 m-4">
          <div className="text-center">
            {/* Error Icon */}
            <div className="w-16 h-16 bg-red-600/20 border-2 border-red-500 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            
            {/* Error Message */}
            <h2 className="text-2xl font-black text-zinc-100 mb-4 font-mono uppercase tracking-tight">
              SYSTEM ERROR
            </h2>
            <p className="text-zinc-400 mb-6 font-mono uppercase tracking-wide">
              A CRITICAL ERROR HAS OCCURRED IN THIS COMPONENT
            </p>
            
            {/* Status Indicators */}
            <div className="flex items-center justify-center space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 animate-pulse"></div>
                <span className="text-zinc-400 text-xs font-mono uppercase">ERROR STATE</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 animate-pulse"></div>
                <span className="text-zinc-400 text-xs font-mono uppercase">RECOVERY MODE</span>
              </div>
            </div>
            
            {/* Retry Button */}
            <button 
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-500 text-zinc-100 px-6 py-3 border border-red-500 font-black text-sm transition-all duration-300 font-mono uppercase tracking-wider"
            >
              RELOAD SYSTEM
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
