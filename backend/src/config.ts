import 'dotenv/config';
import path from 'node:path';

function parseOrigins(raw: string | undefined): string[] {
  const defaults = ['http://localhost:3000', 'http://127.0.0.1:3000'];
  if (!raw || raw.trim() === '') return defaults;
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^https?:\/\/[a-zA-Z0-9.-]+(:\d+)?$/.test(s));
}

function sanitizePhone(raw: string | undefined, fallback: string): string {
  const digits = (raw ?? '').replace(/\D/g, '');
  return /^\d{10,15}$/.test(digits) ? digits : fallback;
}

const rawPort = Number.parseInt(process.env.PORT ?? '5000', 10);

export const config = {
  env: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number.isInteger(rawPort) && rawPort > 0 && rawPort < 65536 ? rawPort : 5000,
  host: process.env.HOST ?? '127.0.0.1',
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  whatsappNumber: sanitizePhone(process.env.BUSINESS_WHATSAPP_NUMBER, '919150653410'),
  businessEmail: process.env.BUSINESS_EMAIL?.trim() || 'raguvino1817@gmail.com',
  businessName: process.env.BUSINESS_NAME?.trim() || 'Blissful Bangles',
  databasePath: path.resolve(process.cwd(), process.env.DATABASE_PATH || './data/blissful.sqlite'),
  adminApiKey: process.env.ADMIN_API_KEY?.trim() || '',
} as const;
