import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { tools, categories } from '../config/tools.js';
import ToolCard from '../components/ToolCard.jsx';
import SearchBar from '../components/SearchBar.jsx';

export default function Home() {
  const [query, setQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';

  useEffect(() => {
    document.title = 'Toolrift — Browser Tools for Builders';
  }, []);

  const filteredTools = useMemo(() => {
    const term = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
      const haystack = `${tool.name} ${tool.description} ${tool.category}`.toLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }, [query, activeCategory]);

  const changeCategory = (category) => {
    if (category === 'All') setSearchParams({});
    else setSearchParams({ category });
  };

  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">No backend. No login. No drama.</p>
          <h1>Toolrift</h1>
          <p className="hero-tagline">A sleek browser toolkit for developers, designers, founders, students, and anyone who likes making the machine obey.</p>
          <div className="hero-actions">
            <a className="btn primary" href="#tools">Explore tools</a>
            <Link className="btn ghost" to="/tool/resume-builder">Build a resume</Link>
          </div>
        </div>
        <div className="hero-panel glass-card" aria-hidden="true">
          <span>⚙️</span>
          <strong>{tools.length}</strong>
          <p>fully client-side tools</p>
        </div>
      </section>

      <section className="container tools-section" id="tools">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Toolkit</p>
            <h2>Pick your weapon</h2>
          </div>
          <SearchBar value={query} onChange={setQuery} />
        </div>

        <div className="category-filters" aria-label="Filter tools by category">
          {categories.map((category) => (
            <button
              key={category}
              className={`pill ${activeCategory === category ? 'active' : ''}`}
              type="button"
              onClick={() => changeCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredTools.length > 0 ? (
          <div className="tool-grid">
            {filteredTools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        ) : (
          <div className="glass-card empty-state">
            <h3>No tools found</h3>
            <p>Try another search term or category.</p>
          </div>
        )}
      </section>
    </>
  );
}
