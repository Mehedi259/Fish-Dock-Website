'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import ShimmerImage from '@/components/ShimmerImage';
import {
  ShoppingCart,
  MessageCircle,
  ShieldCheck,
  Check,
  MapPin,
  Sparkles,
  Info,
  ChevronRight,
  Minus,
  Plus,
  ZoomIn,
  X,
  Heart
} from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { CUTTING_OPTIONS, FALLBACK_FISH_IMAGE } from '@/lib/constants';
import {
  formatDigits,
  formatPrice,
  localizeCategoryBySlug,
  localizeCuttingOption,
  localizeFreshnessGrade,
  localizeOrigin,
  localizeProductDesc,
  localizeProductName,
  localizeUnit,
  localizeWeightRange,
  useTranslation,
} from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';

interface ProductDetailClientProps {
  product: Product;
  whatsappNumber: string;
}

export default function ProductDetailClient({ product, whatsappNumber }: ProductDetailClientProps) {
  const { lang, t } = useTranslation();
  const mounted = useIsMounted();

  const images =
    product.images && product.images.length > 0
      ? product.images.map((img) => img.image_url)
      : [product.primary_image_url || FALLBACK_FISH_IMAGE];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const minQty =
    typeof product.min_order_qty === 'string'
      ? parseFloat(product.min_order_qty)
      : product.min_order_qty || 1;
  const step =
    typeof product.step_qty === 'string'
      ? parseFloat(product.step_qty)
      : product.step_qty || 0.5;

  const [quantity, setQuantity] = useState<number>(minQty);
  const [cuttingInstruction, setCuttingInstruction] = useState<string>(CUTTING_OPTIONS[0]);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useCartStore((s) => s.wishlistIds);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);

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

  const isLiked = mounted ? (wishlistIds || []).includes(product.id) : false;

  const priceNum =
    typeof product.base_price === 'string'
      ? parseFloat(product.base_price)
      : product.base_price;

  const indicativeItemTotal = (priceNum || 0) * quantity;
  const displayName = localizeProductName(product, lang);
  const displayCategory = localizeCategoryBySlug(
    product.category_slug,
    product.category_name || t.allFishCatalog,
    lang
  );
  const displayFreshness = localizeFreshnessGrade(product.freshness_grade, lang);
  const displayDescription = localizeProductDesc(product, lang);

  const handleAddToCart = () => {
    addItem(product, quantity, cuttingInstruction);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleDirectWhatsApp = () => {
    const cleanPhone = whatsappNumber.replace(/\D/g, '');
    const message =
      lang === 'bn'
        ? [
            `🐟 *ফিশ ডক – সরাসরি মাছ অর্ডার অনুরোধ*`,
            `--------------------------------------`,
            `*মাছ:* ${product.bangla_name || product.name} (${product.name})`,
            `*পরিমাণ:* ${quantity} ${product.unit}`,
            `*কাটার ধরন:* ${cuttingInstruction}`,
            `*আনুমানিক দর:* ৳${priceNum?.toLocaleString()}/${product.unit}`,
            `*সম্ভাব্য মোট:* ৳${indicativeItemTotal.toLocaleString()}`,
            `\nঅনুগ্রহ করে আজকের সকালের প্রাপ্যতা, ডিজিটাল স্কেলের আসল ওজন এবং চূড়ান্ত মূল্য নিশ্চিত করুন। ধন্যবাদ!`,
          ].join('\n')
        : [
            `🐟 *Fish Dock – Product Order Request*`,
            `--------------------------------------`,
            `*Item:* ${product.name} (${product.bangla_name || ''})`,
            `*Quantity:* ${quantity} ${product.unit}`,
            `*Cutting:* ${cuttingInstruction}`,
            `*Listed Indicative Rate:* ৳${priceNum?.toLocaleString()}/${product.unit}`,
            `*Estimated Subtotal:* ৳${indicativeItemTotal.toLocaleString()}`,
            `\nPlease verify today's morning catch availability, exact fish weight on digital scale, and confirm the final price. Thank you!`,
          ].join('\n');

    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#DCE8F2] shadow-[0_2px_16px_-4px_rgba(11,57,84,0.06)]">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-6 font-medium">
        <Link href="/" className="hover:text-[#0B3954] transition-colors">
          {t.home}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={product.category_slug ? `/products?category=${product.category_slug}` : '/products'}
          className="hover:text-[#0B3954] transition-colors"
        >
          {displayCategory}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#0A2540] font-bold truncate max-w-[200px]">{displayName}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Gallery Section */}
        <div className="space-y-4">
          <div
            className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-[#F9FBFD] border border-[#DCE8F2] cursor-zoom-in"
            // Hover-zoom only for a real mouse: on touch screens a tap would start the zoom
            // and never end it (no "leave" event), leaving the image stuck zoomed in.
            onPointerEnter={(e) => e.pointerType === 'mouse' && setIsZooming(true)}
            onPointerLeave={() => setIsZooming(false)}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse') return;
              const rect = e.currentTarget.getBoundingClientRect();
              setZoomOrigin({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onClick={() => {
              setIsZooming(false);
              setLightboxOpen(true);
            }}
          >
            <ShimmerImage
              src={selectedImage}
              alt={displayName}
              fill
              priority
              className="object-contain p-3 transition-transform duration-200 ease-out"
              style={{
                transform: isZooming ? 'scale(2.2)' : 'scale(1)',
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
            />
            {displayFreshness && (
              <span className="absolute top-3 left-3 z-20 bg-[#0B3954]/95 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs pointer-events-none">
                {displayFreshness}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              aria-label={isLiked ? t.removeFromWishlist : t.saveToWishlist}
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#DCE8F2] shadow-xs flex items-center justify-center text-slate-400 hover:text-[#E85D4A] transition-colors cursor-pointer"
            >
              <Heart className={`w-4.5 h-4.5 ${isLiked ? 'fill-[#E85D4A] text-[#E85D4A]' : ''}`} />
            </button>
            <span className="absolute bottom-3 right-3 z-20 flex items-center gap-1 bg-white/95 text-slate-600 border border-[#DCE8F2] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs pointer-events-none">
              <ZoomIn className="w-3.5 h-3.5" /> {t.clickToEnlarge}
            </span>
          </div>

          {/* Fullscreen lightbox */}
          {lightboxOpen && (
            <div
              className="fixed inset-0 z-[100] bg-[#061F2F]/90 flex items-center justify-center p-4"
              onClick={() => setLightboxOpen(false)}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                aria-label={t.closeImage}
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className="relative w-full max-w-5xl h-[80vh] bg-white rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <ShimmerImage src={selectedImage} alt={displayName} fill className="object-contain p-4" />
              </div>
            </div>
          )}

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selectedImage === imgUrl
                      ? 'border-[#0B3954] scale-105'
                      : 'border-[#DCE8F2] opacity-75 hover:opacity-100'
                  }`}
                >
                  <ShimmerImage src={imgUrl} alt={`Thumbnail ${idx + 1}`} fill className="object-contain bg-white" />
                </button>
              ))}
            </div>
          )}

          {/* Freshness & Origin Details */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-[#EBF4FA] border border-[#CFE1F0] flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#E85D4A] shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 font-medium block">{t.catchOrigin}</span>
                <span className="text-xs font-bold text-[#0A2540]">
                  {localizeOrigin(product.origin, lang)}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 font-medium block">{t.chemicalTest}</span>
                <span className="text-xs font-bold text-[#0A2540]">{t.formalinFree}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details & Actions */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
              {displayName}
            </h1>

            {product.standard_weight_range && (
              <div className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 rounded-full bg-[#F6F9FC] border border-[#DCE8F2] text-[#0A2540] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {t.pieceSpec} {localizeWeightRange(product.standard_weight_range, product.unit, lang)}
                </span>
              </div>
            )}
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-[#EBF4FA] border border-[#CFE1F0]">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#0B3954]">
                ৳ {priceNum ? formatPrice(priceNum, lang) : 'N/A'}
              </span>
              <span className="text-sm font-semibold text-slate-500">
                / {localizeUnit(product.unit, lang)}
              </span>
            </div>

            <div className="mt-2.5 flex items-start gap-2 text-xs text-amber-900 bg-amber-50 p-3 rounded-xl border border-amber-200/80">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-snug">
                <strong className="font-bold">{t.indicativeRateLabel}</strong> {t.indicativeRateNote}
              </p>
            </div>
          </div>

          {/* Quantity & Weight Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block">
              {t.selectWeightQty} ({localizeUnit(product.unit, lang)}):
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-[#DCE8F2] rounded-2xl bg-[#F6F9FC] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(step, Math.round((q - step) * 100) / 100))}
                  className="w-10 h-10 rounded-xl bg-white text-[#0B3954] hover:bg-[#EBF4FA] flex items-center justify-center font-bold shadow-xs active:scale-95 transition-all cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-24 text-center font-extrabold text-[#0A2540] text-base">
                  {formatDigits(quantity, lang)} {localizeUnit(product.unit, lang)}
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.round((q + step) * 100) / 100)}
                  className="w-10 h-10 rounded-xl bg-white text-[#0B3954] hover:bg-[#EBF4FA] flex items-center justify-center font-bold shadow-xs active:scale-95 transition-all cursor-pointer"
                  aria-label="Increase quantity"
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
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      quantity === w
                        ? 'bg-[#0B3954] text-white shadow-xs'
                        : 'bg-[#F6F9FC] border border-[#DCE8F2] text-slate-600 hover:bg-[#EBF4FA]'
                    }`}
                  >
                    {formatDigits(w, lang)} {localizeUnit(product.unit, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cutting & Cleaning Style Selector */}
          {product.allows_cutting_instructions && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block">
                {t.cuttingPref}
              </label>
              <select
                value={cuttingInstruction}
                onChange={(e) => setCuttingInstruction(e.target.value)}
                className="w-full text-xs font-semibold bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540] cursor-pointer"
              >
                {CUTTING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {localizeCuttingOption(opt, lang)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Indicative Total Preview */}
          <div className="p-3.5 rounded-2xl bg-[#F6F9FC] border border-[#DCE8F2] flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">{t.indicativeEstimate}</span>
            <span className="text-lg font-black text-[#0B3954]">
              ≈ ৳ {formatPrice(indicativeItemTotal, lang)}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer ${
                added
                  ? 'bg-[#059669] text-white'
                  : 'bg-[#0B3954] hover:bg-[#082D42] text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{t.addedToCart}</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>{t.addToCart}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDirectWhatsApp}
              className="w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm bg-[#059669] hover:bg-[#047857] text-white flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>{t.orderViaWhatsapp}</span>
            </button>
          </div>

          {/* Descriptions */}
          {displayDescription && (
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-2 leading-relaxed">
              <h4 className="font-bold text-[#0A2540] uppercase text-[11px] tracking-wider">
                {t.fishQualityDesc}
              </h4>
              <p>{displayDescription}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
