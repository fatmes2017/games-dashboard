'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // ✅ بررسی وجود user در localStorage هنگام بارگذاری
    const checkAuth = () => {
      try {
        if (typeof window === 'undefined') return;
        
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        console.log('Auth Check - Token:', token ? 'exists' : 'not found');
        console.log('Auth Check - User:', userData ? 'exists' : 'not found');

        if (token && userData) {
          setUser(JSON.parse(userData));
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
    
    // ✅ گوش دادن به تغییرات localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token' || e.key === 'user') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = (userData: User, token: string) => {
    console.log('Login - Saving user data:', userData);
    console.log('Login - Saving token:', token);
    
    // ✅ ذخیره در localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    setUser(userData);
    
    // ✅ هدایت به داشبورد
    console.log('Login - Redirecting to dashboard...');
    router.push('/dashboard');
  };

  const logout = () => {
    console.log('Logout - Clearing storage...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };
};