import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, searchIndex, onSelectResult }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim() === ''
    ? searchIndex
    : searchIndex.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.snippet.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="search-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-header">
          <Search size={18} className="search-modal-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-modal-input"
            placeholder="Search projects, skills, biography, architecture..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="modal-close-btn" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        <div className="search-modal-body">
          <div className="search-category-pill-group">
            <span className="search-hint">Quick suggestions:</span>
            {['React', 'Architecture', 'AI', 'Projects', 'Contact'].map((cat) => (
              <button
                key={cat}
                className="search-chip"
                onClick={() => setQuery(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-results-list">
            {filtered.length === 0 ? (
              <div className="search-empty-state">
                No matching results found for "{query}".
              </div>
            ) : (
              filtered.map((item, idx) => (
                <div
                  key={idx}
                  className="search-result-item"
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                >
                  <div className="search-result-meta">
                    <span className="result-category">{item.category}</span>
                    <span className="result-title">{item.title}</span>
                  </div>
                  <p className="result-snippet">{item.snippet}</p>
                  <ArrowUpRight size={14} className="result-arrow" />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="search-modal-footer">
          <span>Press <kbd>ESC</kbd> to exit</span>
          <span>Sanjay N V — Portfolio Index</span>
        </div>
      </div>
    </div>
  );
}
