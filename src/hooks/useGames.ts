'use client'; 
import { useQuery } from '@tanstack/react-query';
import { gamesAPI } from '@/services/rawg';
import { GameFilters, GameDetails } from '@/types';

export const useGamesList = (filters: GameFilters) => {
  return useQuery({
    queryKey: ['games-list', filters],
    queryFn: async () => {
      const params = {
        search: filters.search || undefined,
        platforms: filters.platforms.join(','),
        genres: filters.genres.join(','),
        metacritic: `${filters.metacritic[0]},${filters.metacritic[1]}`,
        ordering: filters.ordering,
        page_size: filters.page_size || 20,
      };
      const response = await gamesAPI.getAll(params);
      return response.data;
    },
  });
};

export const useGameDetails = (id: number) => {
  return useQuery<GameDetails>({
    queryKey: ['game-details', id],
    queryFn: async () => {
      const response = await gamesAPI.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useGameScreenshots = (id: number) => {
  return useQuery({
    queryKey: ['game-screenshots', id],
    queryFn: async () => {
      const response = await gamesAPI.getScreenshots(id);
      return response.data.results;
    },
    enabled: !!id,
  });
};

export const useGenresList = () => {
  return useQuery({
    queryKey: ['genres-list'],
    queryFn: async () => {
      const response = await gamesAPI.getGenres();
      return response.data.results;
    },
  });
};

export const usePlatformsList = () => {
  return useQuery({
    queryKey: ['platforms-list'],
    queryFn: async () => {
      const response = await gamesAPI.getPlatforms();
      return response.data.results;
    },
  });
};