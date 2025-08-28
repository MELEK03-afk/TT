import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  // Sign up
  signup: (userData) => api.post('/auth/signup', userData),
  
  // Sign in
  signin: (credentials) => api.post('/auth/signin', credentials),
  
  // Get current user
  getCurrentUser: () => api.get('/auth/me'),
  
  // Update user profile
  updateProfile: (profileData) => api.put('/auth/updateProfile', profileData),
  
  // Refresh token
  refreshToken: () => api.post('/auth/refresh'),
  
  // Logout
  logout: () => api.post('/auth/logout'),
  
  // Forgot password
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  
  // Reset password
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password })
};

// Tickets API calls
export const ticketsAPI = {
  // Create ticket
  createTicket: (ticketData) => {
    const formData = new FormData();
    formData.append('title', ticketData.title);
    formData.append('description', ticketData.description);
    formData.append('category', ticketData.category);
    formData.append('priority', ticketData.priority);
    
    if (ticketData.attachments) {
      ticketData.attachments.forEach(file => {
        formData.append('attachments', file);
      });
    }
    
    return api.post('/tickets', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  
  // Get user tickets
  getUserTickets: (params = {}) => api.get('/tickets', { params }),
  
  // Get single ticket
  getTicket: (id) => api.get(`/tickets/${id}`),
  
  // Update ticket
  updateTicket: (id, ticketData) => api.put(`/tickets/${id}`, ticketData),
  
  // Add comment
  addComment: (id, content) => api.post(`/tickets/${id}/comments`, { content }),
  
  // Rate ticket
  rateTicket: (id, rating, feedback) => api.post(`/tickets/${id}/rate`, { rating, feedback }),
  
  // Download attachment
  downloadAttachment: (id, filename) => api.get(`/tickets/${id}/attachments/${filename}`, {
    responseType: 'blob'
  })
};

// Admin API calls
export const adminAPI = {
  // Get dashboard stats
  getDashboardStats: () => api.get('/admin/dashboard'),
  
  // Get all tickets (admin view)
  getAllTickets: (params = {}) => api.get('/admin/tickets', { params }),
  
  // Get single ticket (admin view)
  getAdminTicket: (id) => api.get(`/admin/tickets/${id}`),
  
  // Update ticket status
  updateAdminTicket: (id, ticketData) => api.put(`/admin/tickets/${id}`, ticketData),
  
  // Add admin comment
  addAdminComment: (id, content, isInternal = false) => 
    api.post(`/admin/tickets/${id}/comments`, { content, isInternal }),
  
  // Get all users
  getAllUsers: (params = {}) => api.get('/admin/users', { params }),
  
  // Create technician
  createTechnician: (technicianData) => api.post('/admin/users/technician', technicianData)
};

// Notifications API calls
export const notificationsAPI = {
  // Get user notifications
  getUserNotifications: (params = {}) => api.get('/notifications', { params }),
  
  // Mark notification as read
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  
  // Mark all notifications as read
  markAllAsRead: () => api.put('/notifications/read-all')
};

// Utility functions
export const apiUtils = {
  // Handle API errors
  handleError: (error) => {
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || 'Une erreur est survenue',
        status: error.response.status,
        data: error.response.data
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        message: 'Impossible de se connecter au serveur',
        status: 0
      };
    } else {
      // Something else happened
      return {
        message: error.message || 'Une erreur inattendue est survenue',
        status: 0
      };
    }
  },
  
  // Format API response
  formatResponse: (response) => {
    return {
      success: response.data?.success || false,
      message: response.data?.message || '',
      data: response.data?.data || response.data,
      status: response.status
    };
  }
};

export default api; 