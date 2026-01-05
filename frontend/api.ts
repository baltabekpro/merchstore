import axios, { AxiosInstance } from 'axios';
import {
  User,
  Badge,
  Product,
  Transaction,
  Order,
  NewsItem,
  Token,
  UserCreate,
  UserUpdate,
  BadgeCreate,
  ProductCreate
} from './types';

const API_BASE_URL = 'http://127.0.0.1:8001/api/v1';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
    });

    // Add token to requests if available
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle token refresh or logout on 401
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('access_token');
          // Redirect to login or handle logout
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth
  async login(username: string, password: string): Promise<Token> {
    const params = new URLSearchParams();
    params.append('username', username);
    params.append('password', password);
    const response = await this.client.post('/auth/login', params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
    return response.data;
  }

  async register(user: UserCreate): Promise<User> {
    const response = await this.client.post('/auth/register', user);
    return response.data;
  }

  // Users
  async getCurrentUser(): Promise<User> {
    const response = await this.client.get('/users/me');
    return response.data;
  }

  async updateCurrentUser(user: UserUpdate): Promise<User> {
    const response = await this.client.put('/users/me', user);
    return response.data;
  }

  async getUsers(skip: number = 0, limit: number = 100): Promise<User[]> {
    const response = await this.client.get('/users/', { params: { skip, limit } });
    return response.data;
  }

  // Badges
  async getBadges(): Promise<Badge[]> {
    const response = await this.client.get('/badges/');
    return response.data;
  }

  async takeBadge(badgeId: string): Promise<Badge> {
    const response = await this.client.post(`/badges/${badgeId}/take`);
    return response.data;
  }

  // Products
  async getProducts(skip: number = 0, limit: number = 100): Promise<Product[]> {
    const response = await this.client.get('/products/', { params: { skip, limit } });
    return response.data;
  }

  async buyProduct(productId: string): Promise<void> {
    await this.client.post(`/products/${productId}/buy`);
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    const response = await this.client.get('/orders/');
    return response.data;
  }

  // Transactions
  async getTransactions(): Promise<Transaction[]> {
    const response = await this.client.get('/transactions/');
    return response.data;
  }

  async sendCurrency(toUserId: string, amount: number, comment: string = ''): Promise<void> {
    await this.client.post('/transactions/send', null, {
      params: { to_user_id: toUserId, amount, comment }
    });
  }

  // News
  async getNews(skip: number = 0, limit: number = 100): Promise<NewsItem[]> {
    const response = await this.client.get('/news/', { params: { skip, limit } });
    return response.data;
  }

  // Admin
  async getStats(): Promise<any> {
    const response = await this.client.get('/admin/stats');
    return response.data;
  }

  async createBadge(badge: BadgeCreate): Promise<Badge> {
    const response = await this.client.post('/admin/badges', badge);
    return response.data;
  }

  async createProduct(product: ProductCreate): Promise<Product> {
    const response = await this.client.post('/admin/products', product);
    return response.data;
  }

  async createUser(user: UserCreate): Promise<User> {
    const response = await this.client.post('/admin/users', user);
    return response.data;
  }
}

export const api = new ApiClient();