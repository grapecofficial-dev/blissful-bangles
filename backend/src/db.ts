import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export interface CollectionRecord {
  id: number;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  startingPrice: number;
  itemCount: number;
  highlightTag: string;
  displayOrder: number;
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  collectionSlug: string;
  collectionName: string;
  priceInr: number;
  compareAtPriceInr: number | null;
  shortDescription: string;
  description: string;
  material: string;
  finish: string;
  sizes: string[];
  colors: string[];
  image: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  customizable: boolean;
  displayOrder: number;
}

export interface FaqRecord {
  id: number;
  category: string;
  question: string;
  answer: string;
  displayOrder: number;
}

export interface TestimonialRecord {
  id: number;
  customerName: string;
  city: string;
  collectionBought: string;
  quote: string;
  rating: number;
  displayOrder: number;
}

let dbInstance: DatabaseSync | null = null;

export function getDb(dbPath: string): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  initSchema(db);
  seedDatabase(db);

  dbInstance = db;
  return db;
}

export function resetDbForTests(dbPath = ':memory:'): DatabaseSync {
  if (dbInstance) {
    try {
      dbInstance.close();
    } catch {
      // ignore close error during test reset
    }
    dbInstance = null;
  }
  return getDb(dbPath);
}

function initSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS collections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      image TEXT NOT NULL,
      starting_price INTEGER NOT NULL,
      highlight_tag TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      collection_slug TEXT NOT NULL,
      price_inr INTEGER NOT NULL,
      compare_at_price_inr INTEGER,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      material TEXT NOT NULL,
      finish TEXT NOT NULL,
      sizes_json TEXT NOT NULL,
      colors_json TEXT NOT NULL,
      image TEXT NOT NULL,
      is_featured INTEGER NOT NULL DEFAULT 0,
      is_new_arrival INTEGER NOT NULL DEFAULT 0,
      in_stock INTEGER NOT NULL DEFAULT 1,
      customizable INTEGER NOT NULL DEFAULT 0,
      display_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (collection_slug) REFERENCES collections(slug) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      question TEXT UNIQUE NOT NULL,
      answer TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      city TEXT NOT NULL,
      collection_bought TEXT NOT NULL,
      quote TEXT UNIQUE NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      display_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_id TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      inquiry_type TEXT NOT NULL,
      collection_interest TEXT NOT NULL DEFAULT '',
      bangle_size TEXT NOT NULL DEFAULT '',
      quantity TEXT NOT NULL DEFAULT '',
      city_pincode TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedDatabase(db: DatabaseSync): void {
  const existingCollections = db.prepare('SELECT COUNT(*) as count FROM collections').get() as { count: number };
  if (existingCollections.count === 0) {
    const insertCollection = db.prepare(`
      INSERT INTO collections (slug, name, short_description, description, image, starting_price, highlight_tag, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const collections = [
      [
        'glass-bangles',
        'Glass Bangles',
        'Glossy festive hues with classic chime',
        'Lightweight, high-gloss Indian glass bangles crafted in timeless bridal reds, blush pinks, ivory pearls, and temple greens for everyday grace and festive stacks.',
        '/images/col-glass.webp',
        149,
        'Bestseller',
        1,
      ],
      [
        'stone-bangles',
        'Stone Bangles',
        'Zircon & Kundan shimmer for celebrations',
        'Hand-set stone bangles finished in warm rose gold and antique tones. Designed to pair effortlessly with silk sarees, half-sarees, and bridal lehengas.',
        '/images/col-stone.webp',
        299,
        'Bridal Favourite',
        2,
      ],
      [
        'rain-drop-bangles',
        'Rain Drop Bangles',
        'Frosted crystal shimmer with silky feel',
        'Our signature rain drop glass bangles catch natural daylight with fine micro-droplet shimmer and velvety matte undertones across curated pastel and jewel shades.',
        '/images/col-raindrop.webp',
        199,
        'Trending',
        3,
      ],
      [
        'heart-bangles',
        'Heart Bangles',
        'Delicate romantic silhouettes for gifting',
        'Sleek everyday bangles accented with subtle sculpted hearts and hinged comfort clasps — thoughtful keepsakes for birthdays, anniversaries, and self-gifting.',
        '/images/col-heart.webp',
        249,
        'Gift Pick',
        4,
      ],
      [
        'anti-tarnish-collections',
        'Anti-Tarnish Collections',
        'Sweat & water resistant everyday shine',
        'Durable PVD-coated stainless steel cuffs and slim stacking bangles made for daily wear across Indian weather without fading, greening, or losing lustre.',
        '/images/col-antitarnish.webp',
        349,
        'Daily Wear',
        5,
      ],
      [
        'customized-valaikappu-bangles',
        'Customized Valaikappu Bangles',
        'Tailored saree-matched baby shower sets',
        'Bespoke South Indian valaikappu bangle stacks matched to your saree shades — combining traditional green and red glass, pearl dividers, zari wraps, and bulk return-gift boxes.',
        '/images/col-valaikappu.webp',
        499,
        'Custom Made',
        6,
      ],
    ] as const;

    for (const c of collections) {
      insertCollection.run(...c);
    }
  }

  const existingProducts = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
  if (existingProducts.count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (
        slug, name, collection_slug, price_inr, compare_at_price_inr,
        short_description, description, material, finish,
        sizes_json, colors_json, image, is_featured, is_new_arrival,
        in_stock, customizable, display_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const products = [
      [
        'blush-velvet-glass-stack',
        'Blush Pearl Glass Stack',
        'glass-bangles',
        249,
        320,
        'Set of 12 glossy blush, wine & pearl glass bangles',
        'A harmonious 12-bangle stack blending soft blush pink, deep rose wine, and warm ivory-pearl glass rims. Comfortably smooth interior for all-day festive wear.',
        'Hand-finished soda-lime glass',
        'High-gloss pearl rim',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8', '2.10']),
        JSON.stringify(['Blush Pink', 'Deep Rose', 'Ivory Pearl']),
        '/images/col-glass.webp',
        1,
        1,
        1,
        1,
        1,
      ],
      [
        'rose-zircon-bridal-kada',
        'Rose Zircon Bridal Set',
        'stone-bangles',
        599,
        799,
        'Pair of hand-set rose gold stone bridal kadas',
        'Elaborately paved with clear cubic zirconia and blush-toned accent stones bordered by tiny faux pearls. Built on a lightweight alloy base for effortless bridal styling.',
        'Rose gold-plated alloy & zircon stones',
        'Warm rose polish',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8']),
        JSON.stringify(['Rose Gold', 'Blush Quartz']),
        '/images/col-stone.webp',
        1,
        1,
        1,
        0,
        2,
      ],
      [
        'morning-dew-raindrop-set',
        'Morning Dew Rain Drop Set',
        'rain-drop-bangles',
        299,
        390,
        '24-piece frosted shimmer rain drop glass bangles',
        'Signature textured rain drop finish in delicate mauve, dusty rose, champagne, and ivory tones. Light, breezy sparkle ideal for daytime functions and silk cotton sarees.',
        'Micro-beaded frosted glass',
        'Satin rain drop shimmer',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8', '2.10']),
        JSON.stringify(['Dusty Rose', 'Mauve', 'Champagne', 'Ivory']),
        '/images/col-raindrop.webp',
        1,
        1,
        1,
        1,
        3,
      ],
      [
        'sweetheart-hinged-cuff',
        'Sweetheart Hinged Rose Cuff',
        'heart-bangles',
        349,
        450,
        'Anti-tarnish rose gold bangle with sculpted heart',
        'A minimal oval hinged bangle featuring a polished mini heart motif that catches the light subtly. Easy clasp opening fits wrists smoothly without squeezing over the knuckles.',
        '316L stainless steel, 18K rose PVD',
        'Mirror rose gold',
        JSON.stringify(['2.4', '2.6', '2.8']),
        JSON.stringify(['Rose Gold']),
        '/images/col-heart.webp',
        1,
        1,
        1,
        0,
        4,
      ],
      [
        'everyday-luxe-trio-cuffs',
        'Everyday Luxe Anti-Tarnish Trio',
        'anti-tarnish-collections',
        799,
        999,
        'Set of 3 waterproof rose & champagne steel bangles',
        'Three complementary everyday profiles — smooth mirror band, satin brushed bar, and twisted rope texture. Sweatproof, perfume-safe, and engineered for daily Indian climates.',
        '316L surgical-grade stainless steel',
        '18K PVD waterproof coating',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8']),
        JSON.stringify(['Rose Gold', 'Champagne Gold']),
        '/images/col-antitarnish.webp',
        1,
        1,
        1,
        0,
        5,
      ],
      [
        'traditional-valaikappu-grand-set',
        'Traditional Valaikappu Custom Box',
        'customized-valaikappu-bangles',
        899,
        1199,
        '36-bangle saree-matched set with silk & pearl wraps',
        'Curated specially for the mom-to-be. Includes traditional emerald green and rani pink glass bangles paired with antique gold zari wraps, pearl dividers, and optional keepsake gift wrapping.',
        'Traditional glass, silk thread & pearl beads',
        'Custom saree-matched finish',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8', '2.10']),
        JSON.stringify(['Emerald Green', 'Rani Pink', 'Antique Gold']),
        '/images/col-valaikappu.webp',
        1,
        1,
        1,
        1,
        6,
      ],
      [
        'temple-ivory-glass-dozen',
        'Ivory & Antique Gold Glass Set',
        'glass-bangles',
        179,
        240,
        '12-piece ivory matte glass with fine gold rims',
        'Minimal ivory glass bangles traced with subtle golden edgework — pairs seamlessly with Kerala kasavu sarees, pastel organzas, or as spacers inside stone stacks.',
        'Artisan glass',
        'Matte ivory & gold edge',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8', '2.10']),
        JSON.stringify(['Ivory', 'Antique Gold']),
        '/images/editorial-bridal-hands.webp',
        0,
        0,
        1,
        1,
        7,
      ],
      [
        'kundan-blush-spacer-pair',
        'Kundan Blush Spacer Pair',
        'stone-bangles',
        399,
        520,
        'Slim pearl-trimmed stone spacer bangles (pair)',
        'Two delicate spacer bangles designed to elevate any plain glass or velvet stack. Feather-light comfort with secure bezel-set blush stones.',
        'Brass alloy, bezel stones & faux pearls',
        'Muted rose gold',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8']),
        JSON.stringify(['Rose Gold', 'Blush Pink']),
        '/images/col-stone.webp',
        0,
        0,
        1,
        0,
        8,
      ],
      [
        'twilight-mauve-raindrop-set',
        'Twilight Mauve Rain Drop Dozen',
        'rain-drop-bangles',
        199,
        260,
        '12-piece shimmering mauve & champagne glass set',
        'A soft monochromatic palette of dusky mauve and champagne rain drop bangles — effortless day-to-evening elegance that complements every skin tone.',
        'Frosted rain drop glass',
        'Iridescent soft shimmer',
        JSON.stringify(['2.4', '2.6', '2.8', '2.10']),
        JSON.stringify(['Mauve', 'Champagne']),
        '/images/col-raindrop.webp',
        0,
        0,
        1,
        1,
        9,
      ],
      [
        'double-heart-stack-duo',
        'Double Heart Charm Duo',
        'heart-bangles',
        449,
        580,
        'Twin slim rose gold bangles with twin heart links',
        'Two slender interlocking bands accented by subtle sculpted hearts. Tarnish-resistant finish makes it a cherished daily companion or bridesmaid gift.',
        '316L stainless steel, rose PVD',
        'High-shine rose gold',
        JSON.stringify(['2.4', '2.6', '2.8']),
        JSON.stringify(['Rose Gold']),
        '/images/col-heart.webp',
        0,
        0,
        1,
        0,
        10,
      ],
      [
        'twisted-rope-antitarnish-band',
        'Twisted Rope Slim Bangle',
        'anti-tarnish-collections',
        349,
        450,
        'Single waterproof rope-textured everyday bangle',
        'Delicate braided silhouette that resists water, sweat, and daily wear. Stack it alongside your wristwatch or pair with traditional glass bangles for a modern fusion look.',
        '316L stainless steel',
        '18K champagne PVD',
        JSON.stringify(['2.2', '2.4', '2.6', '2.8']),
        JSON.stringify(['Champagne Gold', 'Rose Gold']),
        '/images/col-antitarnish.webp',
        0,
        0,
        1,
        0,
        11,
      ],
      [
        'valaikappu-return-gift-bundle',
        'Valaikappu Return Gift Pouches',
        'customized-valaikappu-bangles',
        1299,
        1599,
        'Custom set of 10 guest pouches (mixed sizes)',
        'Thoughtfully packed traditional glass bangle guest favors tied with satin ribbons for baby showers, weddings, and festive functions. Bulk pricing available on WhatsApp.',
        'Assorted glossy glass bangles',
        'Festive satin ribbon pouch',
        JSON.stringify(['Multiple sizes (Bulk/Event)']),
        JSON.stringify(['Green & Red', 'Custom Saree Shades']),
        '/images/editorial-packaging.webp',
        0,
        0,
        1,
        1,
        12,
      ],
    ] as const;

    for (const p of products) {
      insertProduct.run(...p);
    }
  }

  const existingFaqs = db.prepare('SELECT COUNT(*) as count FROM faqs').get() as { count: number };
  if (existingFaqs.count === 0) {
    const insertFaq = db.prepare(`
      INSERT INTO faqs (category, question, answer, display_order)
      VALUES (?, ?, ?, ?)
    `);

    const faqs = [
      [
        'Ordering',
        'How do I place an order with Blissful Bangles?',
        'Browse your favourite collections, pick your bangle size (2.2 to 2.10), and tap "Order on WhatsApp" or submit the form on our Customer Support page. We confirm colour matching, stock, and payment directly on WhatsApp for a personal, hassle-free experience.',
        1,
      ],
      [
        'Customization',
        'Can you customize valaikappu bangles to match my saree?',
        'Yes! Share a clear daylight photo of your saree on WhatsApp (+91 91506 53410). We curate glass bangles, silk-thread wraps, pearl dividers, and stone accents to match your exact shade — plus return-gift pouches for guests.',
        2,
      ],
      [
        'Shipping',
        'Do you deliver across India, and how are fragile glass bangles packed?',
        'We ship pan-India from Krishnagiri, Tamil Nadu. Every glass bangle set is individually cushioned in multi-layer bubble wrap inside sturdy rigid boxes to prevent transit damage. Orders usually dispatch within 1–2 working days (3–5 days for customized sets).',
        3,
      ],
      [
        'Quality & Care',
        'Are your anti-tarnish bangles truly water and sweat resistant?',
        'Our anti-tarnish collection uses 316L stainless steel with PVD gold/rose-gold coating designed for everyday Indian humidity and occasional water exposure. Wipe gently with a soft dry cloth after wearing and store separately to keep the mirror sheen bright for years.',
        4,
      ],
      [
        'Sizing',
        'How do I find my correct Indian bangle size?',
        'Measure the inner diameter of a bangle you already wear comfortably with a ruler: 2.2 is 5.4 cm, 2.4 is 5.7 cm, 2.6 is 6.0 cm, 2.8 is 6.4 cm, and 2.10 is 6.7 cm. If you are between sizes, we recommend sizing up for glass bangles or sending us a photo with a ruler on WhatsApp.',
        5,
      ],
      [
        'Returns',
        'What if a bangle arrives damaged during delivery?',
        'Please record a quick continuous unboxing video from sealing tape to opening. If any glass bangle arrives cracked despite our protective packing, share the video on WhatsApp within 24 hours of delivery and we will gladly arrange a replacement.',
        6,
      ],
    ] as const;

    for (const f of faqs) {
      insertFaq.run(...f);
    }
  }

  const existingTestimonials = db.prepare('SELECT COUNT(*) as count FROM testimonials').get() as { count: number };
  if (existingTestimonials.count === 0) {
    const insertTestimonial = db.prepare(`
      INSERT INTO testimonials (customer_name, city, collection_bought, quote, rating, display_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const testimonials = [
      [
        'Kavya Shree',
        'Krishnagiri',
        'Customized Valaikappu Set',
        'They matched my Kanjeevaram saree shades down to the exact green and muted gold. Every single glass bangle reached safely, and guests loved the return-gift pouches!',
        5,
        1,
      ],
      [
        'Priya Darshini',
        'Bengaluru',
        'Rain Drop & Stone Bangles',
        'I ordered three rain drop stacks and a stone kada pair for my cousin’s engagement. Soft shimmer, neat finish, and way more affordable than local boutiques.',
        5,
        2,
      ],
      [
        'Anitha Rajan',
        'Coimbatore',
        'Anti-Tarnish Collections',
        'Wore the rose gold trio cuffs every single day through monsoon travel and office work — zero dullness or irritation even after months. Truly worth it.',
        5,
        3,
      ],
      [
        'Divya Bharathi',
        'Chennai',
        'Heart Bangles',
        'Ordered two sweetheart cuffs as birthday gifts for my sisters. The blush box packaging and handwritten note made unboxing feel genuinely special.',
        5,
        4,
      ],
    ] as const;

    for (const t of testimonials) {
      insertTestimonial.run(...t);
    }
  }
}

export function mapCollectionRow(row: Record<string, unknown>, itemCount = 0): CollectionRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    shortDescription: String(row.short_description),
    description: String(row.description),
    image: String(row.image),
    startingPrice: Number(row.starting_price),
    itemCount,
    highlightTag: String(row.highlight_tag),
    displayOrder: Number(row.display_order),
  };
}

