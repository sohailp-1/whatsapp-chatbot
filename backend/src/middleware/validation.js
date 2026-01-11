const { errorHandler } = require('./error');

// Request validation middleware
const validateChatRequest = (req, res, next) => {
  const { message, conversationId } = req.body;

  // Validate message
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Message is required and must be a non-empty string'
    });
  }

  // Validate message length
  if (message.length > 2000) {
    return res.status(400).json({
      success: false,
      error: 'Message too long (max 2000 characters)'
    });
  }

  // Validate conversationId if provided
  if (conversationId && typeof conversationId !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'ConversationId must be a string if provided'
    });
  }

  // Sanitize message
  req.body.message = message.trim();

  next();
};

// Rate limiting middleware (basic implementation)
const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 60; // 60 requests per minute

const rateLimitMiddleware = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  if (!rateLimit.has(ip)) {
    rateLimit.set(ip, []);
  }

  const requests = rateLimit.get(ip);
  const validRequests = requests.filter(time => now - time < RATE_LIMIT_WINDOW);

  if (validRequests.length >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please try again later.'
    });
  }

  validRequests.push(now);
  rateLimit.set(ip, validRequests);
  next();
};

module.exports = {
  validateChatRequest,
  rateLimitMiddleware
};