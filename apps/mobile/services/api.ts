import { API_ENDPOINTS, STORAGE_KEYS } from '@savora/shared';
import { useAuthStore } from '@/hooks/useAuthStore';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.savora.dev';

class ApiClient {
  private baseURL: string;
  private getToken: () => string | null;

  constructor() {
    this.baseURL = API_BASE_URL;
    this.getToken = () => useAuthStore.getState().token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new ApiError(
        error.code || 'API_ERROR',
        error.message || 'An error occurred',
        response.status
      );
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async patch<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const api = new ApiClient();

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ user: any; token: string }>(API_ENDPOINTS.AUTH.LOGIN, { email, password }),

  register: (data: { email: string; password: string; fullName: string; phone?: string }) =>
    api.post<{ user: any; token: string }>(API_ENDPOINTS.AUTH.REGISTER, data),

  logout: () => api.post(API_ENDPOINTS.AUTH.LOGOUT, {}),

  refreshToken: () => api.post<{ token: string }>(API_ENDPOINTS.AUTH.REFRESH, {}),

  forgotPassword: (email: string) =>
    api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email }),

  resetPassword: (token: string, password: string) =>
    api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, password }),

  verifyEmail: (token: string) =>
    api.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, { token }),
};

export const userApi = {
  getProfile: () => api.get<any>(API_ENDPOINTS.USER.PROFILE),

  updateProfile: (data: Partial<any>) =>
    api.patch<any>(API_ENDPOINTS.USER.PROFILE, data),

  getAddresses: () => api.get<any[]>(API_ENDPOINTS.USER.ADDRESSES),

  addAddress: (address: any) =>
    api.post<any>(API_ENDPOINTS.USER.ADDRESSES, address),

  updateAddress: (id: string, address: any) =>
    api.patch<any>(`${API_ENDPOINTS.USER.ADDRESSES}/${id}`, address),

  deleteAddress: (id: string) =>
    api.delete(`${API_ENDPOINTS.USER.ADDRESSES}/${id}`),

  getOrders: (page = 1, limit = 20) =>
    api.get<any>(`${API_ENDPOINTS.USER.ORDERS}?page=${page}&limit=${limit}`),

  getOrder: (id: string) =>
    api.get<any>(`${API_ENDPOINTS.USER.ORDERS}/${id}`),

  getFavorites: () => api.get<any[]>(API_ENDPOINTS.USER.FAVORITES),

  addFavorite: (restaurantId: string) =>
    api.post(API_ENDPOINTS.USER.FAVORITES, { restaurantId }),

  removeFavorite: (restaurantId: string) =>
    api.delete(`${API_ENDPOINTS.USER.FAVORITES}/${restaurantId}`),

  getNotifications: (page = 1, limit = 20) =>
    api.get<any>(`${API_ENDPOINTS.USER.NOTIFICATIONS}?page=${page}&limit=${limit}`),

  markNotificationRead: (id: string) =>
    api.patch(`${API_ENDPOINTS.USER.NOTIFICATIONS}/${id}/read`, {}),
};

export const restaurantApi = {
  getRestaurants: (params?: { page?: number; limit?: number; cuisine?: string; search?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.cuisine) searchParams.set('cuisine', params.cuisine);
    if (params?.search) searchParams.set('search', params.search);
    return api.get<any>(`${API_ENDPOINTS.RESTAURANT.LIST}?${searchParams.toString()}`);
  },

  getRestaurant: (id: string) =>
    api.get<any>(API_ENDPOINTS.RESTAURANT.DETAIL.replace(':id', id)),

  getMenu: (restaurantId: string) =>
    api.get<any>(API_ENDPOINTS.RESTAURANT.MENU.replace(':id', restaurantId)),

  getCategories: (restaurantId: string) =>
    api.get<any[]>(API_ENDPOINTS.RESTAURANT.CATEGORIES.replace(':id', restaurantId)),

  getReviews: (restaurantId: string, page = 1, limit = 20) =>
    api.get<any>(`${API_ENDPOINTS.RESTAURANT.REVIEWS.replace(':id', restaurantId)}?page=${page}&limit=${limit}`),
};

export const orderApi = {
  create: (data: any) => api.post<any>(API_ENDPOINTS.ORDERS.CREATE, data),

  getOrders: (page = 1, limit = 20) =>
    api.get<any>(`${API_ENDPOINTS.ORDERS.LIST}?page=${page}&limit=${limit}`),

  getOrder: (id: string) =>
    api.get<any>(API_ENDPOINTS.ORDERS.DETAIL.replace(':id', id)),

  trackOrder: (id: string) =>
    api.get<any>(API_ENDPOINTS.ORDERS.TRACK.replace(':id', id)),

  cancelOrder: (id: string, reason?: string) =>
    api.post(API_ENDPOINTS.ORDERS.CANCEL.replace(':id', id), { reason }),

  rateOrder: (id: string, rating: number, comment?: string) =>
    api.post(API_ENDPOINTS.ORDERS.RATE.replace(':id', id), { rating, comment }),
};

export const cartApi = {
  getCart: () => api.get<any>(API_ENDPOINTS.CART.GET),

  addItem: (data: { menuItemId: string; quantity: number; options?: any[] }) =>
    api.post(API_ENDPOINTS.CART.ADD, data),

  updateItem: (itemId: string, quantity: number) =>
    api.patch(API_ENDPOINTS.CART.UPDATE, { itemId, quantity }),

  removeItem: (itemId: string) =>
    api.delete(`${API_ENDPOINTS.CART.REMOVE}/${itemId}`),

  clearCart: () => api.post(API_ENDPOINTS.CART.CLEAR, {}),
};

export const adminApi = {
  getDashboard: () => api.get<any>(API_ENDPOINTS.ADMIN.DASHBOARD),

  getOrders: (params?: { page?: number; limit?: number; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.status) searchParams.set('status', params.status);
    return api.get<any>(`${API_ENDPOINTS.ADMIN.ORDERS}?${searchParams.toString()}`);
  },

  updateOrderStatus: (id: string, status: string) =>
    api.patch(`${API_ENDPOINTS.ADMIN.ORDERS}/${id}/status`, { status }),

  getMenuItems: (params?: { page?: number; limit?: number; categoryId?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.categoryId) searchParams.set('categoryId', params.categoryId);
    return api.get<any>(`${API_ENDPOINTS.ADMIN.MENU}?${searchParams.toString()}`);
  },

  createMenuItem: (data: any) => api.post(API_ENDPOINTS.ADMIN.MENU, data),

  updateMenuItem: (id: string, data: any) =>
    api.patch(`${API_ENDPOINTS.ADMIN.MENU}/${id}`, data),

  deleteMenuItem: (id: string) => api.delete(`${API_ENDPOINTS.ADMIN.MENU}/${id}`),

  getCategories: () => api.get<any[]>(API_ENDPOINTS.ADMIN.CATEGORIES),

  createCategory: (data: any) => api.post(API_ENDPOINTS.ADMIN.CATEGORIES, data),

  updateCategory: (id: string, data: any) =>
    api.patch(`${API_ENDPOINTS.ADMIN.CATEGORIES}/${id}`, data),

  deleteCategory: (id: string) => api.delete(`${API_ENDPOINTS.ADMIN.CATEGORIES}/${id}`),

  getUsers: (page = 1, limit = 20) =>
    api.get<any>(`${API_ENDPOINTS.ADMIN.USERS}?page=${page}&limit=${limit}`),

  getAnalytics: (period: 'day' | 'week' | 'month' | 'year') =>
    api.get<any>(`${API_ENDPOINTS.ADMIN.ANALYTICS}?period=${period}`),
};