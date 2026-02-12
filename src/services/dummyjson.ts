import { dummyAPI } from './api-client';
import { User, Product, LoginCredentials, LoginResponse } from '@/types';

export const authAPI = {
  login: (credentials: LoginCredentials) => 
    dummyAPI.post<LoginResponse>('/auth/login', credentials),
  
  register: (userData: Partial<User>) => 
    dummyAPI.post<User>('/users/add', userData),
  
  getMe: () => dummyAPI.get<User>('/auth/me'),
};

export const usersAPI = {
  getAll: (params?: { limit?: number; skip?: number }) => 
    dummyAPI.get<{ users: User[]; total: number }>('/users', { params }),
  
  getById: (id: number) => 
    dummyAPI.get<User>(`/users/${id}`),
  
  search: (query: string) => 
    dummyAPI.get<{ users: User[] }>(`/users/search?q=${query}`),
};

export const productsAPI = {
  getAll: (params?: { limit?: number; skip?: number }) => 
    dummyAPI.get<{ products: Product[]; total: number }>('/products', { params }),
  
  getById: (id: number) => 
    dummyAPI.get<Product>(`/products/${id}`),
  
  search: (query: string) => 
    dummyAPI.get<{ products: Product[] }>(`/products/search?q=${query}`),
  
  getCategories: () => 
    dummyAPI.get<string[]>('/products/categories'),
};