import React from 'react';
import { useNavigate } from 'react-router-dom';

const BlogList = ({ blogs, deleteBlog, getBlogById }) => {
  const navigate = useNavigate();

  const handleReadMore = (id) => {
    navigate(`/blog/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  if (blogs.length === 0) {
    return (
      <div style={styles.noBlogs}>
        <h3>No blog posts found</h3>
        <p>Start by creating your first blog post!</p>
      </div>
    );
  }

  return (
    <div style={styles.blogList}>
      {blogs.map((blog) => (
        <div key={blog.id} style={styles.blogCard}>
          <div style={styles.blogHeader}>
            <h3 style={styles.blogTitle}>{blog.title}</h3>
            <div style={styles.blogMeta}>
              <span style={styles.blogAuthor}>By {blog.author}</span>
              <span style={styles.blogDate}>• {blog.date}</span>
            </div>
          </div>
          
          <div style={styles.blogContent}>
            <p>{blog.content.substring(0, 100)}...</p>
          </div>
          
          <div style={styles.blogActions}>
            <button 
              onClick={() => handleReadMore(blog.id)} 
              style={styles.btnPrimary}
            >
              Read More
            </button>
            <div style={styles.actionButtons}>
              <button 
                onClick={() => handleEdit(blog.id)} 
                style={styles.btnSecondary}
              >
                Edit
              </button>
              <button 
                onClick={() => deleteBlog(blog.id)} 
                style={styles.btnDanger}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  blogList: {
    display: 'grid',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  blogCard: {
    background: 'white',
    borderRadius: '10px',
    padding: '2rem',
    boxShadow: '0 3px 15px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    borderLeft: '5px solid #667eea'
  },
  blogHeader: {
    marginBottom: '1rem'
  },
  blogTitle: {
    color: '#333',
    fontSize: '1.5rem',
    margin: '0 0 0.5rem 0'
  },
  blogMeta: {
    display: 'flex',
    gap: '1rem',
    color: '#666',
    fontSize: '0.9rem'
  },
  blogAuthor: {
    fontWeight: '600'
  },
  blogContent: {
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '1.5rem'
  },
  blogActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem'
  },
  actionButtons: {
    display: 'flex',
    gap: '0.5rem'
  },
  btnPrimary: {
    padding: '0.5rem 1.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  btnSecondary: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  btnDanger: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  noBlogs: {
    textAlign: 'center',
    padding: '3rem',
    color: '#666'
  }
};

export default BlogList;