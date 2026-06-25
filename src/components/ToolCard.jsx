import { Link } from 'react-router-dom';

export default function ToolCard({ tool }) {
  return (
    <Link className="tool-card glass-card" to={`/tool/${tool.id}`}>
      <span className="tool-card-icon" aria-hidden="true">{tool.icon}</span>
      <div>
        <p className="eyebrow">{tool.category}</p>
        <h3>{tool.name}</h3>
        <p>{tool.description}</p>
      </div>
    </Link>
  );
}
