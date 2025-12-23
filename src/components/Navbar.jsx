import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          <span style={styles.brandIcon}>✍️</span>
          React Blog
        </Link>
        
        <div style={styles.menu}>
          <Link 
            to="/" 
            style={{
              ...styles.link,
              ...(location.pathname === '/' && styles.activeLink)
            }}
          >
            Home
          </Link>
          <Link 
            to="/create" 
            style={{
              ...styles.link,
              ...(location.pathname === '/create' && styles.activeLink)
            }}
          >
            Create Post
          </Link>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '1rem 0',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  brand: {
    color: 'white',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  brandIcon: {
    fontSize: '2rem'
  },
  menu: {
    display: 'flex',
    gap: '2rem'
  },
  link: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'all 0.3s ease'
  },
  activeLink: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white'
  }
};

export default Navbar;