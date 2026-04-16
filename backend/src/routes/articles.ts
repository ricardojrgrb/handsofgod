import { Router } from 'express';
import { ArticleController } from '../controllers/ArticleController';

const router = Router();

/**
 * @route   GET /api/articles
 * @desc    Get all articles
 * @access  Public
 */
router.get('/', ArticleController.getAllArticles);

/**
 * @route   GET /api/articles/search
 * @desc    Search articles with filters
 * @access  Public
 * @params  query, language, categoryId, authorName, keywords, sortBy, sortOrder, page, limit
 */
router.get('/search', ArticleController.searchArticles);

/**
 * @route   GET /api/articles/categories
 * @desc    Get all categories
 * @access  Public
 */
router.get('/categories', ArticleController.getCategories);

/**
 * @route   GET /api/articles/authors
 * @desc    Get all authors
 * @access  Public
 */
router.get('/authors', ArticleController.getAuthors);

/**
 * @route   GET /api/articles/:id
 * @desc    Get article by ID
 * @access  Public
 */
router.get('/:id', ArticleController.getArticleById);

/**
 * @route   POST /api/articles/:id/download
 * @desc    Increment download count and get download URL
 * @access  Public
 */
router.post('/:id/download', ArticleController.downloadArticle);

export { router as articlesRouter };