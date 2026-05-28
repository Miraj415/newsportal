import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ theme, toggleTheme }) => {
  const navigate = useNavigate();
  
  const categoriesList = [
    { name: "Politics", path: "/politics" },
    { name: "Sports", path: "/sports" },
    { name: "Science & Tech", path: "/science-tech" },
    { name: "Business", path: "/business" },
    { name: "International", path: "/international" },
    { name: "Government", path: "/government" },
  ];

  const extraCategories = [
    { name: "Entertainment", path: "/entertainment" },
    { name: "Movies", path: "/movies" },
    { name: "Health", path: "/health" },
    { name: "Lifestyle", path: "/lifestyle" },
    { name: "Education", path: "/education" },
    { name: "Fiction & Culture", path: "/fiction-culture" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const q = e.target.elements.q.value;
    if (q) {
      navigate(`/?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top glass-effect py-2" style={{ minHeight: '60px' }}>
      <div className="container-fluid px-3 px-lg-4">
        {/* Brand Logo */}
        <Link className="navbar-brand d-flex align-items-center flex-shrink-0 me-2" to="/">
          <span className="bg-danger text-white px-2 py-1 rounded-2 me-1 fw-bold d-inline-block shadow-sm" style={{ fontSize: '1rem', letterSpacing: '0.03em' }}>
            CHRONICLE
          </span>
          <span className="fw-bold d-none d-sm-inline" style={{ color: 'var(--text-primary)', fontSize: '1rem', letterSpacing: '0.02em' }}>
            PORTAL
          </span>
        </Link>

        {/* Mobile Buttons (Theme Toggle + Hamburger) */}
        <div className="d-flex align-items-center d-lg-none gap-1 ms-auto">
          <button className="btn btn-link p-1" onClick={toggleTheme} aria-label="Toggle dark mode" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="navbar-toggler border-0 p-1" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" style={{ color: 'var(--text-primary)' }}>
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Main Category Links */}
          <ul className="navbar-nav mb-2 mb-lg-0 mx-auto navbar-nav-compact">
            <li className="nav-item">
              <Link className="nav-link nav-underline-effect" to="/">Home</Link>
            </li>
            {categoriesList.map((cat, i) => (
              <li className="nav-item" key={i}>
                <Link className="nav-link nav-underline-effect" to={cat.path}>{cat.name}</Link>
              </li>
            ))}
            {/* More Dropdown */}
            <li className="nav-item dropdown">
              <a className="nav-link nav-underline-effect d-flex align-items-center gap-1" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <span>More</span>
                <span style={{ fontSize: '0.8em', marginTop: '2px' }}>▼</span>
              </a>
              <ul className="dropdown-menu border-0 shadow-lg p-2 animate slideIn" aria-labelledby="navbarDropdown" style={{ backgroundColor: 'var(--bg-card)' }}>
                {extraCategories.map((cat, i) => (
                  <li key={i}>
                    <Link className="dropdown-item py-2 px-3 rounded-2 fw-medium" to={cat.path} style={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          {/* Right Side: Search, Theme, User */}
          <div className="d-flex align-items-center gap-2 ms-lg-2">
            {/* Search Input */}
            <form onSubmit={handleSearch} className="position-relative d-none d-xl-flex align-items-center">
              <input className="form-control-theme pe-5 py-1 px-3" type="search" name="q" placeholder="Search..." style={{ height: '34px', width: '160px', fontSize: '0.82rem' }} />
              <button type="submit" className="btn position-absolute end-0 top-0 bottom-0 text-muted p-1" style={{ background: 'transparent', border: 'none' }}>
                🔍
              </button>
            </form>

            {/* Desktop Theme Switcher */}
            <button className="btn btn-link p-1 d-none d-lg-inline-block" onClick={toggleTheme} aria-label="Toggle dark mode" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* User Auth */}
            <div className="d-flex align-items-center gap-1">
              <Link to="/login" className="btn btn-outline-danger rounded-pill fw-semibold" style={{ fontSize: '0.78rem', padding: '5px 12px' }}>Login</Link>
              <Link to="/premium" className="btn btn-premium-gold rounded-pill d-flex align-items-center gap-1" style={{ fontSize: '0.78rem', padding: '5px 12px' }}>
                <span>👑</span> <span>Premium</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
