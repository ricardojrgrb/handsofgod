import { Article, ArticleSearchFilters, ArticleSearchResult, Author, Journal, Category } from '../types';

// Mock data for development
const mockAuthors: Author[] = [
  {
    id: '1',
    name: 'Dr. Maria Silva',
    email: 'maria@universidade.br',
    affiliation: 'Universidade de São Paulo',
    orcid: '0000-0000-0000-0001'
  },
  {
    id: '2',
    name: 'Prof. John Smith',
    email: 'john.smith@university.edu',
    affiliation: 'Harvard University',
    orcid: '0000-0000-0000-0002'
  },
  {
    id: '3',
    name: 'Dra. Carmen López',
    email: 'carmen@universidad.es',
    affiliation: 'Universidad Complutense de Madrid',
    orcid: '0000-0000-0000-0003'
  }
];

const mockJournals: Journal[] = [
  {
    id: '1',
    name: 'Nature',
    issn: '1476-4687',
    publisher: 'Nature Publishing Group',
    impactFactor: 49.962
  },
  {
    id: '2',
    name: 'Science',
    issn: '1095-9203',
    publisher: 'American Association for the Advancement of Science',
    impactFactor: 47.728
  },
  {
    id: '3',
    name: 'Brazilian Journal of Science',
    issn: '2317-6172',
    publisher: 'Brazilian Science Publishers',
    impactFactor: 2.5
  }
];

const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Ciência da Computação',
    description: 'Artigos relacionados a computação e tecnologia'
  },
  {
    id: '2',
    name: 'Medicina',
    description: 'Artigos médicos e de saúde'
  },
  {
    id: '3',
    name: 'Física',
    description: 'Artigos de física teórica e aplicada'
  },
  {
    id: '4',
    name: 'Biologia',
    description: 'Artigos de biologia e ciências da vida'
  }
];

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Inteligência Artificial na Medicina: Uma Revisão Sistemática',
    abstract: 'Este artigo apresenta uma revisão sistemática sobre o uso de inteligência artificial em aplicações médicas, explorando os avanços recentes e desafios futuros.',
    authors: [mockAuthors[0]!],
    journal: mockJournals[2]!,
    category: mockCategories[1]!,
    keywords: ['inteligência artificial', 'medicina', 'machine learning', 'diagnóstico'],
    language: 'pt',
    doi: '10.1000/182',
    url: 'https://example.com/article1',
    pdfUrl: 'https://example.com/article1.pdf',
    publishedDate: new Date('2023-12-01'),
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2023-12-01'),
    views: 1250,
    downloads: 340,
    sourceWebsite: 'PubMed',
    isActive: true
  },
  {
    id: '2',
    title: 'Machine Learning Applications in Climate Change Research',
    abstract: 'This paper explores the applications of machine learning techniques in understanding and predicting climate change patterns, with focus on data analysis and modeling.',
    authors: [mockAuthors[1]!],
    journal: mockJournals[0]!,
    category: mockCategories[0]!,
    keywords: ['machine learning', 'climate change', 'data analysis', 'modeling'],
    language: 'en',
    doi: '10.1038/s41586-023-06543-2',
    url: 'https://example.com/article2',
    pdfUrl: 'https://example.com/article2.pdf',
    publishedDate: new Date('2023-11-15'),
    createdAt: new Date('2023-11-15'),
    updatedAt: new Date('2023-11-15'),
    views: 2150,
    downloads: 680,
    sourceWebsite: 'Nature',
    isActive: true
  },
  {
    id: '3',
    title: 'Aplicaciones de la Física Cuántica en la Computación',
    abstract: 'Un análisis detallado de cómo la física cuántica está revolucionando el campo de la computación, incluyendo algoritmos cuánticos y sus aplicaciones prácticas.',
    authors: [mockAuthors[2]!],
    journal: mockJournals[1]!,
    category: mockCategories[2]!,
    keywords: ['física cuántica', 'computación cuántica', 'algoritmos', 'tecnología'],
    language: 'es',
    doi: '10.1126/science.adf1234',
    url: 'https://example.com/article3',
    pdfUrl: 'https://example.com/article3.pdf',
    publishedDate: new Date('2023-10-20'),
    createdAt: new Date('2023-10-20'),
    updatedAt: new Date('2023-10-20'),
    views: 890,
    downloads: 210,
    sourceWebsite: 'ScienceMag',
    isActive: true
  }
];

export class ArticleService {
  static async getAllArticles(): Promise<Article[]> {
    // Simulate async operation
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArticles), 100);
    });
  }

  static async getArticleById(id: string): Promise<Article | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const article = mockArticles.find(a => a.id === id);
        resolve(article || null);
      }, 100);
    });
  }

  static async searchArticles(filters: ArticleSearchFilters): Promise<ArticleSearchResult> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filteredArticles = [...mockArticles];

        // Apply filters
        if (filters.query) {
          const query = filters.query.toLowerCase();
          filteredArticles = filteredArticles.filter(article =>
            article.title.toLowerCase().includes(query) ||
            article.abstract.toLowerCase().includes(query) ||
            article.keywords.some(keyword => keyword.toLowerCase().includes(query))
          );
        }

        if (filters.language) {
          filteredArticles = filteredArticles.filter(article => article.language === filters.language);
        }

        if (filters.categoryId) {
          filteredArticles = filteredArticles.filter(article => article.category.id === filters.categoryId);
        }

        if (filters.authorName) {
          const authorQuery = filters.authorName.toLowerCase();
          filteredArticles = filteredArticles.filter(article =>
            article.authors.some(author => author.name.toLowerCase().includes(authorQuery))
          );
        }

        if (filters.keywords && filters.keywords.length > 0) {
          filteredArticles = filteredArticles.filter(article =>
            filters.keywords!.some(keyword =>
              article.keywords.some(articleKeyword =>
                articleKeyword.toLowerCase().includes(keyword.toLowerCase())
              )
            )
          );
        }

        // Apply sorting
        const sortBy = filters.sortBy || 'date';
        const sortOrder = filters.sortOrder || 'desc';

        filteredArticles.sort((a, b) => {
          let aValue: any, bValue: any;

          switch (sortBy) {
            case 'date':
              aValue = a.publishedDate;
              bValue = b.publishedDate;
              break;
            case 'views':
              aValue = a.views;
              bValue = b.views;
              break;
            case 'downloads':
              aValue = a.downloads;
              bValue = b.downloads;
              break;
            default:
              aValue = a.publishedDate;
              bValue = b.publishedDate;
          }

          if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
          } else {
            return aValue < bValue ? 1 : -1;
          }
        });

        // Apply pagination
        const page = filters.page || 1;
        const limit = filters.limit || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

        const total = filteredArticles.length;
        const totalPages = Math.ceil(total / limit);

        resolve({
          articles: paginatedArticles,
          total,
          page,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        });
      }, 150);
    });
  }

  static async getCategories(): Promise<Category[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockCategories), 50);
    });
  }

  static async getAuthors(): Promise<Author[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAuthors), 50);
    });
  }

  static async getJournals(): Promise<Journal[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockJournals), 50);
    });
  }

  static async incrementViews(id: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const article = mockArticles.find(a => a.id === id);
        if (article) {
          article.views++;
        }
        resolve();
      }, 50);
    });
  }

  static async incrementDownloads(id: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const article = mockArticles.find(a => a.id === id);
        if (article) {
          article.downloads++;
        }
        resolve();
      }, 50);
    });
  }
}