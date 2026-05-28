import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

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

const NewsCard = ({ article }) => (
  <div className="col-12 col-md-6 col-lg-4 mb-4">
    <article className="news-card-hover">
      <div className="zoom-img-container position-relative">
        <img src={article.image} alt={article.title} className="img-fluid" loading="lazy" />
        <span className={`position-absolute top-0 start-0 m-3 badge shadow-sm cat-${article.category.toLowerCase().replace(/ & /g, '-and-').replace(/ /g, '-')}`} style={{ fontSize: '0.72rem', borderRadius: '4px', fontWeight: 600 }}>
          {article.category}
        </span>
        {article.isPremium && (
          <span className="position-absolute top-0 end-0 m-3 premium-tag">👑 Premium</span>
        )}
      </div>
      <div className="p-3 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="text-muted" style={{ fontSize: '0.72rem' }}>{article.date}</span>
          <span className="text-muted" style={{ fontSize: '0.72rem' }}>⏱️ {article.readTime}</span>
        </div>
        <h4 className="fs-6 fw-bold mb-2 line-clamp-2" style={{ lineHeight: 1.4 }}>
          <Link to={`/article/${article.id}`} className="hover-text-danger text-dark-theme">{article.title}</Link>
        </h4>
        <p className="text-muted small line-clamp-3 mb-3 flex-grow-1">{article.summary}</p>
        <div className="d-flex align-items-center justify-content-between border-top pt-2 mt-auto" style={{ borderColor: 'var(--border-color) !important' }}>
          <span className="text-muted" style={{ fontSize: '0.72rem' }}>By <strong>{article.author}</strong></span>
          <button className="btn btn-link p-0 text-decoration-none bookmark-toggle-btn" style={{ color: 'var(--text-primary)' }}>
            🏷️
          </button>
        </div>
      </div>
    </article>
  </div>
);

const International = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    if (window.mockArticles) {
      setArticles(window.mockArticles.filter(art => art.category === 'International'));
    }
  }, []);

  return (
    <div className="mb-4">
      <h2 className="section-title text-dark-theme">Category: International</h2>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <span className="text-muted">Showing {articles.length} articles</span>
      </div>
      {articles.length > 0 ? (
        <div className="row" id="filtered-news-grid">
          {articles.map(art => <NewsCard key={art.id} article={art} />)}
        </div>
      ) : (
        <div className="text-center py-5">
          <h4 className="text-muted">No articles found in this category.</h4>
        </div>
      )}
    </div>
  );
};

export default International;
