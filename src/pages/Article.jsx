import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const Article = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    if (window.mockArticles) {
      const found = window.mockArticles.find(a => a.id === parseInt(id));
      setArticle(found);
    }
  }, [id]);

  if (!article) return <div className="text-center py-5">Loading article...</div>;

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-8">
        <article className="bg-card rounded-3 shadow-sm overflow-hidden" style={{ backgroundColor: 'var(--bg-card)' }}>
          <img src={article.image} alt={article.title} className="w-100" style={{ height: '400px', objectFit: 'cover' }} />
          <div className="p-4 p-md-5">
            <span className={`badge mb-3 cat-${article.category.toLowerCase().replace(/ & /g, '-and-').replace(/ /g, '-')}`}>
              {article.category}
            </span>
            <h1 className="fw-bold mb-3 text-dark-theme">{article.title}</h1>
            <div className="d-flex align-items-center gap-3 text-muted small mb-4 pb-4 border-bottom" style={{ borderColor: 'var(--border-color) !important' }}>
              <div>By <strong className="text-dark-theme">{article.author}</strong></div>
              <div>{article.date}</div>
              <div>⏱️ {article.readTime}</div>
            </div>
            <div className="article-content text-dark-theme" style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              <p className="lead fw-normal mb-4">{article.summary}</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim.</p>
              <p>Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio.</p>
            </div>
          </div>
        </article>
      </div>
      <div className="col-12 col-lg-4">
        <div className="sticky-sidebar">
          <div className="card border-0 shadow-sm p-4 rounded-3 text-center mb-4">
            <h3 className="fs-5 fw-bold mb-2 text-dark-theme">Share This Article</h3>
            <div className="d-flex gap-2 justify-content-center mt-3">
              <button className="btn btn-outline-secondary">Twitter</button>
              <button className="btn btn-outline-secondary">Facebook</button>
            </div>
          </div>
          <Link to="/" className="btn btn-outline-danger w-100">&larr; Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default Article;
