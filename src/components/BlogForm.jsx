import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const BlogForm = ({ addBlog, updateBlog, getBlogById }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const isEditMode = Boolean(id);
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: ''
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode) {
      const blog = getBlogById(id);
      if (blog) {
        setFormData({
          title: blog.title,
          content: blog.content,
          author: blog.author
        });
      }
    }
  }, [id, isEditMode, getBlogById]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.length < 10) {
      newErrors.content = 'Content must be at least 10 characters';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Author name is required';
    } else if (formData.author.length < 2) {
      newErrors.author = 'Author name must be at least 2 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    if (isEditMode) {
      updateBlog(id, formData);
    } else {
      addBlog(formData);
    }
    
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>{isEditMode ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>
        <p>{isEditMode ? 'Update your blog post' : 'Share your thoughts with the world!'}</p>
      </div>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="title" style={styles.label}>Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter blog title"
            style={{
              ...styles.input,
              ...(errors.title && styles.inputError)
            }}
          />
          {errors.title && <span style={styles.error}>{errors.title}</span>}
        </div>
        
        <div style={styles.formGroup}>
          <label htmlFor="author" style={styles.label}>Author Name *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter your name"
            style={{
              ...styles.input,
              ...(errors.author && styles.inputError)
            }}
          />
          {errors.author && <span style={styles.error}>{errors.author}</span>}
        </div>
        
        <div style={styles.formGroup}>
          <label htmlFor="content" style={styles.label}>Content *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your blog content here..."
            rows="8"
            style={{
              ...styles.textarea,
              ...(errors.content && styles.inputError)
            }}
          />
          {errors.content && <span style={styles.error}>{errors.content}</span>}
          <div style={styles.charCount}>
            {formData.content.length} characters
          </div>
        </div>
        
        <div style={styles.actions}>
          <button type="button" onClick={handleCancel} style={styles.btnCancel}>
            Cancel
          </button>
          <button type="submit" style={styles.btnSubmit}>
            {isEditMode ? 'Update Post' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 1rem'
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem'
  },
  form: {
    background: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 3px 15px rgba(0, 0, 0, 0.1)'
  },
  formGroup: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '600',
    color: '#333'
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: '2px solid #e0e0e0',
    borderRadius: '4px',
    fontSize: '1rem',
    transition: 'border-color 0.3s ease'
  },
  textarea: {
    width: '100%',
    padding: '0.75rem',
    border: '2px solid #e0e0e0',
    borderRadius: '4px',
    fontSize: '1rem',
    transition: 'border-color 0.3s ease',
    fontFamily: 'inherit'
  },
  inputError: {
    borderColor: '#f44336'
  },
  error: {
    color: '#f44336',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
    display: 'block'
  },
  charCount: {
    textAlign: 'right',
    fontSize: '0.875rem',
    color: '#666',
    marginTop: '0.25rem'
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '1rem',
    marginTop: '2rem'
  },
  btnCancel: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#f5f5f5',
    color: '#333',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  btnSubmit: {
    padding: '0.5rem 1.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  }
};

export default BlogForm;