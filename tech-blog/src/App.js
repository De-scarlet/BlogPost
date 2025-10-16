import React, { useState, useEffect } from 'react';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#111827',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#111827',
      color: 'white',
      padding: '20px'
    }}>
      <header style={{ 
        borderBottom: '1px solid #1f2937',
        padding: '20px 0',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>The Iron Blog</h1>
      </header>
      
      <main>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Latest Posts</h2>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {posts.map(post => (
            <div 
              key={post.id} 
              style={{ 
                backgroundColor: '#1f2937',
                padding: '20px',
                borderRadius: '8px'
              }}
            >
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                style={{ 
                  width: '100%', 
                  height: '150px', 
                  objectFit: 'cover',
                  borderRadius: '4px',
                  marginBottom: '10px'
                }} 
              />
              <div style={{ color: '#60a5fa', fontSize: '0.875rem', fontWeight: 'bold' }}>
                {post.category}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '10px 0' }}>
                {post.title}
              </h3>
              <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
                {post.excerpt}
              </p>
              <div style={{ 
                color: '#6b7280', 
                fontSize: '0.75rem',
                marginTop: '15px'
              }}>
                {post.author} • {post.date}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
