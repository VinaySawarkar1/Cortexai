// API Configuration for different environments
const API_CONFIG = {
  development: {
    backendUrl: 'http://localhost:8001',
    frontendUrl: 'http://localhost:4001'
  },
  production: {
    backendUrl: 'https://your-domain.com/api', // Replace with your actual domain
    frontendUrl: 'https://your-domain.com'
  }
};

// Get current environment
const environment = process.env.NODE_ENV === 'production' ? 'production' : 'development';

// Export the appropriate configuration
export const API_BASE_URL = API_CONFIG[environment].backendUrl;
export const FRONTEND_URL = API_CONFIG[environment].frontendUrl;

export default API_CONFIG[environment];
