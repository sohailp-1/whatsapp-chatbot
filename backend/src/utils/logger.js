const config = require('../config/env');

const logger = {
  log: (message, data = null) => {
    if (config.nodeEnv === 'development') {
      console.log(`[${new Date().toISOString()}] LOG:`, message);
      if (data) console.log('Data:', data);
    }
  },

  error: (message, error = null) => {
    console.error(`[${new Date().toISOString()}] ERROR:`, message);
    if (error) console.error('Error details:', error);
  },

  warn: (message, data = null) => {
    console.warn(`[${new Date().toISOString()}] WARN:`, message);
    if (data) console.warn('Data:', data);
  },

  info: (message, data = null) => {
    console.info(`[${new Date().toISOString()}] INFO:`, message);
    if (data) console.info('Data:', data);
  }
};

module.exports = logger;