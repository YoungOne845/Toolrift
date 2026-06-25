import { Link, NavLink, useSearchParams, useLocation } from 'react-router-dom';
import { categories } from '../config/tools.js';

export default function Header() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const activeCategory = searchParams.get('category') || 'All';

  const categoryHref = (category) => category === 'All' ? '/' : `/?category=${encodeURIComponent(category)}`;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Toolrift homepage">
          <span className="brand-mark">T</span>
          <span>Toolrift</span>
        </Link>
        <nav className="nav-pills" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => isActive && location.search === '' ? 'pill active' : 'pill'}>
            All Tools
          </NavLink>
          {categories.filter((category) => category !== 'All').map((category) => (
            <Link
              key={category}
              className={`pill ${activeCategory === category ? 'active' : ''}`}
              to={categoryHref(category)}
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
