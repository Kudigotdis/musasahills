import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.warn('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.error) {
      const message = this.props.fallback || 'Something went wrong. Please reload the app.';
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '40vh', padding: 24, textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>⚠️</div>
          <p style={{ color: '#5a6c5f', fontSize: '.9rem', marginBottom: 16 }}>{message}</p>
          <button className="btn btn-md btn-primary" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
