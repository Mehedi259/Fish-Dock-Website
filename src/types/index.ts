export type UnitType = 'kg' | 'gm' | 'piece' | 'bundle';

export type PriceDisplayType =
  | 'indicative'
  | 'fixed'
  | 'subject_to_confirmation'
  | 'contact_for_price';

export interface Category {
  id: string;
  name: string;
  bangla_name?: string;
  slug: string;
  description?: string;
  icon_name: string;
  image_url?: string;
  display_order: number;
  is_active: boolean;
  product_count?: number;
}

export interface ProductImage {
  id: string;
  image_url: string;
  alt_text?: string;
  is_primary: boolean;
  display_order: number;
}

export interface Product {
  id: string;
  name: string;
  bangla_name?: string;
  slug: string;
  category: string;
  category_name?: string;
  category_slug?: string;
  short_description?: string;
  full_description?: string;
  origin?: string;
  freshness_grade?: string;
  unit: UnitType;
  standard_weight_range?: string;
  base_price: string | number;
  price_display_type: PriceDisplayType;
  price_notice_label: string;
  market_price_updated_at?: string;
  min_order_qty: string | number;
  max_order_qty: string | number;
  step_qty: string | number;
  allows_cutting_instructions: boolean;
  is_active: boolean;
  is_featured: boolean;
  is_popular: boolean;
  is_seasonal: boolean;
  is_fresh_arrival: boolean;
  primary_image_url?: string;
  images?: ProductImage[];
  in_stock?: boolean;
  available_stock?: number;
  related_products?: Product[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  cutting_instruction: string;
  indicative_unit_price: number;
}

export interface OrderItem {
  id: string;
  product_name_snapshot: string;
  unit_snapshot: string;
  standard_weight_range_snapshot?: string;
  quantity: number;
  unit_price_snapshot: number;
  indicative_total: number;
  final_unit_price?: number;
  final_total?: number;
  quantity_adjusted?: number;
  adjustment_reason?: string;
  cutting_instruction: string;
}

export interface OrderStatusHistory {
  id: string;
  previous_status?: string;
  new_status: string;
  changed_by_name?: string;
  notes?: string;
  created_at: string;
}

export interface Order {
  id: string;
  order_reference: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  delivery_address: string;
  delivery_area: string;
  delivery_city: string;
  preferred_delivery_slot: string;
  customer_notes?: string;
  status: string;
  whatsapp_status: string;
  indicative_subtotal: string | number;
  delivery_fee: string | number;
  final_confirmed_amount?: string | number | null;
  admin_notes?: string;
  items: OrderItem[];
  status_history: OrderStatusHistory[];
  created_at: string;
  updated_at: string;
}

export interface WhatsAppData {
  message_text: string;
  whatsapp_number: string;
  deep_link: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  badge_text?: string;
  image_url: string;
  button_text: string;
  link_url: string;
  display_order: number;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_area: string;
  rating: number;
  comment: string;
  avatar_url?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  display_order: number;
}

export interface SystemSettings {
  WHATSAPP_BUSINESS_NUMBER: string;
  STORE_NAME: string;
  STORE_TAGLINE: string;
  STORE_PHONE: string;
  STORE_EMAIL: string;
  OFFICE_ADDRESS: string;
  CURRENCY_SYMBOL: string;
  CURRENCY_CODE: string;
  DEFAULT_DELIVERY_FEE: string;
  FREE_DELIVERY_THRESHOLD: string;
  PRICE_DISCLAIMER_TEXT: string;
  STORE_STATUS: string;
  [key: string]: string;
}

