import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const BASE_URL = 'http://171.16.0.70:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});

// Otomatis nempel token di setiap request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (email, password) =>
  api.post('/login', { email, password });

export const logout = () =>
  api.post('/logout');

export const getProfile = () =>
  api.get('/me');

export const updateProfile = (data) =>
  api.put('/me', data);

// Laundry
export const getStatusLaundry = () =>
  api.get('/status-laundry');

export default api;