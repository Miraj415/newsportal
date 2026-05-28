import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

// Helper component for News Card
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

const Home = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const searchQuery = searchParams.get('q');
  
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    // Relying on global window.mockArticles loaded from newsData.js
    if (window.mockArticles) {
      setArticles(window.mockArticles);
    }
  }, []);

  if (articles.length === 0) return <div>Loading...</div>;

  const breakingArticles = articles.slice(0, 4);

  // If filtering
  if (categoryFilter || searchQuery) {
    let filteredList = articles;
    if (categoryFilter) {
      filteredList = articles.filter(art => art.category.toLowerCase() === categoryFilter.toLowerCase());
    } else if (searchQuery) {
      filteredList = articles.filter(art => 
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return (
      <div id="filter-header-section" className="mb-4">
        <h2 id="filter-title" className="section-title text-dark-theme">
          {categoryFilter ? `Category: ${categoryFilter}` : `Search Results: "${searchQuery}"`}
        </h2>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <span className="text-muted" id="filter-count">Showing {filteredList.length} articles</span>
        </div>
        <div className="row" id="filtered-news-grid">
          {filteredList.map(art => <NewsCard key={art.id} article={art} />)}
        </div>
      </div>
    );
  }

  // Normal Homepage
  const heroArticles = articles.filter(art => !art.isPremium).slice(0, 3);
  const politicsArticles = articles.filter(art => art.category === 'Politics');
  const largePolitics = politicsArticles[0];
  const sidePolitics = politicsArticles.slice(1, 4);
  const sportsArticles = articles.filter(art => art.category === 'Sports').slice(0, 3);
  const scienceArticles = articles.filter(art => art.category === 'Science & Tech').slice(0, 3);
  const editorialArticles = articles.filter(art => ['Movies', 'Health', 'Business', 'Lifestyle', 'Education', 'Fiction & Culture'].includes(art.category)).slice(0, 3);
  const trendingArticles = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <>
      <div className="ticker-wrap w-100 border-bottom mb-4" style={{ borderColor: 'var(--border-color) !important' }}>
        <div className="ticker" id="breaking-ticker">
          {breakingArticles.map(art => (
            <Link key={art.id} to={`/article/${art.id}`} className="ticker__item text-decoration-none">
              🔥 BREAKING: {art.title}
            </Link>
          ))}
        </div>
      </div>

      <div id="homepage-dashboard" className="row g-4">
        {/* Left Column: Sliders & Main Category Blocks */}
        <div className="col-12 col-lg-8">
          
          {/* Hero Slider (Static Layout using Flex instead of Carousel for simplicity) */}
          <div className="row g-3 mb-5">
            <div className="col-12">
              <div className="position-relative overflow-hidden rounded-3">
                <img src={heroArticles[0].image} className="w-100 object-fit-cover" style={{height:'400px'}} alt={heroArticles[0].title} />
                <div className="carousel-overlay position-absolute bottom-0 start-0 w-100 p-4" style={{background: 'linear-gradient(transparent, rgba(0,0,0,0.8))'}}>
                  <span className={`badge mb-2 cat-${heroArticles[0].category.toLowerCase()}`}>{heroArticles[0].category}</span>
                  <h2 className="fs-3 fw-bold mb-2">
                    <Link to={`/article/${heroArticles[0].id}`} className="text-white text-decoration-none hover-text-danger">{heroArticles[0].title}</Link>
                  </h2>
                  <p className="d-none d-md-block text-white-50 fs-6">{heroArticles[0].summary}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Politics Block */}
          <div className="mb-5">
            <h2 className="section-title text-dark-theme">Politics</h2>
            {largePolitics && (
              <div className="row g-4" id="politics-block">
                {/* Large Card (left) */}
                <div className="col-12 col-md-7">
                  <article className="news-card-hover" style={{ height: '100%' }}>
                    <div className="zoom-img-container position-relative">
                      <img src={largePolitics.image} alt={largePolitics.title} className="img-fluid" />
                      <span className={`position-absolute top-0 start-0 m-3 badge shadow-sm cat-${largePolitics.category.toLowerCase()}`}>
                        {largePolitics.category}
                      </span>
                    </div>
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <span className="text-muted small mb-2">{largePolitics.date} • ⏱️ {largePolitics.readTime}</span>
                      <h3 className="fs-4 fw-bold mb-3">
                        <Link to={`/article/${largePolitics.id}`} className="hover-text-danger text-dark-theme">{largePolitics.title}</Link>
                      </h3>
                      <p className="text-muted mb-4 flex-grow-1">{largePolitics.summary}</p>
                      <div className="d-flex align-items-center justify-content-between pt-2 border-top" style={{ borderColor: 'var(--border-color) !important' }}>
                        <span className="small text-muted">By <strong>{largePolitics.author}</strong></span>
                      </div>
                    </div>
                  </article>
                </div>

                {/* Small List (right) */}
                <div className="col-12 col-md-5 d-flex flex-column gap-3">
                  {sidePolitics.map(art => (
                    <div key={art.id} className="d-flex gap-3 py-2 border-bottom last-border-none" style={{ borderColor: 'var(--border-color) !important' }}>
                      <img src={art.image} alt={art.title} className="rounded-2" style={{ width: '90px', height: '75px', objectFit: 'cover' }} />
                      <div>
                        <span className="text-muted" style={{ fontSize: '0.68rem' }}>{art.date}</span>
                        <h4 className="fs-6 fw-bold mb-1" style={{ lineHeight: 1.3 }}>
                          <Link to={`/article/${art.id}`} className="hover-text-danger text-dark-theme line-clamp-2">{art.title}</Link>
                        </h4>
                        <span className="text-muted small">⏱️ {art.readTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sports vs Science Block */}
          <div className="mb-5">
            <div className="row">
              <div className="col-12 col-md-6 mb-4 mb-md-0">
                <h2 className="section-title text-dark-theme">Sports</h2>
                <div className="d-flex flex-column gap-3" id="sports-block">
                  {sportsArticles.map((art, index) => (
                    <div key={art.id} className={`d-flex gap-3 align-items-start py-3 ${index < sportsArticles.length - 1 ? 'border-bottom' : ''}`} style={{ borderColor: 'var(--border-color) !important' }}>
                      <img src={art.image} alt={art.title} className="rounded-2" style={{ width: '110px', height: '85px', objectFit: 'cover' }} />
                      <div>
                        <span className="text-danger fw-bold" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>{art.tag || 'Updates'}</span>
                        <h4 className="fs-6 fw-bold mb-1 mt-1" style={{ lineHeight: 1.4 }}>
                          <Link to={`/article/${art.id}`} className="hover-text-danger text-dark-theme line-clamp-2">{art.title}</Link>
                        </h4>
                        <span className="text-muted" style={{ fontSize: '0.72rem' }}>{art.date} • {art.readTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="section-title text-dark-theme">Science & Tech</h2>
                <div className="d-flex flex-column gap-3" id="science-block">
                  {scienceArticles.map((art, index) => (
                    <div key={art.id} className={`d-flex gap-3 align-items-start py-3 ${index < scienceArticles.length - 1 ? 'border-bottom' : ''}`} style={{ borderColor: 'var(--border-color) !important' }}>
                      <img src={art.image} alt={art.title} className="rounded-2" style={{ width: '110px', height: '85px', objectFit: 'cover' }} />
                      <div>
                        <span className="text-primary fw-bold" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>{art.tag || 'Tech Watch'}</span>
                        <h4 className="fs-6 fw-bold mb-1 mt-1" style={{ lineHeight: 1.4 }}>
                          <Link to={`/article/${art.id}`} className="hover-text-danger text-dark-theme line-clamp-2">{art.title}</Link>
                        </h4>
                        <span className="text-muted" style={{ fontSize: '0.72rem' }}>{art.date} • {art.readTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Block */}
          <div className="mb-4">
            <h2 className="section-title text-dark-theme">Editorial Stories</h2>
            <div className="row" id="editorial-grid">
              {editorialArticles.map(art => <NewsCard key={art.id} article={art} />)}
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Widgets */}
        <div className="col-12 col-lg-4">
          <div className="sticky-sidebar d-flex flex-column gap-4">
            
            {/* Trending Widget */}
            <div className="card border-0 shadow-sm p-4 rounded-3">
              <h3 className="fs-5 fw-bold mb-4 pb-2 border-bottom d-flex align-items-center gap-2 text-dark-theme" style={{ borderColor: 'var(--border-color) !important' }}>
                <span className="bg-danger text-white px-2 py-1 rounded fs-6">🔥</span> Trending Now
              </h3>
              <div className="d-flex flex-column gap-3">
                {trendingArticles.map((art, index) => (
                  <div key={art.id} className="d-flex gap-3 align-items-start py-2 border-bottom last-border-none" style={{ borderColor: 'var(--border-color) !important' }}>
                    <span className="display-font fs-3 fw-bold text-danger opacity-75" style={{ lineHeight: 1 }}>0{index + 1}</span>
                    <div>
                      <span className="badge bg-secondary-theme text-muted mb-1" style={{ fontSize: '0.65rem' }}>{art.category}</span>
                      <h4 className="fs-6 fw-semibold mb-1 line-clamp-2" style={{ lineHeight: 1.4 }}>
                        <Link to={`/article/${art.id}`} className="hover-text-danger text-dark-theme">{art.title}</Link>
                      </h4>
                      <span className="text-muted" style={{ fontSize: '0.7rem' }}>{art.views.toLocaleString()} views</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Scores Widget */}
            <div className="card border-0 shadow-sm p-4 rounded-3 text-white" style={{ background: 'linear-gradient(135deg, #1f1f2e, #0f0f15)' }}>
              <h3 className="fs-5 fw-bold mb-3 pb-2 border-bottom border-secondary d-flex align-items-center justify-content-between">
                <span className="d-flex align-items-center gap-2">
                  <span className="bg-success text-white px-2 py-1 rounded fs-6">⚽</span> Live Scores
                </span>
                <span className="badge bg-danger pulse-dot py-1 px-2" style={{ fontSize: '0.6rem' }}>LIVE</span>
              </h3>
              
              <div className="d-flex flex-column gap-3">
                <div className="match-card">
                  <div className="match-meta">
                    <span>Champions League • Group Stage</span>
                    <span className="text-success fw-bold">84'</span>
                  </div>
                  <div className="match-team-row">
                    <span className="match-team-name">Munich FC</span>
                    <span className="match-score winning">2</span>
                  </div>
                  <div className="match-team-row">
                    <span className="match-team-name text-white-50">London Blues</span>
                    <span className="match-score text-white-50">1</span>
                  </div>
                </div>

                <div className="match-card">
                  <div className="match-meta">
                    <span>National League • Final</span>
                    <span className="badge bg-secondary match-time-ft">FT</span>
                  </div>
                  <div className="match-team-row">
                    <span className="match-team-name">Nepal</span>
                    <span className="match-score winning">2</span>
                  </div>
                  <div className="match-team-row">
                    <span className="match-team-name">China</span>
                    <span className="match-score">1</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Follow Us Widget */}
            <div className="card border-0 shadow-sm p-4 rounded-3">
              <h3 className="fs-5 fw-bold mb-4 pb-2 border-bottom text-dark-theme" style={{ borderColor: 'var(--border-color) !important' }}>Follow Us</h3>
              <div className="row g-2">
                <div className="col-6"><a href="#" className="social-follow-btn"><span>🐦</span> <span className="small fw-semibold">Twitter</span></a></div>
                <div className="col-6"><a href="#" className="social-follow-btn"><span>📘</span> <span className="small fw-semibold">Facebook</span></a></div>
                <div className="col-6"><a href="#" className="social-follow-btn"><span>📺</span> <span className="small fw-semibold">YouTube</span></a></div>
                <div className="col-6"><a href="#" className="social-follow-btn"><span>📸</span> <span className="small fw-semibold">Instagram</span></a></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
