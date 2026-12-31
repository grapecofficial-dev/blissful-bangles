import type { NextConfig } from 'next';

const rawApiOrigin = process.env.NEXT_PUBLIC_API_URL?.trim() || '';
const isExportBuild = process.env.NEXT_STATIC_EXPORT === '1';
const isProd = process.env.NODE_ENV === 'production';

const connectOrigins = Array.from(
  new Set([
    "'self'",
    ...(rawApiOrigin ? [rawApiOrigin.replace(/\/api\/v1\/?$/, '')] : []),
    ...(!isProd ? ['http://localhost:5000', 'http://127.0.0.1:5000'] : []),
  ])
).join(' ');

const cspDirectives = [
  "default-src 'self'",
  isProd
    ? "script-src 'self' 'unsafe-inline'"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src ${connectOrigins}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me",
  "object-src 'none'",
].join('; ');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  ...(isExportBuild ? { output: 'export' as const } : {}),
  images: {
    unoptimized: true,
  },
  ...(!isExportBuild
    ? {
        async headers() {
          return [
            {
              source: '/(.*)',
              headers: [
                { key: 'Content-Security-Policy', value: cspDirectives },
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'X-Frame-Options', value: 'DENY' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                {
                  key: 'Permissions-Policy',
                  value: 'camera=(), microphone=(), geolocation=()',
                },
                { key: 'X-DNS-Prefetch-Control', value: 'on' },
                {
                  key: 'Strict-Transport-Security',
                  value: 'max-age=31536000; includeSubDomains',
                },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
