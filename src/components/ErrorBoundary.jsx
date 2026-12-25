import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Kuch technical gadbad ho gayi.',
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback" role="alert">
          <div className="error-fallback__card">
            <span className="sticker sticker--red sticker--pill">
              COURT SYSTEM HANG!
            </span>
            <h1 className="error-fallback__title">
              Arre Bhai, Rishtedaar Engine Thak Gaya!
            </h1>
            <p className="error-fallback__desc">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              className="btn-action btn-action--primary"
              onClick={this.handleReset}
            >
              Wapas Home Pe Chalo
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
