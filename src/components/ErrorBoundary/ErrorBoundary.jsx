import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Captured error:', error, errorInfo)
    if (errorInfo && errorInfo.componentStack) {
      console.error('Component stack:', errorInfo.componentStack)
    }
    this.setState({ errorInfo: errorInfo?.componentStack || null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20 }}>
          <h2>Ha ocurrido un error</h2>
          <p>{String(this.state.error)}</p>
          {this.state.errorInfo && (
            <pre style={{ whiteSpace: 'pre-wrap', background: '#f8f8f8', padding: 10, marginTop: 10 }}>{this.state.errorInfo}</pre>
          )}
          <button onClick={() => window.location.reload()}>Recargar</button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
