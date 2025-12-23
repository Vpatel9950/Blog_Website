import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import Navbar from './components/Navbar';
import BlogList from './components/BlogList';
import BlogForm from './components/BlogForm';
import BlogDetail from './components/BlogDetail';
import SearchBar from './components/SearchBar';
import './App.css';

const initialBlogs = [
  {
    id: '1',
    title: 'Welcome to My Blog',
    content: 'This is the first post on my amazing blog website. Here I will share my thoughts and experiences with web development using React.',
    author: 'John Doe',
    date: '2024-01-15'
  },
  {
    id: '2',
    title: 'React Hooks Explained',
    content: 'React Hooks are functions that let you use state and other React features without writing a class. The most common hooks are useState and useEffect.',
    author: 'Jane Smith',
    date: '2024-01-20'
  },
  {
    id: '3',
    title: 'Building a Blog with React',
    content: 'In this tutorial, we will build a complete blog website using React, React Router, and Context API for state management.',
    author: 'Alex Johnson',
    date: '2024-01-25'
  }
];

function App() {
  const [blogs, setBlogs] = useState(() => {
    const savedBlogs = localStorage.getItem('blogs');
    return savedBlogs ? JSON.parse(savedBlogs) : initialBlogs;
  });

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = (blog) => {
    const newBlog = {
      ...blog,
      id: uuidv4(),
      date: new Date().toISOString().split('T')[0]
    };
    setBlogs([newBlog, ...blogs]);
  };

  const updateBlog = (id, updatedBlog) => {
    setBlogs(blogs.map(blog => blog.id === id ? { ...blog, ...updatedBlog } : blog));
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id));
  };

  const getBlogById = (id) => {
    return blogs.find(blog => blog.id === id);
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const HomePage = () => (
    <div className="homepage">
      <header className="hero">
        <h1>Welcome to React Blog</h1>
        <p>A place to share your thoughts and ideas with the world</p>
      </header>
      
      <main className="main-content">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <BlogList 
          blogs={filteredBlogs} 
          deleteBlog={deleteBlog}
          getBlogById={getBlogById}
        />
      </main>
      
      <footer className="page-footer">
        <p>Built with React • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );

  const CreateBlogPage = () => (
    <div className="create-page">
      <div className="page-header">
        <h1>Create New Blog Post</h1>
        <p>Fill in the form below to create your blog post</p>
      </div>
      
      <div className="page-content">
        <BlogForm 
          addBlog={addBlog} 
          updateBlog={updateBlog}
          getBlogById={getBlogById}
        />
      </div>
    </div>
  );

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateBlogPage />} />
          <Route path="/edit/:id" element={
            <div className="create-page">
              <div className="page-header">
                <h1>Edit Blog Post</h1>
                <p>Update your blog post below</p>
              </div>
              <div className="page-content">
                <BlogForm 
                  addBlog={addBlog} 
                  updateBlog={updateBlog}
                  getBlogById={getBlogById}
                />
              </div>
            </div>
          } />
          <Route path="/blog/:id" element={
            <BlogDetail getBlogById={getBlogById} />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;