export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrap">
      <label htmlFor="tool-search" className="sr-only">Search tools</label>
      <input
        id="tool-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search tools, categories, or features..."
      />
    </div>
  );
}
