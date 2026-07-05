require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
// Support JSON and URL-encoded form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger to help debug incoming input
app.use((req, res, next) => {
  try {
    console.log('--- Incoming Request ---');
    console.log('Method:', req.method, 'URL:', req.originalUrl);
    console.log('Headers:', JSON.stringify(req.headers));
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      console.log('Body:', JSON.stringify(req.body));
    }
    console.log('------------------------');
  } catch (e) {
    console.error('Logger error:', e);
  }
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (In-Memory Prototype Mode)`);
});
