import express, { type Express } from 'express';
import { config } from './config.js';
import { getDb } from './db.js';
import {
  apiRateLimiter,
  corsMiddleware,
  errorHandler,
  notFoundHandler,
  securityHeaders,
} from './middleware/security.js';
import { createApiRouter } from './routes/api.js';

export function createApp(dbPath: string = config.databasePath): Express {
  const app = express();

  // Never expose Express stack fingerprinting
  app.disable('x-powered-by');
  // Respect reverse proxy headers safely when deployed behind Nginx/Render/Cloudflare
  app.set('trust proxy', 1);

  // Initialize database on startup
  getDb(dbPath);

  // Security headers, CORS, body limits
  app.use(securityHeaders);
  app.use(corsMiddleware);
  app.use(express.json({ limit: '24kb', strict: true }));
  app.use(express.urlencoded({ extended: false, limit: '24kb' }));

  // Global rate limit for API
  app.use('/api', apiRateLimiter);

  // Mount API routes
  app.use('/api/v1', createApiRouter(dbPath));

  // Root metadata route
  app.get('/', (_req, res) => {
    res.json({
      ok: true,
      name: `${config.businessName} API`,
      version: '1.0.0',
      docs: '/api/v1/health',
    });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const isDirectRun =
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop() ?? 'server.ts');

if (isDirectRun) {
  const app = createApp();
  const server = app.listen(config.port, config.host, () => {
    console.log(
      `[Blissful Bangles API] running at http://${config.host}:${config.port} (${config.env})`
    );
  });

  const shutdown = (signal: string) => {
    console.log(`[Blissful Bangles API] received ${signal}, shutting down gracefully...`);
    server.close(() => process.exit(0));
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
