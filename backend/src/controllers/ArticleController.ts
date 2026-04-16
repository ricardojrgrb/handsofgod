import { Request, Response } from 'express';
import { ArticleService } from '../services/ArticleService';
import { ArticleSearchFilters, ApiResponse } from '../types';

export class ArticleController {
  static async getAllArticles(req: Request, res: Response): Promise<void> {
    try {
      const articles = await ArticleService.getAllArticles();
      
      const response: ApiResponse = {
        success: true,
        data: articles,
        message: req.t('articles.retrieved_successfully'),
        timestamp: new Date()
      };

      res.json(response);
    } catch (error) {
      console.error('Error getting all articles:', error);
      const response: ApiResponse = {
        success: false,
        error: req.t('articles.error_retrieving'),
        timestamp: new Date()
      };
      res.status(500).json(response);
    }
  }

  static async getArticleById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: req.t('articles.id_required'),
          timestamp: new Date()
        };
        res.status(400).json(response);
        return;
      }

      const article = await ArticleService.getArticleById(id);

      if (!article) {
        const response: ApiResponse = {
          success: false,
          error: req.t('articles.not_found'),
          timestamp: new Date()
        };
        res.status(404).json(response);
        return;
      }

      // Increment view count
      await ArticleService.incrementViews(id);

      const response: ApiResponse = {
        success: true,
        data: article,
        message: req.t('articles.retrieved_successfully'),
        timestamp: new Date()
      };

      res.json(response);
    } catch (error) {
      console.error('Error getting article by id:', error);
      const response: ApiResponse = {
        success: false,
        error: req.t('articles.error_retrieving'),
        timestamp: new Date()
      };
      res.status(500).json(response);
    }
  }

  static async searchArticles(req: Request, res: Response): Promise<void> {
    try {
      const filters: ArticleSearchFilters = {
        query: req.query['query'] as string,
        language: req.query['language'] as 'pt' | 'en' | 'es',
        categoryId: req.query['categoryId'] as string,
        authorName: req.query['authorName'] as string,
        journalName: req.query['journalName'] as string,
        keywords: req.query['keywords'] ? (req.query['keywords'] as string).split(',') : [],
        sortBy: req.query['sortBy'] as 'relevance' | 'date' | 'views' | 'downloads',
        sortOrder: req.query['sortOrder'] as 'asc' | 'desc',
        page: req.query['page'] ? parseInt(req.query['page'] as string) : 1,
        limit: req.query['limit'] ? parseInt(req.query['limit'] as string) : 10
      };

      // Validate pagination parameters
      if (filters.page && filters.page < 1) filters.page = 1;
      if (filters.limit && filters.limit < 1) filters.limit = 10;
      if (filters.limit && filters.limit > 50) filters.limit = 50; // Max 50 results per page

      const result = await ArticleService.searchArticles(filters);

      const response: ApiResponse = {
        success: true,
        data: result,
        message: req.t('articles.search_completed'),
        timestamp: new Date()
      };

      res.json(response);
    } catch (error) {
      console.error('Error searching articles:', error);
      const response: ApiResponse = {
        success: false,
        error: req.t('articles.error_searching'),
        timestamp: new Date()
      };
      res.status(500).json(response);
    }
  }

  static async getCategories(req: Request, res: Response): Promise<void> {
    try {
      const categories = await ArticleService.getCategories();

      const response: ApiResponse = {
        success: true,
        data: categories,
        message: req.t('categories.retrieved_successfully'),
        timestamp: new Date()
      };

      res.json(response);
    } catch (error) {
      console.error('Error getting categories:', error);
      const response: ApiResponse = {
        success: false,
        error: req.t('categories.error_retrieving'),
        timestamp: new Date()
      };
      res.status(500).json(response);
    }
  }

  static async getAuthors(req: Request, res: Response): Promise<void> {
    try {
      const authors = await ArticleService.getAuthors();

      const response: ApiResponse = {
        success: true,
        data: authors,
        message: req.t('authors.retrieved_successfully'),
        timestamp: new Date()
      };

      res.json(response);
    } catch (error) {
      console.error('Error getting authors:', error);
      const response: ApiResponse = {
        success: false,
        error: req.t('authors.error_retrieving'),
        timestamp: new Date()
      };
      res.status(500).json(response);
    }
  }

  static async downloadArticle(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: req.t('articles.id_required'),
          timestamp: new Date()
        };
        res.status(400).json(response);
        return;
      }

      const article = await ArticleService.getArticleById(id);

      if (!article) {
        const response: ApiResponse = {
          success: false,
          error: req.t('articles.not_found'),
          timestamp: new Date()
        };
        res.status(404).json(response);
        return;
      }

      if (!article.pdfUrl) {
        const response: ApiResponse = {
          success: false,
          error: req.t('articles.pdf_not_available'),
          timestamp: new Date()
        };
        res.status(404).json(response);
        return;
      }

      // Increment download count
      await ArticleService.incrementDownloads(id);

      const response: ApiResponse = {
        success: true,
        data: {
          downloadUrl: article.pdfUrl,
          title: article.title
        },
        message: req.t('articles.download_initiated'),
        timestamp: new Date()
      };

      res.json(response);
    } catch (error) {
      console.error('Error downloading article:', error);
      const response: ApiResponse = {
        success: false,
        error: req.t('articles.error_downloading'),
        timestamp: new Date()
      };
      res.status(500).json(response);
    }
  }
}