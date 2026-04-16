import axios from 'axios';
import { 
  Article, 
  ArticleSearchFilters, 
  ArticleSearchResult, 
  Category, 
  Author, 
  Journal, 
  ApiResponse 
} from '@types/index';

// Configure axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding language header
api.interceptors.request.use(
  (config) => {
    const language = localStorage.getItem('i18nextLng') || 'pt';
    config.headers['Accept-Language'] = language;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.error || error.response.data?.message || 'Unknown server error';
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Network error
      return Promise.reject(new Error('Network error. Please check your internet connection.'));
    } else {
      // Request setup error
      return Promise.reject(new Error('Request configuration error'));
    }
  }
);

export class ApiService {
  // Health check
  static async healthCheck(): Promise<any> {
    const response = await api.get('/health');
    return response.data;
  }

  // Articles
  static async getAllArticles(): Promise<Article[]> {
    const response = await api.get<ApiResponse<Article[]>>('/articles');
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to fetch articles');
    }
    return response.data.data || [];
  }

  static async getArticleById(id: string): Promise<Article> {
    const response = await api.get<ApiResponse<Article>>(`/articles/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to fetch article');
    }
    if (!response.data.data) {
      throw new Error('Article not found');
    }
    return response.data.data;
  }

  static async searchArticles(filters: ArticleSearchFilters): Promise<ArticleSearchResult> {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          params.append(key, value.join(','));
        } else {
          params.append(key, String(value));
        }
      }
    });

    const response = await api.get<ApiResponse<ArticleSearchResult>>(`/articles/search?${params}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to search articles');
    }
    return response.data.data || {
      articles: [],
      total: 0,
      page: 1,
      totalPages: 0,
      hasNext: false,
      hasPrev: false,
    };
  }

  static async downloadArticle(id: string): Promise<{ downloadUrl: string; title: string }> {
    const response = await api.post<ApiResponse<{ downloadUrl: string; title: string }>>(
      `/articles/${id}/download`
    );
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to initiate download');
    }
    if (!response.data.data) {
      throw new Error('Download data not available');
    }
    return response.data.data;
  }

  // Categories
  static async getCategories(): Promise<Category[]> {
    const response = await api.get<ApiResponse<Category[]>>('/articles/categories');
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to fetch categories');
    }
    return response.data.data || [];
  }

  // Authors
  static async getAuthors(): Promise<Author[]> {
    const response = await api.get<ApiResponse<Author[]>>('/articles/authors');
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to fetch authors');
    }
    return response.data.data || [];
  }

  // Journals (if needed in the future)
  static async getJournals(): Promise<Journal[]> {
    // This endpoint doesn't exist in backend yet, but could be added
    try {
      const response = await api.get<ApiResponse<Journal[]>>('/articles/journals');
      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to fetch journals');
      }
      return response.data.data || [];
    } catch (error) {
      // Fallback to empty array if endpoint doesn't exist
      return [];
    }
  }
}

export default api;