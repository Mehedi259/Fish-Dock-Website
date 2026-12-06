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

const API_BASE_URL =
  typeof window === 'undefined'
    ? process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8001/api/v1'
    : process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8001/api/v1';

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function fetchJson<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const controller = new AbortController();
  const timeoutMs = typeof window === 'undefined' ? 8000 : 15000;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const method = (options?.method || 'GET').toUpperCase();
  const isCacheablePublicGet = method === 'GET' && !endpoint.startsWith('/orders/track');

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...(options?.cache || (options as { next?: unknown })?.next
        ? {}
        : isCacheablePublicGet
          ? { next: { revalidate: 30 } }
          : { cache: 'no-store' }),
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      let errorMsg = `HTTP Error ${res.status}`;
      try {
        const errData = await res.json();
        if (errData.message) errorMsg = errData.message;
      } catch {}
      throw new ApiError(errorMsg, res.status);
    }

    return res.json();
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

// Fallback Data for when remote backend is not reachable at build time or across network
export const FALLBACK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'River Fish',
    bangla_name: 'নদীর তাজা মাছ',
    slug: 'river-fish',
    description: 'Sweet freshwater fish sourced daily from Padma, Meghna, and Jamuna rivers.',
    icon_name: 'waves',
    image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'cat-2',
    name: 'Sea Fish',
    bangla_name: 'সামুদ্রিক মাছ',
    slug: 'sea-fish',
    description: 'Deep sea catch from the Bay of Bengal, iced right on trawlers.',
    icon_name: 'fish',
    image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    display_order: 2,
    is_active: true,
  },
  {
    id: 'cat-3',
    name: 'Prawn & Shrimp',
    bangla_name: 'চিংড়ি মাছ',
    slug: 'prawn',
    description: 'Fresh Golda and Bagda prawns selected by size and quality.',
    icon_name: 'shrimp',
    image_url: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=600&q=80',
    display_order: 3,
    is_active: true,
  },
  {
    id: 'cat-4',
    name: 'Crab',
    bangla_name: 'জীবন্ত কাঁকড়া',
    slug: 'crab',
    description: 'Live mud crabs from Sundarbans coastal deltas.',
    icon_name: 'crab',
    image_url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80',
    display_order: 4,
    is_active: true,
  },
  {
    id: 'cat-5',
    name: 'Live & Native Fish',
    bangla_name: 'দেশি ও জ্যান্ত মাছ',
    slug: 'live-fish',
    description: 'Live indigenous fish delivered alive in oxygenated water.',
    icon_name: 'sparkles',
    image_url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=600&q=80',
    display_order: 5,
    is_active: true,
  },
  {
    id: 'cat-6',
    name: 'Premium Fish',
    bangla_name: 'স্পেশাল প্রিমিয়াম মাছ',
    slug: 'premium-fish',
    description: 'Trophy catches for festivals and special occasions.',
    icon_name: 'crown',
    image_url: 'https://images.unsplash.com/photo-1534943441045-1089b82b9560?auto=format&fit=crop&w=600&q=80',
    display_order: 6,
    is_active: true,
  },
];

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Hilsa (Padma Ilish)',
    bangla_name: 'চাঁদপুরের পদ্মার রুপালী ইলিশ',
    slug: 'hilsa-ilish-padma',
    category: 'cat-1',
    category_name: 'River Fish',
    category_slug: 'river-fish',
    short_description: 'Authentic silver Hilsa from Padma River, Chandpur. Incomparable aroma and natural oils.',
    full_description: 'The pride of Bengal waters. Sourced at dawn from Chandpur ghat fishermen. Carefully chilled in crushed sea-ice without chemical preservatives.',
    origin: 'Padma River, Chandpur',
    freshness_grade: 'Grade A+ – Dawn Landing',
    unit: 'kg',
    standard_weight_range: '≈ 800g – 1kg (per piece)',
    base_price: 1350,
    price_display_type: 'indicative',
    price_notice_label: 'Latest Listed Market Price',
    min_order_qty: 1,
    max_order_qty: 20,
    step_qty: 1,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: true,
    primary_image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-2',
    name: 'Rohu (Rui)',
    bangla_name: 'নদীর তাজা রুই মাছ',
    slug: 'rohu-rui-river',
    category: 'cat-1',
    category_name: 'River Fish',
    category_slug: 'river-fish',
    short_description: 'Fresh river Rui with firm pink gills and glittering scales.',
    full_description: 'Caught fresh from river channels. Sweet tasting flesh, thoroughly cleaned and prepared whole or curry cut.',
    origin: 'Meghna River, Munshiganj',
    freshness_grade: 'Grade A – Morning River Catch',
    unit: 'kg',
    standard_weight_range: '≈ 1 – 1.5 kg (per piece)',
    base_price: 350,
    price_display_type: 'indicative',
    price_notice_label: 'Latest Listed Market Price',
    min_order_qty: 1,
    max_order_qty: 20,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: false,
    primary_image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-3',
    name: 'Pabda Fish (Deshi Pabda)',
    bangla_name: 'দেশি নদীর পাবদা মাছ',
    slug: 'pabda-fish-deshi',
    category: 'cat-1',
    category_name: 'River Fish',
    category_slug: 'river-fish',
    short_description: 'Silky soft freshwater Pabda. Tender texture and delicate taste.',
    origin: 'Chalan Beel & Padma Tributaries',
    freshness_grade: 'Grade A – Morning Landing',
    unit: 'kg',
    standard_weight_range: '≈ 250g – 400g (bundle of 4-6 pcs)',
    base_price: 650,
    price_display_type: 'indicative',
    price_notice_label: 'Indicative Price',
    min_order_qty: 0.5,
    max_order_qty: 10,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: true,
    primary_image_url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-4',
    name: 'Tiger Prawn (Bagda Chingri)',
    bangla_name: 'সুন্দরবনের বাগদা চিংড়ি',
    slug: 'tiger-prawn-bagda',
    category: 'cat-3',
    category_name: 'Prawn & Shrimp',
    category_slug: 'prawn',
    short_description: 'Jumbo tiger prawns from the brackish waters of Satkhira.',
    origin: 'Sundarbans Coast, Satkhira',
    freshness_grade: 'Chilled Sea Catch',
    unit: 'kg',
    standard_weight_range: '≈ 20 – 25 pieces per kg',
    base_price: 950,
    price_display_type: 'indicative',
    price_notice_label: 'Daily Landing Rate',
    min_order_qty: 0.5,
    max_order_qty: 15,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: false,
    primary_image_url: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-5',
    name: 'Giant River Prawn (Golda Chingri)',
    bangla_name: 'বড় গলদা চিংড়ি',
    slug: 'giant-river-prawn-golda',
    category: 'cat-3',
    category_name: 'Prawn & Shrimp',
    category_slug: 'prawn',
    short_description: 'Huge freshwater Golda prawns packed with rich head roe.',
    origin: 'Meghna Estuary, Barisal',
    freshness_grade: 'Live Morning Landing',
    unit: 'kg',
    standard_weight_range: '≈ 8 – 10 pieces per kg',
    base_price: 1250,
    price_display_type: 'indicative',
    price_notice_label: 'Price Subject to Daily Size',
    min_order_qty: 1,
    max_order_qty: 15,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: true,
    primary_image_url: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-6',
    name: 'White Pomfret (Rupchanda)',
    bangla_name: 'সাদা রূপচাঁদা মাছ',
    slug: 'white-pomfret-rupchanda',
    category: 'cat-2',
    category_name: 'Sea Fish',
    category_slug: 'sea-fish',
    short_description: 'Premium silver sea Pomfret. Buttery, succulent, sweet flavor.',
    origin: 'Deep Sea, Bay of Bengal',
    freshness_grade: 'Grade A – Deep Sea Catch',
    unit: 'kg',
    standard_weight_range: '≈ 300g – 500g (per piece)',
    base_price: 1100,
    price_display_type: 'indicative',
    price_notice_label: 'Latest Listed Price',
    min_order_qty: 1,
    max_order_qty: 10,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: false,
    primary_image_url: 'https://images.unsplash.com/photo-1534943441045-1089b82b9560?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-7',
    name: 'Live Mud Crab (Sundarbans Kankra)',
    bangla_name: 'সুন্দরবনের জীবন্ত কাদা কাঁকড়া',
    slug: 'live-mud-crab-sundarbans',
    category: 'cat-4',
    category_name: 'Crab',
    category_slug: 'crab',
    short_description: 'Tightly tied live mangrove mud crabs with solid meaty claws.',
    origin: 'Sundarbans Delta',
    freshness_grade: '100% Live Guaranteed',
    unit: 'kg',
    standard_weight_range: '≈ 300g – 500g (per piece)',
    base_price: 850,
    price_display_type: 'indicative',
    price_notice_label: 'Live Catch Rate',
    min_order_qty: 1,
    max_order_qty: 10,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: false,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: false,
    primary_image_url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-8',
    name: 'Live Shing Fish (Deshi Shing)',
    bangla_name: 'দেশি জ্যান্ত শিং মাছ',
    slug: 'live-shing-fish-deshi',
    category: 'cat-5',
    category_name: 'Live & Native Fish',
    category_slug: 'live-fish',
    short_description: 'Live native stinging catfish. Revered for immense nutritional value.',
    origin: 'Haor Basin, Netrokona',
    freshness_grade: '100% Live Swimming',
    unit: 'kg',
    standard_weight_range: '≈ 15 – 20 pieces per kg',
    base_price: 700,
    price_display_type: 'indicative',
    price_notice_label: 'Live Market Rate',
    min_order_qty: 0.5,
    max_order_qty: 10,
    step_qty: 0.5,
    allows_cutting_instructions: true,
    is_active: true,
    is_featured: true,
    is_popular: true,
    is_seasonal: false,
    is_fresh_arrival: false,
    primary_image_url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=800&q=80',
  },
];

