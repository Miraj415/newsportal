import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const NewsCard = ({ article }) => {
  return (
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
};

const Category = () => {
  const { categoryName } = useParams();
  const [articles, setArticles] = useState([]);
  
  // Convert URL friendly param back to Category Name
  // e.g. "science-tech" -> "Science & Tech", "politics" -> "Politics"
  const formattedCategoryMap = {
    'politics': 'Politics',
    'sports': 'Sports',
    'science-tech': 'Science & Tech',
    'business': 'Business',
    'international': 'International',
    'government': 'Government',
    'entertainment': 'Entertainment',
    'movies': 'Movies',
    'health': 'Health',
    'lifestyle': 'Lifestyle',
    'education': 'Education',
    'fiction-culture': 'Fiction & Culture',
  };

  const actualCategory = formattedCategoryMap[categoryName.toLowerCase()] || categoryName;

  useEffect(() => {
    if (window.mockArticles) {
      setArticles(window.mockArticles.filter(art => art.category.toLowerCase() === actualCategory.toLowerCase()));
    }
  }, [actualCategory]);

  return (
    <div id="filter-header-section" className="mb-4">
      <h2 id="filter-title" className="section-title text-dark-theme text-capitalize">
        Category: {actualCategory}
      </h2>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <span className="text-muted" id="filter-count">Showing {articles.length} articles</span>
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

export default Category;
