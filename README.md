# Blissful Bangles

Production full-stack website for **Blissful Bangles** (Indira Nagar, Collector Office, Krishnagiri, Tamil Nadu) offering glass bangles, stone bangles, rain drop bangles, heart bangles, anti-tarnish collections, and customized valaikappu bangles with delivery across India.

- **Phone / WhatsApp:** +91 91506 53410
- **Email:** raguvino1817@gmail.com
- **Instagram:** [@blissful_bangles_drops_](https://www.instagram.com/blissful_bangles_drops_)

## Architecture

```
├── backend/    # Node.js + Express 5 + TypeScript + SQLite (node:sqlite) REST API
│   ├── src/
│   │   ├── config.ts
│   │   ├── db.ts
│   │   ├── middleware/security.ts
│   │   ├── routes/api.ts
│   │   ├── utils/whatsapp.ts
│   │   ├── validators/schemas.ts
│   │   └── server.ts
│   └── tests/security-and-api.test.ts
└── frontend/   # Next.js 15 App Router + TypeScript + Tailwind CSS v4 + Framer Motion
    ├── public/images/
    └── src/
        ├── app/              # /, /collections, /about, /support, sitemap, robots, manifest
        ├── components/
        │   ├── layout/       # Header, Footer
        │   ├── motion/       # Tasteful jewelry-inspired motion primitives
        │   ├── preloader/    # BlissfulPreloader.tsx + drawPreloader.ts
        │   └── sections/     # HomeShowcase, CollectionsBrowser, WhatsAppSupportForm, SizeGuide, FAQ
        └── lib/              # api client, constants, fallback data, types
```

## Quick Start

### 1. Backend API
```bash
cd backend
cp .env.example .env
npm install
npm run build
npm test
npm run dev       # runs on http://127.0.0.1:5000
```

### 2. Frontend Storefront
```bash
cd frontend
cp .env.example .env.local
npm install
npm run build
npm run dev       # runs on http://localhost:3000
```

## Security Controls
- **Backend:** Helmet strict CSP/HSTS/`X-Frame-Options: DENY`, exact-origin CORS allowlist, Zod input validation, HTML/control-char sanitization, parameterized SQLite queries, server-pinned WhatsApp `wa.me` redirect builder (prevents open-redirect/phone-spoofing), anti-spam honeypot field, tiered `express-rate-limit` throttling, 24 KB body limits, timing-safe `ADMIN_API_KEY` protection, hidden stack traces in production.
- **Frontend:** Next.js `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS, `poweredByHeader: false`, client & server validation, safe `noopener noreferrer` external links.

## SEO Controls
- Per-page titles, meta descriptions, canonical URLs, Open Graph & Twitter metadata
- Dynamic `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`
- JSON-LD structured data: `JewelryStore` (`LocalBusiness`), `FAQPage`, `BreadcrumbList`
- Semantic heading hierarchy, descriptive `alt` tags, self-hosted Google Fonts (`Cormorant Garamond`, `DM Sans`)
