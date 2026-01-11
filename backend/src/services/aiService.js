const axios = require('axios');
const config = require('../config/env');

class AIService {
  constructor() {
    this.apiKey = config.ai.apiKey;
    this.apiType = config.ai.apiType;
    this.openaiHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`
    };
    this.openrouterHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`,
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'AI Chatbot'
    };
  }

  async getResponse(messages, options = {}) {
    try {
      switch (this.apiType) {
        case 'openai':
          return await this.openaiRequest(messages, options);
        case 'openrouter':
          return await this.openrouterRequest(messages, options);
        default:
          throw new Error('Unsupported AI API type');
      }
    } catch (error) {
      console.error('AI Service Error:', error.message);
      throw new Error(`AI API request failed: ${error.message}`);
    }
  }

  async openaiRequest(messages, options = {}) {
    const url = 'https://api.openai.com/v1/chat/completions';
    const payload = {
      model: options.model || config.ai.openai.model,
      messages: messages,
      max_tokens: options.maxTokens || config.ai.openai.maxTokens,
      temperature: options.temperature || config.ai.openai.temperature,
      stream: false
    };

    const response = await axios.post(url, payload, {
      headers: this.openaiHeaders,
      timeout: 30000
    });

    return {
      content: response.data.choices[0].message.content,
      usage: response.data.usage,
      model: response.data.model
    };
  }

  async openrouterRequest(messages, options = {}) {
    const url = 'https://openrouter.ai/api/v1/chat/completions';
    const payload = {
      model: options.model || config.ai.openrouter.model,
      messages: messages,
      max_tokens: options.maxTokens || config.ai.openrouter.maxTokens,
      temperature: options.temperature || config.ai.openrouter.temperature,
      stream: false
    };

    console.log('OpenRouter request:', { url, payload, headers: this.openrouterHeaders });
    const response = await axios.post(url, payload, {
      headers: this.openrouterHeaders,
      timeout: 30000
    });

    return {
      content: response.data.choices[0].message.content,
      usage: response.data.usage,
      model: response.data.model
    };
  }

  getMockResponse(messages) {
    const lastUserMessage = messages[messages.length - 1]?.content || '';
    const responses = [
      "I understand what you're saying! Let me think about that...",
      "That's an interesting point. Here's what I think...",
      "Great question! Based on our conversation, I'd say...",
      "I'm processing your message. Here's my response...",
      "Thanks for sharing that with me. Let me respond..."
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    return {
      content: randomResponse,
      usage: { mock: true },
      model: 'mock-gemini'
    };
  }
}

module.exports = new AIService();