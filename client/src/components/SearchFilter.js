import React from 'react';

function SearchFilter({ searchTerm, onSearchChange, filterBy, onFilterChange }) {
  return (
    <div className="search-filter">
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search notes by title or content..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      
      <div className="filter-buttons">
        <button 
          className={filterBy === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          📁 All Notes
        </button>
        <button 
          className={filterBy === 'mine' ? 'active' : ''}
          onClick={() => onFilterChange('mine')}
        >
          📝 My Notes
        </button>
        <button 
          className={filterBy === 'others' ? 'active' : ''}
          onClick={() => onFilterChange('others')}
        >
          👥 Others' Notes
        </button>
      </div>
    </div>
  );
}

export default SearchFilter;