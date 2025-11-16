import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { errorHandler } from '../middleware/errorHandler';
import songRoutes from '../routes/songRoutes';
import playlistRoutes from '../routes/playlistRoutes';

export const createApp = (): Application => {
  const app = express();

  // Security middleware
  app.use(helmet());
  app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true
  }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
    message: 'Too many requests from this IP, please try again later.'
  });
  app.use('/api/', limiter);

  // Body parsing and compression
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(compression());

  // Static files for uploads
  app.use('/uploads', express.static('uploads'));

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // API routes
  app.use('/api/songs', songRoutes);
  app.use('/api/playlists', playlistRoutes);

  // Error handling
  app.use(errorHandler);

  return app;
};
