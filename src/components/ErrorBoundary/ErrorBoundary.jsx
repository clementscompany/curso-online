import { Component } from 'react';
import styles from './ErrorBoundary.module.scss';

/** Keeps the application usable if a screen throws during render. */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <span className={styles.code}>500</span>
          <h1>Algo correu mal</h1>
          <p>Ocorreu um erro inesperado ao carregar esta pagina.</p>
          <pre className={styles.detail}>{error.message}</pre>
          <button className={styles.action} onClick={() => window.location.reload()}>
            Recarregar a aplicacao
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
