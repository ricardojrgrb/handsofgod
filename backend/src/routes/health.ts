import { Router, Request, Response } from 'express';

const router = Router();

/**
 * @route   GET /api/health
 * @desc    Health check endpoint
 * @access  Public
 */
router.get('/', (_req: Request, res: Response) => {
  const healthCheck = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: new Date(),
    service: 'Hands of God Terminal API',
    version: '1.0.0',
    environment: process.env['NODE_ENV'] || 'development'
  };

  try {
    res.status(200).json(healthCheck);
  } catch (error) {
    healthCheck.message = 'Error';
    res.status(503).json(healthCheck);
  }
});

export { router as healthRouter };