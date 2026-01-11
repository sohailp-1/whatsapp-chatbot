const express = require('express');
const cors = require('cors');
const path = require('path');

const config = require('./config/env');
const { errorHandler, notFound } = require('./middleware/error');
const { validateChatRequest, rateLimitMiddleware } = require('./middleware/validation');
const chatController = require('./controllers/chatController');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files (if any)
app.use(express.static(path.join(__dirname, '../public')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Chatbot Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API Routes
app.post('/api/chat', rateLimitMiddleware, validateChatRequest, chatController.sendMessage);
app.get('/api/chat/:conversationId', chatController.getConversation);
app.delete('/api/chat/:conversationId', chatController.clearConversation);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;