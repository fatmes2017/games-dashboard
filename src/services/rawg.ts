import { rawgAPI } from './api-client';
import { Game, GameDetails, Screenshot, Platform, Genre } from '@/types';

export const gamesAPI = {
  getAll: async (params?: {
    page?: number;
    page_size?: number;
    search?: string;
    platforms?: string;
    genres?: string;
    metacritic?: string;
    ordering?: string;
    dates?: string;
  }) => {
    const response = await rawgAPI.get<{
      count: number;
      next: string | null;
      previous: string | null;
      results: Game[];
    }>('/games', { params });
    return response;
  },

  getById: async (id: number) => {
    const response = await rawgAPI.get<GameDetails>(`/games/${id}`);
    return response;
  },

  getScreenshots: async (id: number) => {
    const response = await rawgAPI.get<{
      count: number;
      results: Screenshot[];
    }>(`/games/${id}/screenshots`);
    return response;
  },

  getPlatforms: async () => {
    const response = await rawgAPI.get<{
      count: number;
      results: Platform[];
    }>('/platforms');
    return response;
  },

  getGenres: async () => {
    const response = await rawgAPI.get<{
      count: number;
      results: Genre[];
    }>('/genres');
    return response;
  },

  getGamesByPlatform: async (platformId: number, page = 1) => {
    const response = await rawgAPI.get('/games', {
      params: {
        platforms: platformId,
        page,
      },
    });
    return response;
  },

  getGamesByGenre: async (genreId: number, page = 1) => {
    const response = await rawgAPI.get('/games', {
      params: {
        genres: genreId,
        page,
      },
    });
    return response;
  },

  searchGames: async (query: string, page = 1) => {
    const response = await rawgAPI.get('/games', {
      params: {
        search: query,
        page,
        page_size: 20,
      },
    });
    return response;
  },
};