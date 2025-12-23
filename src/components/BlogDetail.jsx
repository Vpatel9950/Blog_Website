import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BlogDetail = ({ getBlogById }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const blog = getBlogById(id);

  useEffect(() => {
    if (!blog) {
      navigate('/');
    }
  }, [blog, navigate]);

  if (!blog) {
    return null;
  }

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backButton}>
        ← Back to All Posts
      </button>
      
      <article style={styles.article}>
        <header style={styles.header}>
          <h1 style={styles.title}>{blog.title}</h1>
          <div style={styles.meta}>
            <div style={styles.authorInfo}>
              <span style={styles.authorLabel}>By</span>
              <span style={styles.authorName}>{blog.author}</span>
            </div>
            <div style={styles.dateInfo}>
              <span style={styles.dateLabel}>Published on</span>
              <span style={styles.date}>{blog.date}</span>
            </div>
          </div>
        </header>
        
        <div style={styles.content}>
          {blog.content.split('\n').map((paragraph, index) => (
            <p key={index} style={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        
        <footer style={styles.footer}>
          <div style={styles.tags}>
            <span style={styles.tag}>React</span>
            <span style={styles.tag}>Blog</span>
            <span style={styles.tag}>Web Development</span>
          </div>
        </footer>
      </article>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  backButton: {
    background: 'none',
    border: 'none',
    color: '#667eea',
    fontSize: '1rem',
    cursor: 'pointer',
    padding: '0.5rem 0',
    marginBottom: '2rem',
    fontWeight: '600',
    transition: 'color 0.3s ease'
  },
  article: {
    background: 'white',
    borderRadius: '10px',
    padding: '3rem',
    boxShadow: '0 3px 15px rgba(0, 0, 0, 0.1)'
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
    paddingBottom: '2rem',
    borderBottom: '2px solid #f0f0f0'
  },
  title: {
    color: '#333',
    fontSize: '2.5rem',
    marginBottom: '1rem',
    lineHeight: '1.2'
  },
  meta: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    color: '#666',
    fontSize: '1.1rem'
  },
  authorInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  dateInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  authorLabel: {
    fontWeight: '600'
  },
  dateLabel: {
    fontWeight: '600'
  },
  authorName: {
    color: '#667eea',
    fontWeight: '600'
  },
  content: {
    lineHeight: '1.8',
    color: '#444',
    fontSize: '1.1rem'
  },
  paragraph: {
    marginBottom: '1.5rem',
    textAlign: 'justify'
  },
  footer: {
    marginTop: '3rem',
    paddingTop: '2rem',
    borderTop: '2px solid #f0f0f0'
  },
  tags: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap'
  },
  tag: {
    backgroundColor: '#f0f0f0',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    color: '#666'
  }
};

export default BlogDetail;