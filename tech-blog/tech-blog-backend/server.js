const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Enable CORS for all routes with specific options
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Mock data (same as before)
const mockPosts = [
  // ... (keep the same mock data)
];

// API endpoint to get all posts
app.get('/api/posts', (req, res) => {
  res.json(mockPosts);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
