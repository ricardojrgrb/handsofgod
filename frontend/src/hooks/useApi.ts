import { useQuery } from '@tanstack/react-query';
import { ApiService } from '@services/api';

// Hook for fetching all articles
export const useArticles = () => {
  return useQuery({
    queryKey: ['articles'],
    queryFn: ApiService.getAllArticles,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for fetching a specific article
export const useArticle = (id: string) => {
  return useQuery({
    queryKey: ['article', id],
    queryFn: () => ApiService.getArticleById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Hook for fetching categories
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: ApiService.getCategories,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
};

// Hook for fetching authors
export const useAuthors = () => {
  return useQuery({
    queryKey: ['authors'],
    queryFn: ApiService.getAuthors,
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
};