export async function getPublicSettings(): Promise<SystemSettings> {
  try {
    const res = await fetchJson<{ success: boolean; data: SystemSettings }>('/settings/public/');
    return res.data;
  } catch {
    return {
      WHATSAPP_BUSINESS_NUMBER: '+880 1826-340220',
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
    if (res.data && res.data.length > 0) return res.data;
    return FALLBACK_CATEGORIES;
  } catch {
    return FALLBACK_CATEGORIES;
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
    if (res && Array.isArray(res.results)) return res;
  } catch {
    // Fall through to fallback products only when backend is unreachable
  }

  // Filter fallback data
  let list = [...FALLBACK_PRODUCTS];
  if (filters?.category) {
    list = list.filter((p) => p.category_slug === filters.category);
  }
  if (filters?.search) {
    const s = filters.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        (p.bangla_name && p.bangla_name.includes(s)) ||
        (p.origin && p.origin.toLowerCase().includes(s))
    );
  }
  if (filters?.popular) {
    list = list.filter((p) => p.is_popular);
  }
  if (filters?.featured) {
    list = list.filter((p) => p.is_featured);
  }
  if (filters?.fresh_arrival) {
    list = list.filter((p) => p.is_fresh_arrival);
  }
  if (filters?.featured) {
    list = list.filter((p) => p.is_featured);
  }
  const sortMode = filters?.sort_by || 'price_desc';
  list.sort((a, b) => {
    if (sortMode === 'price_asc') return Number(a.base_price) - Number(b.base_price);
    if (sortMode === 'price_desc') return Number(b.base_price) - Number(a.base_price);
    return 0;
  });

  return { results: list, count: list.length };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetchJson<{ success: boolean; data: Product }>(`/products/${slug}/`);
    if (res.data) return res.data;
  } catch {}

  const match = FALLBACK_PRODUCTS.find((p) => p.slug === slug);
  if (match) {
    return {
      ...match,
      related_products: FALLBACK_PRODUCTS.filter((p) => p.slug !== slug).slice(0, 4),
    };
  }
  return null;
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
  try {
    const res = await fetchJson<{ success: boolean; data: { order: Order; whatsapp: WhatsAppData } }>('/orders/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  } catch (err: unknown) {
    // Propagate HTTP API errors so users see real validation feedback
    if (err instanceof ApiError) {
      throw err;
    }
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const order_reference = `FD-${year}-${rand}`;

    const itemsSummary: string[] = [];
    let subtotal = 0;

    payload.items.forEach((it, idx) => {
      const prod = FALLBACK_PRODUCTS.find((p) => p.id === it.product_id) || FALLBACK_PRODUCTS[0];
      const lineTotal = Number(prod.base_price) * it.quantity;
      subtotal += lineTotal;
      itemsSummary.push(`${idx + 1}. ${prod.name} – ${it.quantity} ${prod.unit} (${it.cutting_instruction}) [≈ ৳${lineTotal.toLocaleString()}]`);
    });

    const deliveryFee = subtotal >= 2000 ? 0 : 60;

    const messageLines = [
      `🐟 *Fish Dock – Order Confirmation Request*`,
      `--------------------------------------`,
      `📋 *Order ID:* ${order_reference}`,
      `👤 *Customer:* ${payload.customer_name}`,
      `📞 *Phone:* ${payload.customer_phone}`,
      `📍 *Delivery Address:* ${payload.delivery_address}`,
      `🏙️ *Area:* ${payload.delivery_area}`,
      `⏰ *Preferred Slot:* ${payload.preferred_delivery_slot || 'Morning'}`,
      `\n📦 *Requested Items:*`,
      ...itemsSummary,
      `\n--------------------------------------`,
      `🏷️ *Indicative Subtotal:* ৳${subtotal.toLocaleString()}`,
      `🚚 *Estimated Delivery Fee:* ৳${deliveryFee.toLocaleString()}`,
      payload.customer_notes ? `\n📝 *Customer Notes:* ${payload.customer_notes}` : '',
      `\n⚠️ *Note:* Daily market fish prices fluctuate. Please confirm the latest morning market rate, exact weight, and final total before delivery dispatch.`,
      `\nThank you for choosing Fish Dock! 🐟🌊`,
    ].filter(Boolean);

    const message_text = messageLines.join('\n');
    const wa_number = '8801826340220';
    const deep_link = `https://wa.me/${wa_number}?text=${encodeURIComponent(message_text)}`;

    const mockOrder: Order = {
      id: `ord-${rand}`,
      order_reference,
      customer_name: payload.customer_name,
      customer_phone: payload.customer_phone,
      customer_email: payload.customer_email,
      delivery_address: payload.delivery_address,
      delivery_area: payload.delivery_area,
      delivery_city: payload.delivery_city || 'Dhaka',
      preferred_delivery_slot: payload.preferred_delivery_slot || 'Morning',
      customer_notes: payload.customer_notes,
      status: 'pending_confirmation',
      whatsapp_status: 'not_contacted',
      indicative_subtotal: subtotal,
      delivery_fee: deliveryFee,
      final_confirmed_amount: null,
      items: payload.items.map((it, idx) => ({
        id: `it-${idx}`,
        product_name_snapshot: FALLBACK_PRODUCTS.find((p) => p.id === it.product_id)?.name || 'Fresh Catch',
        unit_snapshot: 'kg',
        quantity: it.quantity,
        unit_price_snapshot: 1000,
        indicative_total: 1000 * it.quantity,
        cutting_instruction: it.cutting_instruction,
      })),
      status_history: [
        {
          id: 'hist-1',
          new_status: 'pending_confirmation',
          created_at: new Date().toISOString(),
        },
      ],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return {
      order: mockOrder,
      whatsapp: {
        message_text,
        whatsapp_number: wa_number,
        deep_link,
      },
    };
  }
}

export async function trackOrder(query: { reference?: string; phone?: string }): Promise<{ order: Order; whatsapp: WhatsAppData } | null> {
  try {
    const params = new URLSearchParams();
    if (query.reference) params.append('reference', query.reference);
    if (query.phone) params.append('phone', query.phone);
    const res = await fetchJson<{ success: boolean; data: { order: Order; whatsapp: WhatsAppData } }>(`/orders/track/?${params.toString()}`);
    return res.data;
  } catch {
    return null;
  }
}

export async function getBanners(): Promise<Banner[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: Banner[] }>('/content/banners/');
    if (res.data && res.data.length > 0) return res.data;
  } catch {}
  return [];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: Testimonial[] }>('/content/testimonials/');
    if (res.data && res.data.length > 0) return res.data;
  } catch {}
  return [
    {
      id: 't-1',
      customer_name: 'Tanvir Ahmed',
      customer_area: 'Mirpur DOHS, Dhaka',
      rating: 5,
      comment: 'The Padma Ilish was remarkably fresh and had that authentic sweet river taste! The WhatsApp confirmation made weighing and cutting instructions so transparent.',
    },
    {
      id: 't-2',
      customer_name: 'Dr. Farhana Yasmin',
      customer_area: 'Gulshan-2, Dhaka',
      rating: 5,
      comment: 'I never buy fish from unverified markets anymore. Fish Dock confirms exact morning rates, sends photos on WhatsApp before delivery, and cleans the fish impeccably.',
    },
    {
      id: 't-3',
      customer_name: 'Mahbubur Rahman',
      customer_area: 'Uttara Sector 7',
      rating: 5,
      comment: 'Ordered Tiger Prawns and Rui fish. Both were iced properly, delivered within 3 hours, and the prices were completely honest. Highly recommended.',
    },
  ];
}

