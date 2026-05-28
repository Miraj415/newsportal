import React from 'react';
import { Link } from 'react-router-dom';

const Bookmarks = () => {
  return (
    <div className="py-4">
      <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-4" style={{ borderColor: 'var(--border-color) !important' }}>
        <h1 className="fs-3 fw-bold text-dark-theme m-0">
          <span className="text-danger me-2">🔖</span> My Bookmarks
        </h1>
      </div>
      <div className="text-center py-5">
        <h3 className="text-muted">Bookmarks coming soon!</h3>
        <Link to="/" className="btn btn-outline-danger mt-3">Return Home</Link>
      </div>
    </div>
  );
};

export default Bookmarks;
