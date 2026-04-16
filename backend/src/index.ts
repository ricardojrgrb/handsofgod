import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import middleware from 'i18next-http-middleware';
import dotenv from 'dotenv';
import { articlesRouter } from './routes/articles';
import { healthRouter } from './routes/health';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env['PORT'] || 3000;

// Initialize i18next
i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    lng: 'pt', // default language
    fallbackLng: 'en',
    backend: {
      loadPath: './src/locales/{{lng}}.json'
    },
    detection: {
      order: ['header', 'querystring', 'cookie'],
      caches: false
    },
    interpolation: {
      escapeValue: false
    }
  });

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.'
  }
});

// Middleware
app.use(helmet());
app.use(compression());
app.use(limiter);
app.use(cors({
  origin: process.env['FRONTEND_URL'] || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(middleware.handle(i18next));

// Routes
app.use('/api/health', healthRouter);
app.use('/api/articles', articlesRouter);

// 404 handler
app.use('*', (_req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found on this server.'
  });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env['NODE_ENV'] === 'production' 
      ? 'Something went wrong!' 
      : err.message
  });
});

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`📚 Hands of God Terminal API Ready`);
  console.log(`🌍 Environment: ${process.env['NODE_ENV'] || 'development'}`);
});

export default app;