export default function Header({ search, setSearch, onFilterClick, isDark, toggleTheme }) {
  return (
    <header className="gallery-header">
      <div className="dark-mode-toggle" onClick={toggleTheme}>
        {isDark ? '☀︎' : '☽'}
      </div>
      
      <div className="search-bar">
        <div className="search-wrapper">
          <span className="search-icon">🔍︎</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Название картины"
          />
        </div>
        <button className="filter-btn" onClick={onFilterClick}>
          <img src="/assets/filter_icon.png" alt="filter" />
        </button>
      </div>
    </header>
  );
}