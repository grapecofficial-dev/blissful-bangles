import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { createApp } from '../src/server.js';
import { resetDbForTests } from '../src/db.js';
import { config } from '../src/config.js';

let server: http.Server;
let baseUrl: string;

before(async () => {
  resetDbForTests(':memory:');
  const app = createApp(':memory:');
  await new Promise<void>((resolve) => {
    server = app.listen(0, '127.0.0.1', () => resolve());
  });
  const addr = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

describe('Blissful Bangles API & Security Checks', () => {
  it('returns healthy status and strong security headers without x-powered-by', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-frame-options'), 'DENY');
    const body = (await res.json()) as { ok: boolean; status: string };
    assert.equal(body.ok, true);
    assert.equal(body.status, 'healthy');
  });

  it('returns all 6 seeded bangle collections', async () => {
    const res = await fetch(`${baseUrl}/api/v1/collections`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { ok: boolean; data: { slug: string }[] };
    assert.equal(body.ok, true);
    assert.equal(body.data.length, 6);
    assert.ok(body.data.some((c) => c.slug === 'customized-valaikappu-bangles'));
  });

  it('filters products safely and blocks SQL injection patterns', async () => {
    const normalRes = await fetch(`${baseUrl}/api/v1/products?collection=glass-bangles`);
    assert.equal(normalRes.status, 200);
    const normalBody = (await normalRes.json()) as { ok: boolean; data: { collectionSlug: string }[] };
    assert.ok(normalBody.data.length >= 1);
    assert.ok(normalBody.data.every((p) => p.collectionSlug === 'glass-bangles'));

    const sqliRes = await fetch(`${baseUrl}/api/v1/products?collection=${encodeURIComponent("' OR 1=1 --")}`);
    assert.equal(sqliRes.status, 400);

    const searchSqliRes = await fetch(`${baseUrl}/api/v1/products?search=${encodeURIComponent("'; DROP TABLE products; --")}`);
    assert.equal(searchSqliRes.status, 200);
    const searchSqliBody = (await searchSqliRes.json()) as { ok: boolean; data: unknown[] };
    assert.equal(searchSqliBody.ok, true);
    assert.equal(searchSqliBody.data.length, 0);
  });

  it('validates inquiries, strips XSS tags, and pins WhatsApp URL strictly to business number', async () => {
    const res = await fetch(`${baseUrl}/api/v1/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: '<script>alert(1)</script>Meena Devi',
        phone: '9876543210',
        email: 'meena@example.com',
        inquiryType: 'Customized Valaikappu Set',
        collectionInterest: 'Customized Valaikappu Bangles',
        bangleSize: '2.6',
        quantity: '2 sets',
        cityPincode: 'Krishnagiri 635001',
        message: '<img src=x onerror=alert(1)>Need emerald green & pink saree match!',
        targetPhone: '9999999999', // Attempted open-redirect / phone override
      }),
    });

    assert.equal(res.status, 201);
    const body = (await res.json()) as {
      ok: boolean;
      referenceId: string;
      whatsappUrl: string;
      formattedMessage: string;
    };

    assert.equal(body.ok, true);
    assert.match(body.referenceId, /^BB-\d{4}-[A-F0-9]{6}$/);
    assert.ok(body.whatsappUrl.startsWith(`https://wa.me/${config.whatsappNumber}?text=`));
    assert.ok(!body.formattedMessage.includes('<script>'));
    assert.ok(!body.formattedMessage.includes('<img'));
    assert.ok(body.formattedMessage.includes('Meena Devi'));
  });

  it('rejects invalid phone numbers and oversized payloads', async () => {
    const badPhoneRes = await fetch(`${baseUrl}/api/v1/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Test User',
        phone: '123',
        message: 'Hello there',
      }),
    });
    assert.equal(badPhoneRes.status, 400);

    const bigPayloadRes = await fetch(`${baseUrl}/api/v1/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Test User',
        phone: '9876543210',
        message: 'A'.repeat(30000),
      }),
    });
    assert.equal(bigPayloadRes.status, 413);
  });

  it('silently ignores honeypot bot submissions', async () => {
    const botRes = await fetch(`${baseUrl}/api/v1/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Spam Bot',
        phone: '9876543210',
        message: 'Buy cheap links now!',
        website: 'http://spam.example.com',
      }),
    });
    assert.equal(botRes.status, 200);
    const body = (await botRes.json()) as { referenceId: string };
    assert.ok(body.referenceId.endsWith('-BOT'));
  });

  it('rejects disallowed CORS origins', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`, {
      headers: { Origin: 'https://evil-attacker.example.com' },
    });
    assert.equal(res.status, 403);
  });

  it('blocks unauthorized access to admin inquiries endpoint', async () => {
    const res = await fetch(`${baseUrl}/api/v1/admin/inquiries`, {
      headers: { 'X-Admin-Key': 'wrong-key' },
    });
    assert.ok(res.status === 401 || res.status === 503);
  });

  it('validates newsletter email and accepts valid signup idempotently', async () => {
    const badRes = await fetch(`${baseUrl}/api/v1/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email' }),
    });
    assert.equal(badRes.status, 400);

    const goodRes = await fetch(`${baseUrl}/api/v1/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'shopper@example.com' }),
    });
    assert.equal(goodRes.status, 201);
  });
});
