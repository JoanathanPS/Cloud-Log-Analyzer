import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.setState({ info });
    // keep logging to console for devs
    // eslint-disable-next-line no-console
    console.error('Uncaught error in React tree', error, info);
  }

  render() {
    const { error, info } = this.state;
    if (!error) return this.props.children;

    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'white',
        color: '#111827',
        padding: 24,
        zIndex: 9999,
        overflow: 'auto'
      }}>
        <h2 style={{ color: '#b91c1c' }}>An error occurred</h2>
        <pre style={{ whiteSpace: 'pre-wrap', fontSize: 13 }}>{String(error && error.toString())}</pre>
        {info?.componentStack && (
          <details style={{ marginTop: 12 }}>
            <summary>Component stack</summary>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{info.componentStack}</pre>
          </details>
        )}
      </div>
    );
  }
}

export default ErrorBoundary;
