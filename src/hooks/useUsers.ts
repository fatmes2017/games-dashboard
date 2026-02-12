'use client'; 
import { useQuery } from '@tanstack/react-query';
import { usersAPI } from '@/services/dummyjson';

export const useUsersList = (params?: { limit?: number; skip?: number }) => {
  return useQuery({
    queryKey: ['users-list', params],
    queryFn: async () => {
      const response = await usersAPI.getAll(params);
      return response.data;
    },
  });
};

export const useUserDetails = (id: number) => {
  return useQuery({
    queryKey: ['user-details', id],
    queryFn: async () => {
      const response = await usersAPI.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useUserSearch = (query: string) => {
  return useQuery({
    queryKey: ['user-search', query],
    queryFn: async () => {
      const response = await usersAPI.search(query);
      return response.data.users;
    },
    enabled: query.length > 2,
  });
};