require('dotenv').config();

const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  ai: {
    apiType: process.env.AI_API_TYPE || 'openai',
    apiKey: process.env.AI_API_KEY,
    openai: {
      model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS) || 150,
      temperature: parseFloat(process.env.OPENAI_TEMPERATURE) || 0.7
    },
    openrouter: {
      model: process.env.OPENROUTER_MODEL || 'anthropic/claude-3-sonnet',
      maxTokens: parseInt(process.env.OPENROUTER_MAX_TOKENS) || 150,
      temperature: parseFloat(process.env.OPENROUTER_TEMPERATURE) || 0.7
    }
  }
};

// Validate required environment variables
if (!config.ai.apiKey) {
  console.error('Error: AI_API_KEY environment variable is required');
  process.exit(1);
}

if (!['openai', 'openrouter'].includes(config.ai.apiType)) {
  console.error('Error: AI_API_TYPE must be either "openai" or "openrouter"');
  process.exit(1);
}

module.exports = config;