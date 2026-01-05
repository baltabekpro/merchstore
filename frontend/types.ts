export enum BadgeStatus {
  AVAILABLE = 'AVAILABLE',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  COMPLETED = 'COMPLETED',
  RETURNED = 'RETURNED',
  EXPIRED = 'EXPIRED'
}

export interface Badge {
  id: string;
  title: string;
  description?: string | null;
  reward: number;
  image_url?: string | null;
  category?: string | null;
  status: BadgeStatus;
  user_id?: string | null;
}

export interface Product {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  image_url?: string | null;
  category?: string | null;
  is_new?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  balance: number;
  department?: string | null;
  job_title?: string | null;
  is_admin: boolean;
}

export interface Transaction {
  id: string;
  type: 'EARNED' | 'SPENT' | 'SENT' | 'RECEIVED';
  amount: number;
  date: string;
  description?: string | null;
  from_user_id?: string | null;
  to_user_id?: string | null;
  user_id: string;
}

export interface Order {
  id: string;
  product_id: string;
  product_name: string;
  product_image?: string | null;
  price: number;
  date: string;
  status: 'В ожидании' | 'Принятые' | 'Отклонённые' | 'Выполненные';
  user_id: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary?: string | null;
  image_url?: string | null;
  date: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface UserCreate {
  name: string;
  email: string;
  password: string;
  avatar?: string | null;
  department?: string | null;
  job_title?: string | null;
}

export interface UserUpdate {
  name?: string | null;
  avatar?: string | null;
  department?: string | null;
  job_title?: string | null;
}

export interface BadgeCreate {
  title: string;
  description?: string | null;
  reward: number;
  image_url?: string | null;
  category?: string | null;
}

export interface ProductCreate {
  name: string;
  description?: string | null;
  price: number;
  image_url?: string | null;
  category?: string | null;
  is_new?: boolean;
}