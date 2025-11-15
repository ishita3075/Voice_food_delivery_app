import axios from 'axios';
import { API_BASE_URL } from '../config/agora';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const menuAPI = {
  getMenu: () => api.get('/menu'),
};

export const orderAPI = {
  parseTranscript: (transcript) => api.post('/order/parse', { transcript }),
  createOrder: (orderData) => api.post('/order', orderData),
  getOrder: (id) => api.get(`/order/${id}`),
  getAllOrders: () => api.get('/orders'),
};

export default api;
