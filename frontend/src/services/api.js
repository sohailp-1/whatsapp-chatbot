import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.message);

    if (error.response?.status === 503) {
      throw new Error('AI service temporarily unavailable. Please try again later.');
    }

    if (error.response?.status === 429) {
      throw new Error('Too many requests. Please try again later.');
    }

    throw new Error(error.response?.data?.error?.message || 'Something went wrong');
  }
);

export const chatApi = {
  async sendMessage(message, conversationId = null) {
    const response = await api.post('/api/chat', {
      message,
      conversationId
    });
    return response.data;
  },

  async getConversation(conversationId) {
    const response = await api.get(`/api/chat/${conversationId}`);
    return response.data;
  },

  async clearConversation(conversationId) {
    const response = await api.delete(`/api/chat/${conversationId}`);
    return response.data;
  },

  async healthCheck() {
    const response = await api.get('/health');
    return response.data;
  }
};

export default api;