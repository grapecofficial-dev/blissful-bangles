import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { config } from '../config.js';
import {
  getDb,
  mapCollectionRow,
  mapFaqRow,
  mapProductRow,
  mapTestimonialRow,
} from '../db.js';
import {
  inquiryRateLimiter,
  newsletterRateLimiter,
  requireAdminKey,
  sanitizeLine,
  sanitizeText,
} from '../middleware/security.js';
import {
  inquirySchema,
  newsletterSchema,
  productQuerySchema,
  slugSchema,
} from '../validators/schemas.js';
import { buildWhatsAppInquiryLink } from '../utils/whatsapp.js';

export function createApiRouter(dbPath: string): Router {
  const router = Router();

  router.get('/health', (_req: Request, res: Response) => {
    const db = getDb(dbPath);
    db.prepare('SELECT 1').get();
    res.json({
      ok: true,
      service: 'blissful-bangles-api',
      status: 'healthy',
      timestamp: new Date().toISOString(),
    });
  });

  router.get('/collections', (_req: Request, res: Response) => {
    const db = getDb(dbPath);
    const rows = db
      .prepare(
        `SELECT c.*, COUNT(p.id) as item_count
         FROM collections c
         LEFT JOIN products p ON p.collection_slug = c.slug
         GROUP BY c.id
         ORDER BY c.display_order ASC`
      )
      .all();

    res.json({
      ok: true,
      data: rows.map((r) => mapCollectionRow(r, Number(r.item_count ?? 0))),
    });
  });

  router.get('/collections/:slug', (req: Request, res: Response) => {
    const parsedSlug = slugSchema.safeParse(req.params.slug);
    if (!parsedSlug.success) {
      res.status(400).json({ ok: false, error: 'Invalid collection identifier.' });
      return;
    }

    const db = getDb(dbPath);
    const row = db
      .prepare('SELECT * FROM collections WHERE slug = ?')
      .get(parsedSlug.data);

    if (!row) {
      res.status(404).json({ ok: false, error: 'Collection not found.' });
      return;
    }

    const products = db
      .prepare(
        `SELECT p.*, c.name as collection_name
         FROM products p
         JOIN collections c ON c.slug = p.collection_slug
         WHERE p.collection_slug = ?
         ORDER BY p.display_order ASC`
      )
      .all(parsedSlug.data)
      .map(mapProductRow);

    res.json({
      ok: true,
      data: {
        collection: mapCollectionRow(row, products.length),
        products,
      },
    });
  });

  router.get('/products', (req: Request, res: Response) => {
    const parsed = productQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: 'Invalid query parameters.',
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { collection, featured, search, sort, minPrice, maxPrice, limit } = parsed.data;
    const where: string[] = [];
    const params: (string | number)[] = [];

    if (collection) {
      where.push('p.collection_slug = ?');
      params.push(collection);
    }
    if (featured === 'true') {
      where.push('p.is_featured = 1');
    } else if (featured === 'false') {
      where.push('p.is_featured = 0');
    }
    if (typeof minPrice === 'number') {
      where.push('p.price_inr >= ?');
      params.push(minPrice);
    }
    if (typeof maxPrice === 'number') {
      where.push('p.price_inr <= ?');
      params.push(maxPrice);
    }
    if (search) {
      const safeLike = `%${sanitizeLine(search, 80).replace(/[%_\\]/g, '\\$&')}%`;
      where.push(
        "(p.name LIKE ? ESCAPE '\\' OR p.short_description LIKE ? ESCAPE '\\' OR p.material LIKE ? ESCAPE '\\' OR c.name LIKE ? ESCAPE '\\')"
      );
      params.push(safeLike, safeLike, safeLike, safeLike);
    }

    const orderMap: Record<typeof sort, string> = {
      featured: 'p.is_featured DESC, p.display_order ASC',
      'price-asc': 'p.price_inr ASC, p.display_order ASC',
      'price-desc': 'p.price_inr DESC, p.display_order ASC',
      newest: 'p.is_new_arrival DESC, p.id DESC',
    };

    const sql = `
      SELECT p.*, c.name as collection_name
      FROM products p
      JOIN collections c ON c.slug = p.collection_slug
      ${where.length > 0 ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY ${orderMap[sort]}
      LIMIT ?
    `;

    params.push(limit);
    const db = getDb(dbPath);
    const rows = db.prepare(sql).all(...params);

    res.json({
      ok: true,
      count: rows.length,
      data: rows.map(mapProductRow),
    });
  });

  router.get('/products/:slug', (req: Request, res: Response) => {
    const parsedSlug = slugSchema.safeParse(req.params.slug);
    if (!parsedSlug.success) {
      res.status(400).json({ ok: false, error: 'Invalid product identifier.' });
      return;
    }

    const db = getDb(dbPath);
    const row = db
      .prepare(
        `SELECT p.*, c.name as collection_name
         FROM products p
         JOIN collections c ON c.slug = p.collection_slug
         WHERE p.slug = ?`
      )
      .get(parsedSlug.data);

    if (!row) {
      res.status(404).json({ ok: false, error: 'Product not found.' });
      return;
    }

    res.json({ ok: true, data: mapProductRow(row) });
  });

  router.get('/faqs', (req: Request, res: Response) => {
    const category = typeof req.query.category === 'string' ? sanitizeLine(req.query.category, 40) : '';
    const db = getDb(dbPath);
    const rows = category
      ? db.prepare('SELECT * FROM faqs WHERE category = ? ORDER BY display_order ASC').all(category)
      : db.prepare('SELECT * FROM faqs ORDER BY display_order ASC').all();

    res.json({
      ok: true,
      data: rows.map(mapFaqRow),
    });
  });

  router.get('/testimonials', (_req: Request, res: Response) => {
    const db = getDb(dbPath);
    const rows = db.prepare('SELECT * FROM testimonials ORDER BY display_order ASC').all();
    res.json({
      ok: true,
      data: rows.map(mapTestimonialRow),
    });
  });

  router.post('/inquiries', inquiryRateLimiter, (req: Request, res: Response) => {
    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const input = parsed.data;

    // Silent drop for bots filling hidden honeypot field
    if (input.website && input.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: `BB-${new Date().getFullYear()}-BOT`,
        whatsappUrl: `https://wa.me/${config.whatsappNumber}`,
        formattedMessage: '',
      });
      return;
    }

    const cleanName = sanitizeLine(input.fullName, 80);
    const cleanPhone = sanitizeLine(input.phone, 20);
    const cleanEmail = sanitizeLine(input.email ?? '', 120);
    const cleanInquiryType = sanitizeLine(input.inquiryType, 60);
    const cleanCollection = sanitizeLine(input.collectionInterest || 'Not sure yet', 80);
    const cleanSize = sanitizeLine(input.bangleSize || 'Need help measuring', 40);
    const cleanQty = sanitizeLine(input.quantity || '', 40);
    const cleanCity = sanitizeLine(input.cityPincode || '', 80);
    const cleanMessage = sanitizeText(input.message, 1000);

    const referenceId = `BB-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const db = getDb(dbPath);
    db.prepare(
      `INSERT INTO inquiries (
        reference_id, full_name, phone, email, inquiry_type,
        collection_interest, bangle_size, quantity, city_pincode, message
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      referenceId,
      cleanName,
      cleanPhone,
      cleanEmail,
      cleanInquiryType,
      cleanCollection,
      cleanSize,
      cleanQty,
      cleanCity,
      cleanMessage
    );

    const { formattedMessage, whatsappUrl } = buildWhatsAppInquiryLink({
      referenceId,
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      inquiryType: cleanInquiryType,
      collectionInterest: cleanCollection,
      bangleSize: cleanSize,
      quantity: cleanQty,
      cityPincode: cleanCity,
      message: cleanMessage,
    });

    res.status(201).json({
      ok: true,
      referenceId,
      whatsappUrl,
      formattedMessage,
    });
  });

  router.post('/newsletter', newsletterRateLimiter, (req: Request, res: Response) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      res.status(200).json({ ok: true, message: 'Thank you for subscribing.' });
      return;
    }

    const db = getDb(dbPath);
    db.prepare('INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)').run(
      sanitizeLine(parsed.data.email, 120)
    );

    res.status(201).json({
      ok: true,
      message: 'You are subscribed to new bangle drops and festive offers.',
    });
  });

  router.get('/admin/inquiries', requireAdminKey, (_req: Request, res: Response) => {
    const db = getDb(dbPath);
    const rows = db
      .prepare('SELECT * FROM inquiries ORDER BY id DESC LIMIT 100')
      .all();

    res.json({
      ok: true,
      count: rows.length,
      data: rows,
    });
  });

  return router;
}
