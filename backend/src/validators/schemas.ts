import { z } from 'zod';

export const ALLOWED_INQUIRY_TYPES = [
  'General Inquiry',
  'Order Placement',
  'Customized Valaikappu Set',
  'Bulk / Return Gift Order',
  'Size & Fit Help',
  'Delivery & Support',
] as const;

export const ALLOWED_COLLECTIONS = [
  'glass-bangles',
  'stone-bangles',
  'rain-drop-bangles',
  'heart-bangles',
  'anti-tarnish-collections',
  'customized-valaikappu-bangles',
  'Not sure yet',
] as const;

export const ALLOWED_SIZES = [
  '2.2',
  '2.4',
  '2.6',
  '2.8',
  '2.10',
  'Need help measuring',
  'Multiple sizes (Bulk/Event)',
] as const;

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s\-()+]/g, ''))
    .refine((v) => /^(91)?[6-9]\d{9}$/.test(v) || /^\d{10,13}$/.test(v), {
      message: 'Please enter a valid 10-digit Indian mobile number.',
    }),
  email: z
    .string()
    .trim()
    .max(120, 'Email must be 120 characters or fewer.')
    .refine((v) => v === '' || z.string().email().safeParse(v).success, {
      message: 'Please enter a valid email address.',
    })
    .optional()
    .default(''),
  inquiryType: z.enum(ALLOWED_INQUIRY_TYPES).default('General Inquiry'),
  collectionInterest: z.string().trim().max(80).optional().default('Not sure yet'),
  bangleSize: z.string().trim().max(40).optional().default('Need help measuring'),
  quantity: z.string().trim().max(40).optional().default(''),
  cityPincode: z.string().trim().max(80).optional().default(''),
  message: z
    .string()
    .trim()
    .min(5, 'Please write a short message so we can assist you better.')
    .max(1000, 'Message must be 1000 characters or fewer.'),
  // Anti-spam honeypot field — humans never fill this
  website: z.string().max(200).optional().default(''),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(120, 'Email must be 120 characters or fewer.'),
  website: z.string().max(200).optional().default(''),
});

export const productQuerySchema = z.object({
  collection: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]*$/, 'Invalid collection filter.')
    .max(60)
    .optional(),
  featured: z.enum(['true', 'false']).optional(),
  search: z.string().trim().max(80).optional(),
  sort: z.enum(['featured', 'price-asc', 'price-desc', 'newest']).optional().default('featured'),
  minPrice: z.coerce.number().int().min(0).max(100000).optional(),
  maxPrice: z.coerce.number().int().min(0).max(100000).optional(),
  limit: z.coerce.number().int().min(1).max(60).optional().default(40),
});

export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9-]+$/, 'Invalid identifier.');
