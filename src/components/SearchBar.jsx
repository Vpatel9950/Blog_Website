import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div style={styles.searchBar}>
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search posts by title, author, or content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
        <span style={styles.searchIcon}>🔍</span>
      </div>
    </div>
  );
};

const styles = {
  searchBar: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 1rem'
  },
  searchContainer: {
    position: 'relative'
  },
  searchInput: {
    width: '100%',
    padding: '1rem 1rem 1rem 3rem',
    fontSize: '1.1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '50px',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)'
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#667eea',
    fontSize: '1.2rem'
  }
};

export default SearchBar;