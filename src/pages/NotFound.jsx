import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    document.title = '404 — Toolrift';
  }, []);

  return (
    <section className="container not-found">
      <div className="glass-card center-card">
        <p className="eyebrow">404</p>
        <h1>That page drifted away.</h1>
        <p>The route you opened does not exist.</p>
        <Link className="btn primary" to="/">Return home</Link>
      </div>
    </section>
  );
}
