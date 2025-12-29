import './Navbar.css';

function Navbar({ savedCount, searchQuery, onSearchChange, view, onViewChange }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="logo-box">
          <div className="logo-top">FOOD</div>
          <div className="logo-bottom">SAVE</div>
        </div>
      </div>
      <div className="navbar-links">
        <a href="#home" className="nav-link active">HOME</a>
        <a href="#about" className="nav-link">ABOUT</a>
        <a href="#restaurants" className="nav-link">RESTAURANTS</a>
        <a href="#contact" className="nav-link">CONTACT</a>
      </div>
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="navbar-actions">
        <button className="saved-btn" onClick={() => onViewChange('food')}>
          ❤️ ({savedCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
