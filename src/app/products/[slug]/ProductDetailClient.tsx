'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingCart,
  MessageCircle,
  ShieldCheck,
  Check,
  MapPin,
  Clock,
  Sparkles,
  Info,
  ChevronRight,
  Minus,
  Plus,
  ZoomIn,
  X
} from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';

interface ProductDetailClientProps {
  product: Product;
  whatsappNumber: string;
}

const CUTTING_OPTIONS = [
  'Whole Fish (Gutted & Cleaned)',
  'Curry Cut (Pieces with head cleaned)',
  'Fry Cut (Thin clean slices)',
  'Steak Cut (Center bone slices)',
  'Head Split & Cleaned for Muri Ghonto',
  'No Cutting (Deliver Whole as Caught)',
];

export default function ProductDetailClient({ product, whatsappNumber }: ProductDetailClientProps) {
  const images = product.images && product.images.length > 0
    ? product.images.map((img) => img.image_url)
    : [product.primary_image_url || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLightboxOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen]);
  const [quantity, setQuantity] = useState<number>(
    typeof product.min_order_qty === 'string' ? parseFloat(product.min_order_qty) : product.min_order_qty || 1
  );
  const [cuttingInstruction, setCuttingInstruction] = useState(CUTTING_OPTIONS[0]);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);

  const priceNum = typeof product.base_price === 'string'
    ? parseFloat(product.base_price)
    : product.base_price;

  const step = typeof product.step_qty === 'string' ? parseFloat(product.step_qty) : product.step_qty || 0.5;
  const indicativeItemTotal = (priceNum || 0) * quantity;

  const handleAddToCart = () => {
    addItem(product, quantity, cuttingInstruction);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleDirectWhatsApp = () => {
    const cleanPhone = whatsappNumber.replace(/\D/g, '');
    const message = [
      `🐟 *Fish Dock – Product Order Request*`,
      `--------------------------------------`,
      `*Item:* ${product.name} (${product.bangla_name || ''})`,
      `*Quantity:* ${quantity} ${product.unit}`,
      `*Cutting:* ${cuttingInstruction}`,
      `*Listed Indicative Rate:* ৳${priceNum?.toLocaleString()}/${product.unit}`,
      `*Estimated Subtotal:* ৳${indicativeItemTotal.toLocaleString()}`,
      `\nPlease verify today's morning catch availability, exact fish weight on digital scale, and confirm the final price. Thank you!`
    ].join('\n');

    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-100 shadow-sm">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-6 font-medium">
        <Link href="/" className="hover:text-[#0f4c81]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/products?category=${product.category_slug}`} className="hover:text-[#0f4c81]">
          {product.category_name || 'Fish Catalog'}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 font-bold truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Gallery Section */}
        <div className="space-y-4">
          <div
            className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-white border border-slate-200 cursor-zoom-in"
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setZoomOrigin({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onClick={() => setLightboxOpen(true)}
          >
            <Image
              src={selectedImage}
              alt={product.name}
              fill
              priority
              className="object-contain p-3 transition-transform duration-200 ease-out"
              style={{
                transform: isZooming ? 'scale(2.2)' : 'scale(1)',
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
            />
            {product.freshness_grade && (
              <span className="absolute top-3 left-3 bg-[#0f4c81]/90 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs pointer-events-none">
                {product.freshness_grade}
              </span>
            )}
            <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 text-slate-600 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs pointer-events-none">
              <ZoomIn className="w-3.5 h-3.5" /> Click to enlarge
            </span>
          </div>

          {/* Fullscreen lightbox */}
          {lightboxOpen && (
            <div
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightboxOpen(false)}
              role="dialog"
              aria-modal="true"
            >
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
                aria-label="Close image"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full max-w-5xl h-[80vh] bg-white rounded-2xl" onClick={(e) => e.stopPropagation()}>
                <Image src={selectedImage} alt={product.name} fill className="object-contain p-4" />
              </div>
            </div>
          )}

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === imgUrl ? 'border-[#0f4c81] scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={imgUrl} alt={`Thumbnail ${idx + 1}`} fill className="object-contain bg-white" />
                </button>
              ))}
            </div>
          )}

          {/* Freshness & Origin Details */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-100 flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#ff6f59]" />
              <div>
                <span className="text-[10px] text-slate-500 font-medium block">Catch Origin</span>
                <span className="text-xs font-bold text-slate-800">{product.origin || 'Padma & Coastal Bengal'}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <div>
                <span className="text-[10px] text-slate-500 font-medium block">Chemical Test</span>
                <span className="text-xs font-bold text-slate-800">100% Formalin-Free</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details & Actions */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {product.name}
            </h1>
            {product.bangla_name && (
              <p className="text-base text-slate-500 font-semibold mt-1">
                {product.bangla_name}
              </p>
            )}

            {product.standard_weight_range && (
              <div className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Piece specification: {product.standard_weight_range}</span>
              </div>
            )}
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/80">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#0f4c81]">
                ৳ {priceNum ? priceNum.toLocaleString() : 'N/A'}
              </span>
              <span className="text-sm font-semibold text-slate-500">
                / {product.unit}
              </span>
            </div>

            <div className="mt-2 flex items-start gap-2 text-xs text-amber-800 bg-amber-100/70 p-2.5 rounded-xl border border-amber-200">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-snug">
                <strong className="font-bold">Indicative Listed Rate:</strong> Seafood market prices change daily based on morning landings. Final price and exact scale weight are verified directly on WhatsApp before dispatch.
              </p>
            </div>
          </div>

          {/* Quantity & Weight Selector (Supports decimals) */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              Select Weight / Quantity ({product.unit}):
            </label>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 rounded-2xl bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(step, Math.round((q - step) * 100) / 100))}
                  className="w-10 h-10 rounded-xl bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold shadow-xs active:scale-95 transition-all"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-20 text-center font-extrabold text-slate-800 text-base">
                  {quantity} {product.unit}
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.round((q + step) * 100) / 100)}
                  className="w-10 h-10 rounded-xl bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold shadow-xs active:scale-95 transition-all"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Weight Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[0.5, 1.0, 1.5, 2.0].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setQuantity(w)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      quantity === w
                        ? 'bg-[#0f4c81] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {w} {product.unit}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cutting & Cleaning Style Selector */}
          {product.allows_cutting_instructions && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                Cutting & Cleaning Preference:
              </label>
              <select
                value={cuttingInstruction}
                onChange={(e) => setCuttingInstruction(e.target.value)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-800"
              >
                {CUTTING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Indicative Total Preview */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Indicative Estimate:</span>
            <span className="text-lg font-black text-[#0f4c81]">
              ≈ ৳ {indicativeItemTotal.toLocaleString()}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className={`w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0f4c81] hover:bg-[#0b3c65] text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              onClick={handleDirectWhatsApp}
              className="w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Order via WhatsApp</span>
            </button>
          </div>

          {/* Descriptions */}
          <div className="pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-2 leading-relaxed">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider">
              Fish Quality & Description
            </h4>
            <p>{product.full_description || product.short_description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

