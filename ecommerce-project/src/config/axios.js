import axios from 'axios';
import { supabase } from './supabase';

// Set base URL - use environment variable in production, empty string in development (proxy handles it)
if (import.meta.env.VITE_API_URL) {
  axios.defaults.baseURL = import.meta.env.VITE_API_URL;
}

// Add request interceptor to include auth token in all requests
axios.interceptors.request.use(
  async (config) => {
    // Get current session
    const { data: { session } } = await supabase.auth.getSession();
    
    // If user is logged in, add token to Authorization header
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle 401 errors
axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - could redirect to login here
      console.warn('Unauthorized request:', error.config.url);
    }
    return Promise.reject(error);
  }
);

export default axios;
