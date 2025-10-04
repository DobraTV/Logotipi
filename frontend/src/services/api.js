import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (credentials) => apiClient.post('/auth/login', credentials),
  logout: () => apiClient.post('/auth/logout'),
  getProfile: () => apiClient.get('/auth/profile'),
};

// Packages API
export const packagesAPI = {
  getAll: () => apiClient.get('/packages/'),
  getById: (id) => apiClient.get(`/packages/${id}/`),
};

// Products API
export const productsAPI = {
  getAll: () => apiClient.get('/products/'),
  getById: (id) => apiClient.get(`/products/${id}/`),
};

// Channels API
export const channelsAPI = {
  getAll: (packageId) => apiClient.get('/channels/', { params: { package_id: packageId } }),
  getById: (id) => apiClient.get(`/channels/${id}/`),
};

// Testimonials API
export const testimonialsAPI = {
  getAll: () => apiClient.get('/testimonials/'),
};

// Payments API
export const paymentsAPI = {
  createCheckoutSession: (data) => apiClient.post('/payments/checkout/session', data),
  getCheckoutStatus: (sessionId) => apiClient.get(`/payments/checkout/status/${sessionId}`),
  
  // New payment methods
  getAvailablePaymentMethods: (currency = 'EUR') => apiClient.get(`/payment-methods/available?currency=${currency}`),
  createStripeCheckout: (data) => apiClient.post('/payment-methods/stripe/checkout', data),
  createPayPalPayment: (data) => apiClient.post('/payment-methods/paypal/create', data),
  createCardPayment: (data) => apiClient.post('/payment-methods/card/process', data),
  createSantanderPayment: (data) => apiClient.post('/payment-methods/santander/create', data),
  getPaymentStatus: (transactionId) => apiClient.get(`/payment-methods/transaction/${transactionId}/status`),
};

// Subscriptions API
export const subscriptionsAPI = {
  getUserSubscriptions: () => apiClient.get('/subscriptions/user'),
  getActiveSubscriptions: () => apiClient.get('/subscriptions/active'),
  cancelSubscription: (subscriptionId) => apiClient.post('/subscriptions/cancel', { subscription_id: subscriptionId }),
};

// Orders API
export const ordersAPI = {
  getUserOrders: () => apiClient.get('/orders/user'),
  getOrder: (orderId) => apiClient.get(`/orders/${orderId}`),
  cancelOrder: (orderId) => apiClient.post(`/orders/cancel/${orderId}`),
};

export default apiClient;