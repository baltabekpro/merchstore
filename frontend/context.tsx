import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Badge, Product, Transaction, BadgeStatus, NewsItem, Order, Token, UserCreate } from './types';
import { api } from './api';

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  badges: Badge[];
  products: Product[];
  transactions: Transaction[];
  orders: Order[];
  news: NewsItem[];
  colleagues: User[];
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (user: any) => Promise<void>;
  logout: () => void;
  takeBadge: (id: string) => Promise<void>;
  buyProduct: (id: string) => Promise<void>;
  sendCurrency: (toUserId: string, amount: number, comment: string) => Promise<void>;
  refreshData: () => Promise<void>;
  createUser: (user: any) => Promise<User>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [colleagues, setColleagues] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      setIsAuthenticated(true);
      loadUserData();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserData = async () => {
    try {
      const [user, badgesData, productsData, transactionsData, ordersData, newsData, usersData] = await Promise.all([
        api.getCurrentUser(),
        api.getBadges(),
        api.getProducts(),
        api.getTransactions(),
        api.getOrders(),
        api.getNews(),
        api.getUsers()
      ]);
      setCurrentUser(user);
      setBadges(badgesData);
      setProducts(productsData);
      setTransactions(transactionsData);
      setOrders(ordersData);
      setNews(newsData);
      setColleagues(usersData.filter(u => u.id !== user.id));
    } catch (error) {
      console.error('Failed to load user data:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    if (!isAuthenticated) return;
    await loadUserData();
  };

  const login = async (username: string, password: string) => {
    try {
      const token: Token = await api.login(username, password);
      localStorage.setItem('access_token', token.access_token);
      setIsAuthenticated(true);
      await loadUserData();
    } catch (error) {
      throw error;
    }
  };

  const register = async (user: any) => {
    try {
      await api.register(user);
      // After registration, login
      await login(user.email, user.password);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setCurrentUser(null);
    setIsAuthenticated(false);
    setBadges([]);
    setProducts([]);
    setTransactions([]);
    setOrders([]);
    setNews([]);
    setColleagues([]);
  };

  const takeBadge = async (id: string) => {
    try {
      await api.takeBadge(id);
      await refreshData();
    } catch (error) {
      throw error;
    }
  };

  const buyProduct = async (id: string) => {
    try {
      await api.buyProduct(id);
      await refreshData();
    } catch (error) {
      throw error;
    }
  };

  const sendCurrency = async (toUserId: string, amount: number, comment: string) => {
    try {
      await api.sendCurrency(toUserId, amount, comment);
      await refreshData();
    } catch (error) {
      throw error;
    }
  };

  const createUser = async (user: UserCreate): Promise<User> => {
    try {
      const newUser = await api.createUser(user);
      await refreshData();
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      isAuthenticated,
      badges,
      products,
      transactions,
      orders,
      news,
      colleagues,
      loading,
      login,
      register,
      logout,
      takeBadge,
      buyProduct,
      sendCurrency,
      refreshData,
      createUser
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};