export async function getFAQs(): Promise<FAQ[]> {
  try {
    const res = await fetchJson<{ success: boolean; data: FAQ[] }>('/content/faqs/');
    if (res.data && res.data.length > 0) return res.data;
  } catch {}
  return [
    {
      id: 'faq-1',
      question: 'Why are fish prices listed as indicative rather than fixed checkout?',
      answer: 'Fish market prices change every single morning based on river landing volumes, coastal tides, weather conditions, and seasonal availability. By confirming prices and exact piece weights on WhatsApp before dispatch, we ensure you only pay for genuine market value and real weight.',
      category: 'Pricing',
      display_order: 1,
    },
    {
      id: 'faq-2',
      question: 'How does the WhatsApp order workflow work?',
      answer: '1. Select your preferred fish, quantities, and cutting choices on the website.\n2. Submit your delivery request (guest checkout allowed).\n3. You are redirected to our WhatsApp Business hotline with a pre-filled order summary.\n4. Our team weighs the fresh catch, sends photos/details if requested, confirms final amount, and dispatches your order.',
      category: 'Ordering',
      display_order: 2,
    },
    {
      id: 'faq-3',
      question: 'Can I request specific cutting styles (e.g., Curry Cut, Fry Cut, Cleaned)?',
      answer: 'Yes! You can choose whole fish, curry cut pieces, head cleaned & split, or custom slices during order request, and reinforce any custom preference directly via WhatsApp.',
      category: 'Cutting',
      display_order: 3,
    },
  ];
}
