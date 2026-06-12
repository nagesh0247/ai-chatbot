require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const chatRoutes = require('./routes/chatRoutes');
const errorHandler = require('./middleware/errorHandler');

// 1. Startup Environment Variable Validation
const requiredEnv = ['MONGODB_URI', 'GEMINI_API_KEY'];
const missingEnv = requiredEnv.filter((envVar) => !process.env[envVar]);

if (missingEnv.length > 0) {
  console.warn('================================================================');
  console.warn(`⚠️  STARTUP WARNING: Missing environment variables: ${missingEnv.join(', ')}`);
  console.warn('Make sure to configure them in your backend .env file for full AI capabilities.');
  console.warn('================================================================');
}

// Initialize database connection
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // For development, allow any origin. In production, configure specifically.
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/api', chatRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({
    message: 'AI-Powered Student Career Advisor API Server is running.',
    endpoints: {
      sendMessage: 'POST /api/chat { "message": "your query" }',
      getHistory: 'GET /api/history',
      clearHistory: 'DELETE /api/history',
      health: 'GET /api/health'
    }
  });
});

// 404 Route handler
app.use((req, res, next) => {
  res.status(404);
  const error = new Error(`Not Found - ${req.originalUrl}`);
  next(error);
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
