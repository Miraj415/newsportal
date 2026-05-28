import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

// Since this is a simple static migration, we'll reuse the app.js logic partially or just load the static JS that does the DOM manipulation for now, but let's do it properly with simple pages.
import Home from './pages/Home.jsx';
import Article from './pages/Article.jsx';
import Bookmarks from './pages/Bookmarks.jsx';
import Login from './pages/Login.jsx';
import Premium from './pages/Premium.jsx';
import Category from './pages/Category.jsx';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('chronicle_theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('chronicle_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main id="main-content" className="container py-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/:id" element={<Article />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/login" element={<Login />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/:categoryName" element={<Category />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
