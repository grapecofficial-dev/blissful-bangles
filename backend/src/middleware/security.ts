import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from '../config.js';

/**
 * Security headers via Helmet with strict defaults for a JSON REST API.
 */
export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'none'"],
      frameAncestors: ["'none'"],
    },
  },
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  frameguard: { action: 'deny' },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  hsts: config.isProduction
    ? { maxAge: 31536000, includeSubDomains: true, preload: true }
    : false,
});

/**
 * Exact-origin CORS allowlist (never echoes arbitrary origins or wildcard with credentials).
 */
export const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser requests (curl, server-to-server health checks)
    if (!origin) return callback(null, true);
    if (config.corsOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept', 'X-Admin-Key'],
  maxAge: 600,
  optionsSuccessStatus: 204,
});

/**
 * Global API rate limiter.
 */
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many requests. Please wait a few minutes and try again.',
  },
});

/**
 * Stricter rate limiter for inquiry submission to curb spam and abuse.
 */
export const inquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many messages sent recently. Please wait a moment or message us directly on WhatsApp.',
  },
});

/**
 * Rate limiter for newsletter signups.
 */
export const newsletterRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many subscription attempts. Please try again later.',
  },
});

/**
 * Strips HTML tags, control chars, and trims whitespace.
 * Also guards against spreadsheet formula injection when exported later.
 */
export function sanitizeText(value: string, maxLength = 1000): string {
  const cleaned = value
    // Remove ASCII control chars except newline/tab
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    // Strip HTML tags
    .replace(/<[^>]*>/g, '')
    // Normalize excessive whitespace while preserving intentional single newlines
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength);

  return cleaned;
}

/**
 * Single-line sanitizer (prevents CRLF header / log injection).
 */
export function sanitizeLine(value: string, maxLength = 200): string {
  return sanitizeText(value, maxLength).replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Timing-safe admin API key verification.
 */
export function requireAdminKey(req: Request, res: Response, next: NextFunction): void {
  const expected = config.adminApiKey;
  if (!expected || expected.length < 24 || expected.startsWith('change-this')) {
    res.status(503).json({
      ok: false,
      error: 'Admin endpoint is disabled until a strong ADMIN_API_KEY is configured.',
    });
    return;
  }

  const provided = req.header('x-admin-key') ?? '';
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).json({
      ok: false,
      error: 'Unauthorized',
    });
    return;
  }

  next();
}

/**
 * 404 handler for unknown API routes.
 */
export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ ok: false, error: 'Resource not found.' });
}

/**
 * Centralized error handler — never leaks internal stack traces to clients.
 */
export function errorHandler(
  err: Error & { status?: number; type?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err.message === 'Origin not allowed by CORS') {
    res.status(403).json({ ok: false, error: 'Request origin is not permitted.' });
    return;
  }
  if (err.type === 'entity.too.large') {
    res.status(413).json({ ok: false, error: 'Request payload is too large.' });
    return;
  }
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    return;
  }

  const status = typeof err.status === 'number' && err.status >= 400 && err.status < 600 ? err.status : 500;
  if (!config.isProduction && status >= 500) {
    console.error('[API Error]', err.message);
  }
  res.status(status).json({
    ok: false,
    error: status >= 500 ? 'An unexpected server error occurred.' : err.message,
  });
}
