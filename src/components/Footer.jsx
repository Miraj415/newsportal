import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const primaryCategories = [
    { name: "Politics", path: "/politics" },
    { name: "Sports", path: "/sports" },
    { name: "Science & Tech", path: "/science-tech" },
    { name: "Business", path: "/business" },
    { name: "International", path: "/international" },
    { name: "Government", path: "/government" },
  ];

  const secondaryCategories = [
    { name: "Entertainment", path: "/entertainment" },
    { name: "Movies", path: "/movies" },
    { name: "Health", path: "/health" },
    { name: "Lifestyle", path: "/lifestyle" },
    { name: "Education", path: "/education" },
    { name: "Fiction & Culture", path: "/fiction-culture" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const statusDiv = document.getElementById('newsletter-status');
    const input = document.getElementById('newsletter-email');
    if (statusDiv && input) {
      statusDiv.innerHTML = '🎉 Thank you! Check your inbox to confirm.';
      statusDiv.classList.remove('d-none');
      input.value = '';
      setTimeout(() => statusDiv.classList.add('d-none'), 5000);
    }
  };

  return (
    <footer className="border-top pt-5 pb-4 mt-5 animate fade-in" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color) !important' }}>
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Company branding */}
          <div className="col-12 col-lg-4">
            <Link className="footer-brand-link text-decoration-none" to="/">
              <span className="bg-danger text-white px-3 py-2 rounded-3 me-2 fw-bold fs-4 d-inline-block shadow-sm">
                CHRONICLE
              </span>
              <span className="fw-bold fs-4 text-decoration-none" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
                PORTAL
              </span>
            </Link>
            <p className="small mb-4 mt-3" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Chronicle Portal is a premium news platform delivering breaking reports, deep analysis, and international editorial viewpoints. We maintain high journalistic standards and support reader engagement.
            </p>
            {/* Social Icons - theme aware */}
            <div className="d-flex align-items-center gap-3">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover-text-danger" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', textDecoration: 'none' }}>🐦</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover-text-danger" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', textDecoration: 'none' }}>📘</a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover-text-danger" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', textDecoration: 'none' }}>📺</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover-text-danger" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', textDecoration: 'none' }}>📸</a>
            </div>
          </div>

          {/* Categories 1 */}
          <div className="col-6 col-md-3 col-lg-2">
            <h5 className="fs-6 fw-bold mb-3 text-uppercase" style={{ color: 'var(--text-primary)', letterSpacing: '0.06em' }}>News Categories</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {primaryCategories.map((cat, i) => (
                <li key={i}>
                  <Link to={cat.path} className="text-decoration-none hover-text-danger" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories 2 */}
          <div className="col-6 col-md-3 col-lg-2">
            <h5 className="fs-6 fw-bold mb-3 text-uppercase" style={{ color: 'var(--text-primary)', letterSpacing: '0.06em' }}>More Sections</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {secondaryCategories.map((cat, i) => (
                <li key={i}>
                  <Link to={cat.path} className="text-decoration-none hover-text-danger" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-6 col-lg-4">
            <h5 className="fs-6 fw-bold mb-3 text-uppercase" style={{ color: 'var(--text-primary)', letterSpacing: '0.06em' }}>Newsletter</h5>
            <p className="small mb-3" style={{ color: 'var(--text-secondary)' }}>
              Join our weekly bulletin containing featured summaries, longform edits, and premium articles.
            </p>
            <form id="footer-newsletter-form" className="input-group mb-3" onSubmit={handleSubmit}>
              <input type="email" className="form-control" id="newsletter-email" placeholder="Enter email..." aria-label="Enter email for newsletter" required style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)', borderTopRightRadius: 0, borderBottomRightRadius: 0, fontSize: '0.85rem' }} />
              <button className="btn btn-danger fw-semibold" type="submit" style={{ borderTopRightRadius: '8px', borderBottomRightRadius: '8px', fontSize: '0.85rem' }}>
                Join
              </button>
            </form>
            <div id="newsletter-status" className="alert alert-success py-1 px-2 border-0 d-none" style={{ fontSize: '0.78rem' }}></div>
            <div className="d-flex align-items-center gap-1 small" style={{ color: 'var(--text-muted)' }}>
              🌎 <span>International Edition: English</span>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="border-top pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small" style={{ borderColor: 'var(--border-color) !important' }}>
          <div className="text-center text-md-start" style={{ color: 'var(--text-muted)' }}>
            &copy; {currentYear} Chronicle Portal. All rights reserved.
          </div>
          <div className="d-flex flex-wrap justify-content-center gap-3" style={{ color: 'var(--text-muted)' }}>
            <a href="#" className="text-decoration-none hover-text-danger" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
            <span>•</span>
            <a href="#" className="text-decoration-none hover-text-danger" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
            <span>•</span>
            <a href="#" className="text-decoration-none hover-text-danger" style={{ color: 'var(--text-muted)' }}>Cookie Preferences</a>
            <span>•</span>
            <a href="#" className="text-decoration-none hover-text-danger" style={{ color: 'var(--text-muted)' }}>Accessibility Statement</a>
          </div>
          <div className="text-center text-md-end" style={{ color: 'var(--text-muted)' }}>
            Made with ❤️ for Journalism.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
