import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Toolrift tool crashed safely:', error, info);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="glass-card error-card" role="alert">
          <h2>Something slipped in the engine room.</h2>
          <p>This tool hit an unexpected error, but the rest of Toolrift is still safe.</p>
          <p className="muted">{this.state.error?.message}</p>
          <button className="btn primary" type="button" onClick={this.reset}>Try again</button>
        </section>
      );
    }

    return this.props.children;
  }
}
