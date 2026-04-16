// Types for scientific articles and related entities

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
  publishedDate: Date;
  createdAt: Date;
  updatedAt: Date;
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
  dateFrom?: Date;
  dateTo?: Date;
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
  timestamp: Date;
}

export interface PaginationOptions {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}