export function mapProductRow(row: Record<string, unknown>): ProductRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    collectionSlug: String(row.collection_slug),
    collectionName: String(row.collection_name ?? row.collection_slug),
    priceInr: Number(row.price_inr),
    compareAtPriceInr: row.compare_at_price_inr == null ? null : Number(row.compare_at_price_inr),
    shortDescription: String(row.short_description),
    description: String(row.description),
    material: String(row.material),
    finish: String(row.finish),
    sizes: JSON.parse(String(row.sizes_json)) as string[],
    colors: JSON.parse(String(row.colors_json)) as string[],
    image: String(row.image),
    isFeatured: Number(row.is_featured) === 1,
    isNewArrival: Number(row.is_new_arrival) === 1,
    inStock: Number(row.in_stock) === 1,
    customizable: Number(row.customizable) === 1,
    displayOrder: Number(row.display_order),
  };
}

export function mapFaqRow(row: Record<string, unknown>): FaqRecord {
  return {
    id: Number(row.id),
    category: String(row.category),
    question: String(row.question),
    answer: String(row.answer),
    displayOrder: Number(row.display_order),
  };
}

export function mapTestimonialRow(row: Record<string, unknown>): TestimonialRecord {
  return {
    id: Number(row.id),
    customerName: String(row.customer_name),
    city: String(row.city),
    collectionBought: String(row.collection_bought),
    quote: String(row.quote),
    rating: Number(row.rating),
    displayOrder: Number(row.display_order),
  };
}
