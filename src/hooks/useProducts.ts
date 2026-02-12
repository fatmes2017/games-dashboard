'use client'; 
import { useQuery } from '@tanstack/react-query';
import { productsAPI } from '@/services/dummyjson';

export const useProductsList = (params?: { limit?: number; skip?: number }) => {
  return useQuery({
    queryKey: ['products-list', params],
    queryFn: async () => {
      const response = await productsAPI.getAll(params);
      return response.data;
    },
  });
};

export const useProductDetails = (id: number) => {
  return useQuery({
    queryKey: ['product-details', id],
    queryFn: async () => {
      const response = await productsAPI.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};