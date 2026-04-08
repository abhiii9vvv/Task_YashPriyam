import React, { useRef } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, isConnected, resultCount, isSearching }) => {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    onSearch(e.target.value);
  };

  const handleClear = () => {
    if (inputRef.current) inputRef.current.value = '';
    onSearch('');
  };

  return (
    <div className="search-wrapper">
      <div className={`search-bar ${!isConnected ? 'search-bar--offline' : ''}`}>
        <span className="search-bar__icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>

        <input
          ref={inputRef}
          id="search-input"
          type="text"
          className="search-bar__input"
          placeholder="Search posts by title or content..."
          onChange={handleChange}
          autoComplete="off"
          aria-label="Search posts"
        />

        <div className="search-shortcut">
          <kbd>Ctrl</kbd> + <kbd>K</kbd>
        </div>

        <button
          className="search-bar__clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          ✕
        </button>
      </div>

      <div className="search-bar__status">
        <span className={`ws-indicator ${isConnected ? 'ws-indicator--on' : 'ws-indicator--off'}`}>
          <span className="ws-dot" />
          {isConnected ? 'Live search active' : 'Reconnecting…'}
        </span>
        {isSearching && resultCount !== null && (
          <span className="search-count">{resultCount} result{resultCount !== 1 ? 's' : ''}</span>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
