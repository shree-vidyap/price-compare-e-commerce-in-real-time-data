import axios from 'axios';
import { useAuth } from '../store/auth.js';

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const api = axios.create({ baseURL: `${API_BASE}` });

export function attachAuth(token) {
  api.interceptors.request.use((config) => {
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
}

// Convenience hooks
export function useApi() {
  const { token } = useAuth();
  attachAuth(token);
  return api;
}


