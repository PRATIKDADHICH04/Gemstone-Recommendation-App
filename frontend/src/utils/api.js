import axios from 'axios';

const API_URL = import.meta.env.PUBLIC_API_URL || 
                import.meta.env.API_URL || 
                (typeof process !== 'undefined' && process.env ? process.env.API_URL : null) || 
                'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export default api;
