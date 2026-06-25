import { Suspense, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { tools } from '../config/tools.js';
import ErrorBoundary from '../components/ErrorBoundary.jsx';

export default function ToolPage() {
  const { id } = useParams();
  const tool = tools.find((item) => item.id === id);

  useEffect(() => {
    document.title = tool ? `${tool.name} — Toolrift` : 'Tool not found — Toolrift';
  }, [tool]);

  if (!tool) return <Navigate to="/404" replace />;

  const ToolComponent = tool.component;

  return (
    <section className="container tool-page">
      <div className="tool-topbar">
        <Link to="/" className="btn ghost">← Back to tools</Link>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{tool.name}</span>
        </nav>
      </div>

      <div className="tool-title-card glass-card">
        <span className="tool-card-icon" aria-hidden="true">{tool.icon}</span>
        <div>
          <p className="eyebrow">{tool.category}</p>
          <h1>{tool.name}</h1>
          <p>{tool.description}</p>
        </div>
      </div>

      <ErrorBoundary>
        <Suspense fallback={<div className="glass-card loading-card">Loading tool...</div>}>
          <ToolComponent />
        </Suspense>
      </ErrorBoundary>
    </section>
  );
}
