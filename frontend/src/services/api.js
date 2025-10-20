import axios from 'axios';
import { CONFIG } from '../config';

const api = axios.create({
  // Use full backend URL instead of relying on Vite proxy
  baseURL: 'https://gmbuy-api.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await api.post(
            '/api/auth/refresh/',
            { refresh: refreshToken }
          );

          const { access } = response.data;
          localStorage.setItem('accessToken', access);

          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/api/auth/register/', data),
  login: (data) => api.post('/api/auth/login/', data),
  getCurrentUser: () => api.get('/api/auth/user/'),
};

// Product APIs
export const productAPI = {
  getAll: (params) => api.get('/api/products/', { params }),
  getBySlug: (slug) => api.get(`/api/products/${slug}/`),
  create: (data) => api.post('/api/products/', data),
  update: (slug, data) => api.patch(`/api/products/${slug}/`, data),
  delete: (slug) => api.delete(`/api/products/${slug}/`),
  addReview: (slug, data) => api.post(`/api/products/${slug}/add_review/`, data),
  uploadImage: (slug, formData) => 
    api.post(`/api/products/${slug}/upload_image/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Category APIs
export const categoryAPI = {
  getAll: () => api.get('/api/categories/'),
  getBySlug: (slug) => api.get(`/api/categories/${slug}/`),
  create: (data) => api.post('/api/categories/', data),
  update: (slug, data) => api.patch(`/api/categories/${slug}/`, data),
  delete: (slug) => api.delete(`/api/categories/${slug}/`),
};

// Cart APIs
export const cartAPI = {
  get: () => api.get('/api/cart/'),
  addItem: (data) => api.post('/api/cart/add_item/', data),
  updateItem: (data) => api.post('/api/cart/update_item/', data),
  removeItem: (data) => api.post('/api/cart/remove_item/', data),
  clear: () => api.post('/api/cart/clear/'),
};

// Order APIs
export const orderAPI = {
  getAll: () => api.get('/api/orders/'),
  getById: (id) => api.get(`/api/orders/${id}/`),
  create: (data) => api.post('/api/orders/', data),
  updateStatus: (id, status) => api.post(`/api/orders/${id}/update_status/`, { status }),
  verifyPayment: (id, reference) => api.post(`/api/orders/${id}/verify_payment/`, { reference }),
};

// Profile APIs
export const profileAPI = {
  get: () => api.get('/api/profiles/me/'),
  update: (data) => api.patch('/api/profiles/me/', data),
};

// Wishlist APIs
export const wishlistAPI = {
  get: () => api.get('/api/wishlist/'),
  addProduct: (product_id) => api.post(`/api/wishlist/add_product/`, { product_id }),
  removeProduct: (product_id) => api.post(`/api/wishlist/remove_product/`, { product_id }),
};

// Currency APIs (shop endpoints)
export const currencyAPI = {
  getAll: () => api.get('/api/shop/currencies/'),
  getExchangeRates: () => api.get('/api/shop/exchange-rates/'),
};

// Settings APIs
export const settingsAPI = {
  get: () => api.get('/api/settings/'),
  update: (data) => api.patch('/api/settings/', data),
};

// Flash Sale APIs
export const flashSaleAPI = {
  getActive: () => api.get('/api/shop/flash-sales/'),
  getProducts: (saleId) => api.get(`/api/shop/flash-sales/${saleId}/products/`),
};

// Config API
export const configAPI = {
  get: () => api.get('/api/config/'),
};

export { api };