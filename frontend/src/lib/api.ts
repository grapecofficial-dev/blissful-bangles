import {
  FALLBACK_COLLECTIONS,
  FALLBACK_FAQS,
  FALLBACK_PRODUCTS,
  FALLBACK_TESTIMONIALS,
} from './fallback-data';
import type {
  Collection,
  FaqItem,
  InquiryPayload,
  InquiryResponse,
  Product,
  Testimonial,
} from './types';

const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || '';
const API_BASE = (
  RAW_API_URL || (process.env.NODE_ENV === 'production' ? '' : 'http://127.0.0.1:5000/api/v1')
).replace(/\/$/, '');

async function safeFetchJson<T>(endpoint: string, options?: RequestInit, timeoutMs = 4500): Promise<T | null> {
  if (!API_BASE) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options?.headers ?? {}),
      },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getCollections(): Promise<Collection[]> {
  const json = await safeFetchJson<{ ok: boolean; data: Collection[] }>('/collections');
  return json?.ok && Array.isArray(json.data) && json.data.length > 0
    ? json.data
    : FALLBACK_COLLECTIONS;
}

export async function getProducts(params?: {
  collection?: string;
  featured?: boolean;
  search?: string;
  sort?: string;
}): Promise<Product[]> {
  const q = new URLSearchParams();
  if (params?.collection) q.set('collection', params.collection);
  if (typeof params?.featured === 'boolean') q.set('featured', String(params.featured));
  if (params?.search) q.set('search', params.search);
  if (params?.sort) q.set('sort', params.sort);

  const suffix = q.toString() ? `?${q.toString()}` : '';
  const json = await safeFetchJson<{ ok: boolean; data: Product[] }>(`/products${suffix}`);
  if (json?.ok && Array.isArray(json.data)) return json.data;

  // Fallback filtering keeps the UI responsive if API is temporarily unavailable
  let list = [...FALLBACK_PRODUCTS];
  if (params?.collection) list = list.filter((p) => p.collectionSlug === params.collection);
  if (params?.featured) list = list.filter((p) => p.isFeatured);
  if (params?.search) {
    const s = params.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.shortDescription.toLowerCase().includes(s) ||
        p.collectionName.toLowerCase().includes(s)
    );
  }
  if (params?.sort === 'price-asc') list.sort((a, b) => a.priceInr - b.priceInr);
  if (params?.sort === 'price-desc') list.sort((a, b) => b.priceInr - a.priceInr);
  return list;
}

export async function getFaqs(): Promise<FaqItem[]> {
  const json = await safeFetchJson<{ ok: boolean; data: FaqItem[] }>('/faqs');
  return json?.ok && Array.isArray(json.data) && json.data.length > 0 ? json.data : FALLBACK_FAQS;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const json = await safeFetchJson<{ ok: boolean; data: Testimonial[] }>('/testimonials');
  return json?.ok && Array.isArray(json.data) && json.data.length > 0
    ? json.data
    : FALLBACK_TESTIMONIALS;
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  if (!API_BASE) {
    return {
      ok: false,
      error: 'NETWORK_UNAVAILABLE',
    };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const res = await fetch(`${API_BASE}/inquiries`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as InquiryResponse;
    return body;
  } catch {
    return {
      ok: false,
      error: 'NETWORK_UNAVAILABLE',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function subscribeNewsletter(email: string, website = ''): Promise<{ ok: boolean; message?: string; error?: string }> {
  if (!API_BASE) {
    return {
      ok: false,
      error: 'Please message us on WhatsApp to join our new drops list!',
    };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ email, website }),
    });
    return (await res.json()) as { ok: boolean; message?: string; error?: string };
  } catch {
    return {
      ok: false,
      error: 'Could not reach the server right now. Please try again in a moment.',
    };
  } finally {
    clearTimeout(timer);
  }
}
