import {
  Category,
  Product,
  Order,
  WhatsAppData,
  Banner,
  Testimonial,
  FAQ,
  SystemSettings
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8001/api/v1';

async function fetchJson<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    cache: 'no-store', // dynamic freshness for real-time market rates
  });

  if (!res.ok) {
    let errorMsg = `HTTP Error ${res.status}`;
    try {
      const errData = await res.json();
      if (errData.message) errorMsg = errData.message;
    } catch {}
    throw new Error(errorMsg);
  }

  return res.json();
}

export async function getPublicSettings(): Promise<SystemSettings> {
  try {
    const res = await fetchJson<{ success: boolean; data: SystemSettings }>('/settings/public/');
    return res.data;
  } catch (err) {
    console.error('Failed to load settings:', err);
    return {
      WHATSAPP_BUSINESS_NUMBER: '+8801712345678',
      STORE_NAME: 'Fish Dock',
      STORE_TAGLINE: 'Fresh River & Sea Fish Direct from Trusted Fishermen to Your Home',
      STORE_PHONE: '+8801712345678',
      STORE_EMAIL: 'care@fishdock.com',
      OFFICE_ADDRESS: 'Ghat #4, Sadarghat & Mirpur-1 Seafood Hub, Dhaka',
      CURRENCY_SYMBOL: '৳',
      CURRENCY_CODE: 'BDT',
      DEFAULT_DELIVERY_FEE: '60.00',
      FREE_DELIVERY_THRESHOLD: '2000.00',
      PRICE_DISCLAIMER_TEXT: 'Fish prices fluctuate daily depending on morning river landings, market supply, and catch weight. Final exact price and weight will be confirmed directly with you on WhatsApp before dispatch.',
      STORE_STATUS: 'open'
    };
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: Category[] }>('/categories/');
    return res.data;
  } catch (err) {
    console.error('Failed to load categories:', err);
    return [];
  }
}

export interface ProductFilters {
  category?: string;
  search?: string;
  featured?: boolean;
  popular?: boolean;
  fresh_arrival?: boolean;
  seasonal?: boolean;
  sort_by?: string;
  min_price?: number;
  max_price?: number;
}

export async function getProducts(filters?: ProductFilters): Promise<{ results: Product[]; count: number }> {
  try {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.featured) params.append('featured', 'true');
    if (filters?.popular) params.append('popular', 'true');
    if (filters?.fresh_arrival) params.append('fresh_arrival', 'true');
    if (filters?.seasonal) params.append('seasonal', 'true');
    if (filters?.sort_by) params.append('sort_by', filters.sort_by);
    if (filters?.min_price) params.append('min_price', filters.min_price.toString());
    if (filters?.max_price) params.append('max_price', filters.max_price.toString());

    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await fetchJson<{ results: Product[]; count: number }>(`/products/${qs}`);
    return res;
  } catch (err) {
    console.error('Failed to load products:', err);
    return { results: [], count: 0 };
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetchJson<{ success: boolean; data: Product }>(`/products/${slug}/`);
    return res.data;
  } catch (err) {
    console.error(`Failed to load product ${slug}:`, err);
    return null;
  }
}

export interface CreateOrderPayload {
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  delivery_address: string;
  delivery_area: string;
  delivery_city?: string;
  preferred_delivery_slot?: string;
  customer_notes?: string;
  items: Array<{
    product_id: string;
    quantity: number;
    cutting_instruction: string;
  }>;
}

export async function submitOrder(payload: CreateOrderPayload): Promise<{ order: Order; whatsapp: WhatsAppData }> {
  const res = await fetchJson<{ success: boolean; data: { order: Order; whatsapp: WhatsAppData } }>('/orders/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return res.data;
}

export async function trackOrder(query: { reference?: string; phone?: string }): Promise<{ order: Order; whatsapp: WhatsAppData } | null> {
  try {
    const params = new URLSearchParams();
    if (query.reference) params.append('reference', query.reference);
    if (query.phone) params.append('phone', query.phone);
    const res = await fetchJson<{ success: boolean; data: { order: Order; whatsapp: WhatsAppData } }>(`/orders/track/?${params.toString()}`);
    return res.data;
  } catch (err) {
    return null;
  }
}

export async function getBanners(): Promise<Banner[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: Banner[] }>('/content/banners/');
    return res.data;
  } catch {
    return [];
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: Testimonial[] }>('/content/testimonials/');
    return res.data;
  } catch {
    return [];
  }
}

export async function getFAQs(): Promise<FAQ[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: FAQ[] }>('/content/faqs/');
    return res.data;
  } catch {
    return [];
  }
}

