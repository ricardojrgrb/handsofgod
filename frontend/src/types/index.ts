// Types for frontend application (must match backend types)

export interface Author {
  id: string;
  name: string;
  email?: string;
  affiliation?: string;
  orcid?: string;
}

export interface Journal {
  id: string;
  name: string;
  issn?: string;
  publisher?: string;
  impactFactor?: number;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  parentId?: string;
}

export interface Article {
  id: string;
  title: string;
  abstract: string;
  content?: string;
  authors: Author[];
  journal?: Journal;
  category: Category;
  keywords: string[];
  language: 'pt' | 'en' | 'es';
  doi?: string;
  url: string;
  pdfUrl?: string;
  publishedDate: string; // ISO date string
  createdAt: string;
  updatedAt: string;
  views: number;
  downloads: number;
  sourceWebsite: string;
  isActive: boolean;
}

export interface ArticleSearchFilters {
  query?: string;
  language?: 'pt' | 'en' | 'es';
  categoryId?: string;
  authorName?: string;
  journalName?: string;
  keywords?: string[];
  dateFrom?: string;
  dateTo?: string;
  sortBy?: 'relevance' | 'date' | 'views' | 'downloads';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface ArticleSearchResult {
  articles: Article[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
}

// UI-specific types
export interface SearchState {
  filters: ArticleSearchFilters;
  results?: ArticleSearchResult;
  isLoading: boolean;
  error?: string;
}

export interface LanguageOption {
  code: 'pt' | 'en' | 'es';
  name: string;
  flag: string;
}

// Component prop types
export interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

export interface SearchFiltersProps {
  filters: ArticleSearchFilters;
  categories: Category[];
  authors: Author[];
  onFiltersChange: (filters: ArticleSearchFilters) => void;
  onClearFilters: () => void;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNext: boolean;
  hasPrev: boolean;
}

// HTTP client types
export interface RequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
  params?: Record<string, any>;
  data?: any;
  headers?: Record<string, string>;
}

// Local storage keys
export const STORAGE_KEYS = {
  LANGUAGE: 'app_language',
  SEARCH_HISTORY: 'search_history',
  FAVORITE_ARTICLES: 'favorite_articles',
} as const;