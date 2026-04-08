import React, { useState, useEffect } from 'react';
import { fetchPosts, triggerFetch } from './services/api';
import { useWebSocket } from './hooks/useWebSocket';
import SearchBar from './components/SearchBar';
import PostList from './components/PostList';
import './App.css';

function App() {
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);
  const [fetchMsg, setFetchMsg] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // UI State
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [viewMode, setViewMode] = useState(() => localStorage.getItem('viewMode') || 'grid');

  const { isConnected, searchResults, wsError, search } = useWebSocket();

  // Handle Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Handle View Mode persistence
  useEffect(() => {
    localStorage.setItem('viewMode', viewMode);
  }, [viewMode]);

  // Global Keyboard Shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Load posts from backend on mount
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPosts();
      setAllPosts(data.posts || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Trigger JSONPlaceholder → MongoDB fetch
  const handleFetchFromAPI = async () => {
    setFetching(true);
    setFetchMsg(null);
    setError(null);
    try {
      const res = await triggerFetch();
      setFetchMsg(`✅ Fetched ${res.data.fetched} posts (${res.data.upserted} new)`);
      await loadPosts(); // reload from DB
    } catch (err) {
      setError(err.message);
    } finally {
      setFetching(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    search(query);
  };

  // Decide which posts to display
  const isSearching = searchQuery.trim().length > 0;
  const displayedPosts = isSearching ? (searchResults ?? []) : allPosts;

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="app-header__inner">
          <a href="/" className="app-logo">
            <span className="app-logo__icon">⚡</span>
            <div>
              <h1 className="app-logo__title">PostStream</h1>
              <p className="app-logo__subtitle">Real-time post explorer</p>
            </div>
          </a>

          <div className="app-header__actions">
            {/* View Mode Toggle */}
            <button 
              className={`icon-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
              aria-label="Grid View"
            >
              ⊞
            </button>
            <button 
              className={`icon-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
              aria-label="List View"
            >
              ☰
            </button>

            {/* Theme Toggle */}
            <button 
              className="icon-btn" 
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <button
              id="fetch-posts-btn"
              className="btn btn--primary"
              onClick={handleFetchFromAPI}
              disabled={fetching}
            >
              {fetching ? (
                <><span className="btn-spinner" /> Fetching…</>
              ) : (
                '↓ Load Posts'
              )}
            </button>
          </div>
        </div>

        {/* Stats bar */}
        {allPosts.length > 0 && (
          <div className="app-stats">
            <span className="app-stat">
              <strong>{allPosts.length}</strong> posts in database
            </span>
            {isSearching && searchResults && (
              <span className="app-stat app-stat--accent">
                <strong>{searchResults.length}</strong> search results
              </span>
            )}
          </div>
        )}

        {/* Messages */}
        {fetchMsg && <div className="app-banner app-banner--success">{fetchMsg}</div>}
        {(error || wsError) && (
          <div className="app-banner app-banner--error">
            ⚠️ {error || wsError}
          </div>
        )}
      </header>

      {/* ── Main ── */}
      <main className="app-main">
        <div className="app-search-area">
          <SearchBar
            onSearch={handleSearch}
            isConnected={isConnected}
            resultCount={searchResults?.length ?? null}
            isSearching={isSearching}
          />
        </div>

        <PostList 
          posts={displayedPosts} 
          isSearching={isSearching} 
          isLoading={loading}
          viewMode={viewMode}
        />
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-brand">
            Built with <span>❤</span> by <strong>Abhinav Tiwary</strong>
          </div>
          
          <div className="footer-tech">
            <span>React</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>WebSocket</span>
          </div>

          <div className="footer-links">
            <a 
              href="https://github.com/abhiii9vvv/Task_YashPriyam" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-link"
            >
              GitHub Base
            </a>
            <a 
              href="https://www.linkedin.com/in/abhinav-tiwary-791a63302/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-link"
            >
              LinkedIn Profile
            </a>
          </div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} Internship Project. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
