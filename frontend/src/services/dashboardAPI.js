import { api } from './api';

// Dashboard-specific API calls
export const dashboardAPI = {
  // Profile APIs - Use auth/user instead of profiles/me
  getProfile: () => api.get('/auth/user/'),
  updateProfile: (data) => api.patch('/auth/user/', data),

  // Orders APIs
  getOrders: (params = {}) => api.get('/orders/', { params }),
  getOrderById: (id) => api.get(`/orders/${id}/`),

  // Analytics APIs
  getAnalytics: () => api.get('/analytics/'),
  getSpendingData: (params = {}) => api.get('/analytics/spending/', { params }),

  // Wishlist APIs
  getWishlist: () => api.get('/wishlist/'),
  addToWishlist: (productId) => api.post('/wishlist/add/', { product_id: productId }),
  removeFromWishlist: (productId) => api.post('/wishlist/remove/', { product_id: productId }),

  // Notifications APIs
  getNotifications: (params = {}) => api.get('/notifications/', { params }),
  markNotificationRead: (id) => api.patch(`/notifications/${id}/read/`),
  markAllNotificationsRead: () => api.post('/notifications/mark-all-read/'),

  // Activity APIs
  getActivities: (params = {}) => api.get('/activities/', { params }),

  // Settings APIs
  updateSettings: (data) => api.patch('/settings/', data),
  changePassword: (data) => api.post('/auth/change-password/', data),
  deleteAccount: () => api.delete('/auth/delete-account/'),

  // Shop APIs
  getProducts: (params = {}) => api.get('/products/', { params }),
  getCategories: () => api.get('/categories/'),
  getProductById: (id) => api.get(`/products/${id}/`),

  // Cart APIs
  getCart: () => api.get('/cart/'),
  addToCart: (data) => api.post('/cart/add/', data),
  updateCartItem: (data) => api.post('/cart/update/', data),
  removeFromCart: (data) => api.post('/cart/remove/', data),
  clearCart: () => api.post('/cart/clear/'),
};

export default dashboardAPI;
