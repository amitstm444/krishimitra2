'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

interface Props {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: ErrorInfo) => void
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
  errorId: string
}

class ErrorBoundaryClass extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: ''
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
      errorId: Date.now().toString(36) + Math.random().toString(36).substr(2)
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({
      error,
      errorInfo
    })

    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo)
    }

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }

    // Log error for analytics/monitoring
    this.logError(error, errorInfo)
  }

  private logError = (error: Error, errorInfo: ErrorInfo) => {
    try {
      const errorData = {
        message: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        errorId: this.state.errorId,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href
      }

      // Store error in localStorage for debugging
      const existingErrors = JSON.parse(localStorage.getItem('krishimitra_errors') || '[]')
      existingErrors.push(errorData)
      
      // Keep only last 10 errors
      if (existingErrors.length > 10) {
        existingErrors.shift()
      }
      
      localStorage.setItem('krishimitra_errors', JSON.stringify(existingErrors))

      // In production, you would send this to your error tracking service
      // Example: Sentry, LogRocket, or custom analytics
      if (process.env.NODE_ENV === 'production') {
        // sendErrorToService(errorData)
      }
    } catch (loggingError) {
      console.error('Failed to log error:', loggingError)
    }
  }

  private handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: ''
    })
  }

  private handleReload = () => {
    window.location.reload()
  }

  private handleGoHome = () => {
    window.location.href = '/'
  }

  private copyErrorDetails = () => {
    const errorDetails = {
      errorId: this.state.errorId,
      message: this.state.error?.message,
      stack: this.state.error?.stack,
      componentStack: this.state.errorInfo?.componentStack,
      timestamp: new Date().toISOString()
    }

    navigator.clipboard.writeText(JSON.stringify(errorDetails, null, 2))
      .then(() => {
        alert('Error details copied to clipboard')
      })
      .catch(() => {
        console.error('Failed to copy error details')
      })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return <ErrorFallback 
        error={this.state.error}
        errorInfo={this.state.errorInfo}
        errorId={this.state.errorId}
        onRetry={this.handleRetry}
        onReload={this.handleReload}
        onGoHome={this.handleGoHome}
        onCopyError={this.copyErrorDetails}
      />
    }

    return this.props.children
  }
}

// Error Fallback Component
interface ErrorFallbackProps {
  error: Error | null
  errorInfo: ErrorInfo | null
  errorId: string
  onRetry: () => void
  onReload: () => void
  onGoHome: () => void
  onCopyError: () => void
}

function ErrorFallback({ 
  error, 
  errorInfo, 
  errorId, 
  onRetry, 
  onReload, 
  onGoHome, 
  onCopyError 
}: ErrorFallbackProps) {
  const { t, language } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
        {/* Error Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 rounded-full p-3">
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>

        {/* Error Title */}
        <h1 className="text-xl font-bold text-gray-900 mb-2">
          {language === 'hi' ? 'कुछ गलत हो गया' : 'Something went wrong'}
        </h1>

        {/* Error Description */}
        <p className="text-gray-600 mb-6">
          {language === 'hi' 
            ? 'एप्लिकेशन में एक अप्रत्याशित त्रुटि हुई है। कृपया पुनः प्रयास करें।'
            : 'An unexpected error occurred in the application. Please try again.'
          }
        </p>

        {/* Error ID */}
        <div className="bg-gray-100 rounded p-3 mb-6">
          <p className="text-xs text-gray-500 mb-1">
            {language === 'hi' ? 'त्रुटि ID:' : 'Error ID:'}
          </p>
          <code className="text-xs font-mono text-gray-700">{errorId}</code>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white py-3 px-4 rounded-lg transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{language === 'hi' ? 'पुनः प्रयास करें' : 'Try Again'}</span>
          </button>

          <button
            onClick={onReload}
            className="w-full flex items-center justify-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white py-3 px-4 rounded-lg transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{language === 'hi' ? 'पेज रीलोड करें' : 'Reload Page'}</span>
          </button>

          <button
            onClick={onGoHome}
            className="w-full flex items-center justify-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white py-3 px-4 rounded-lg transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>{language === 'hi' ? 'होम पर जाएं' : 'Go Home'}</span>
          </button>
        </div>

        {/* Developer Options */}
        {process.env.NODE_ENV === 'development' && (
          <details className="mt-6 text-left">
            <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
              {language === 'hi' ? 'डेवलपर जानकारी' : 'Developer Info'}
            </summary>
            <div className="mt-3 p-3 bg-gray-100 rounded text-xs">
              <div className="mb-2">
                <strong>Error:</strong> {error?.message}
              </div>
              {error?.stack && (
                <div className="mb-2">
                  <strong>Stack:</strong>
                  <pre className="whitespace-pre-wrap text-xs mt-1 max-h-32 overflow-y-auto">
                    {error.stack}
                  </pre>
                </div>
              )}
              {errorInfo?.componentStack && (
                <div className="mb-2">
                  <strong>Component Stack:</strong>
                  <pre className="whitespace-pre-wrap text-xs mt-1 max-h-32 overflow-y-auto">
                    {errorInfo.componentStack}
                  </pre>
                </div>
              )}
              <button
                onClick={onCopyError}
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-xs"
              >
                <Bug className="h-3 w-3" />
                <span>Copy Error Details</span>
              </button>
            </div>
          </details>
        )}

        {/* Support Info */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            {language === 'hi' 
              ? 'यदि समस्या बनी रहती है, तो कृपया सहायता से संपर्क करें।'
              : 'If the problem persists, please contact support.'
            }
          </p>
        </div>
      </div>
    </div>
  )
}

// HOC for wrapping components with error boundary
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<Props, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  )

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`
  return WrappedComponent
}

// Hook for error reporting
export function useErrorHandler() {
  const reportError = (error: Error, context?: string) => {
    try {
      const errorData = {
        message: error.message,
        stack: error.stack,
        context: context || 'Manual report',
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href
      }

      console.error('Manual error report:', errorData)

      // Store in localStorage
      const existingErrors = JSON.parse(localStorage.getItem('krishimitra_errors') || '[]')
      existingErrors.push(errorData)
      localStorage.setItem('krishimitra_errors', JSON.stringify(existingErrors.slice(-10)))

      // In production, send to error tracking service
      if (process.env.NODE_ENV === 'production') {
        // sendErrorToService(errorData)
      }
    } catch (reportingError) {
      console.error('Failed to report error:', reportingError)
    }
  }

  return { reportError }
}

// Main ErrorBoundary export
export default function ErrorBoundary(props: Props) {
  return <ErrorBoundaryClass {...props} />
}
