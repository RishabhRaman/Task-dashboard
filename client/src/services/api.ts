import axios from 'axios';

// In development, try to use proxy first, fallback to direct connection
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Debug logging (remove in production)
if (import.meta.env.DEV) {
  console.log('🔗 API Base URL:', baseURL);
  console.log('📝 Environment variables:', {
    VITE_API_URL: import.meta.env.VITE_API_URL,
    MODE: import.meta.env.MODE,
  });
}

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000, // 10 second timeout
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
      // Debug logging for auth requests
      if (import.meta.env.DEV) {
        console.log(`🔑 Token found: ${token.substring(0, 20)}...`);
      }
    } else {
      // Debug logging when token is missing
      if (import.meta.env.DEV) {
        console.warn('⚠️ No token found in localStorage for request:', config.url);
      }
    }
    // Debug logging for requests
    if (import.meta.env.DEV) {
      console.log(`📤 ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`, {
        hasToken: !!token,
        headers: config.headers,
      });
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    // Debug logging for successful responses
    if (import.meta.env.DEV) {
      console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status}`);
    }
    return response;
  },
  (error) => {
    // Handle network errors
    if (!error.response) {
      const errorDetails = {
        message: error.message,
        code: error.code,
        config: {
          url: error.config?.url,
          baseURL: error.config?.baseURL,
          fullURL: `${error.config?.baseURL}${error.config?.url}`,
          method: error.config?.method,
        },
      };
      console.error('❌ Network Error:', errorDetails);
      console.error('💡 Troubleshooting tips:');
      console.error('   1. Make sure the server is running on', baseURL);
      console.error('   2. Check if CORS is configured correctly');
      console.error('   3. Verify the API URL in client/.env file');
      console.error('   4. Restart the frontend dev server after changing .env');
      return Promise.reject({
        response: {
          data: {
            message: `Network error: ${error.message || 'Unable to connect to server'}. Server URL: ${baseURL}. Please check if the server is running and restart the frontend dev server.`,
          },
        },
      });
    }
    // Handle validation errors
    if (error.response.data?.details?.errors) {
      const validationErrors = error.response.data.details.errors;
      const firstError = validationErrors[0];
      return Promise.reject({
        response: {
          data: {
            message: firstError?.message || 'Validation failed',
            details: validationErrors,
          },
        },
      });
    }
    // Handle 401 errors specifically
    if (error.response?.status === 401) {
      console.error('❌ 401 Unauthorized:', {
        url: error.config?.url,
        message: error.response.data?.message,
        hasToken: !!localStorage.getItem('token'),
        tokenPreview: localStorage.getItem('token')?.substring(0, 20),
      });
      // Clear invalid token
      if (error.response.data?.message?.includes('Invalid') || 
          error.response.data?.message?.includes('expired')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        console.warn('🗑️ Cleared invalid token from localStorage');
      }
    }
    // Pass through other errors
    return Promise.reject(error);
  }
);


