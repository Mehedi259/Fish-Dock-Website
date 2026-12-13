'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Plus, Check, MessageCircle, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { FALLBACK_FISH_IMAGE } from '@/lib/constants';
import ShimmerImage from '@/components/ShimmerImage';
import {
  formatProductPriceDisplay,
  localizeOrigin,
  localizeProductName,
  localizeUnit,
  localizeWeightRange,
  useTranslation,
} from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';

interface ProductCardProps {
  product: Product;
  whatsappNumber?: string;
}

export default function ProductCard({ product, whatsappNumber = '+880 1826-340220' }: ProductCardProps) {
  const { lang, t } = useTranslation();
  const mounted = useIsMounted();
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useCartStore((s) => s.wishlistIds);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);

  const isLiked = mounted ? (wishlistIds || []).includes(product.id) : false;

  const displayName = localizeProductName(product, lang);
  const { priceText, isRange } = formatProductPriceDisplay(product, lang);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleQuickWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cleanPhone = whatsappNumber.replace(/\D/g, '');
    const msg =
      lang === 'bn'
        ? `হ্যালো ফিশ ডক! আমি নিচের মাছটি অর্ডার করতে আগ্রহী:\n🐟 *${product.bangla_name || product.name}*\nতালিকাভুক্ত দর: ৳${priceText}/${localizeUnit(product.unit, lang)}\nঅনুগ্রহ করে আজকের সকালের প্রাপ্যতা ও সঠিক সাইজ নিশ্চিত করুন।`
        : `Hello Fish Dock! I am interested in ordering:\n🐟 *${product.name}*\nListed Price: ৳${priceText}/${product.unit}\nPlease confirm today's morning catch availability and exact piece size.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const imageUrl =
    product.primary_image_url ||
    (product.images && product.images.length > 0 ? product.images[0].image_url : null) ||
    FALLBACK_FISH_IMAGE;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] hover:shadow-[0_10px_24px_-8px_rgba(11,57,84,0.14)] hover:border-[#B5CFE3] transition-all duration-300 flex flex-col justify-between">
      <Link href={`/products/${product.slug}`} className="block relative">
        {/* Product Image with Shimmer Loader */}
        <div className="relative aspect-4/3 w-full bg-[#F9FBFD] overflow-hidden">
          <ShimmerImage
            src={imageUrl}
            alt={displayName}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-2.5 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B3954]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

          {/* Persistent Wishlist Heart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs border border-[#DCE8F2] flex items-center justify-center text-slate-400 hover:text-[#E85D4A] shadow-xs transition-colors cursor-pointer"
            aria-label={isLiked ? t.removeFromWishlist : t.saveToWishlist}
            title={isLiked ? t.removeFromWishlist : t.saveToWishlist}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#E85D4A] text-[#E85D4A]' : ''}`} />
          </button>

          {/* Badges */}
          <div className="absolute bottom-2 left-2 z-20 flex flex-wrap gap-1">
            {product.is_fresh_arrival && (
              <span className="bg-[#059669]/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                {t.freshCatch}
              </span>
            )}
            {product.origin && (
              <span className="bg-[#0B3954]/85 text-sky-100 text-[9px] font-medium px-2 py-0.5 rounded-md hidden sm:inline">
                {localizeOrigin(product.origin, lang)}
              </span>
            )}
          </div>
        </div>

        {/* Content Section (strictly single language) */}
        <div className="p-3 sm:p-4">
          <h3 className="font-bold text-sm sm:text-base text-[#0A2540] group-hover:text-[#0B3954] transition-colors line-clamp-1">
            {displayName}
          </h3>

          <p className="text-[11px] sm:text-xs text-slate-500 mt-1 font-normal line-clamp-1">
            {localizeWeightRange(product.standard_weight_range, product.unit, lang)}
          </p>

          <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-md w-fit max-w-full">
            <AlertCircle className="w-2.5 h-2.5 shrink-0 text-amber-600" />
            <span className="truncate min-w-0">
              {isRange
                ? t.indicativePriceRange
                : lang === 'bn'
                ? t.indicativePrice
                : product.price_notice_label || t.indicativePrice}
            </span>
          </div>
        </div>
      </Link>

      {/* Pricing and Action Buttons */}
      <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
        <div className="min-w-0">
          <div className="flex items-baseline gap-1 whitespace-nowrap">
            <span className="text-[15px] sm:text-lg font-extrabold text-[#0B3954]">
              ৳ {priceText}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500 font-medium">
              / {localizeUnit(product.unit, lang)}
            </span>
          </div>
          <span className="text-[9px] text-slate-400 block -mt-0.5 truncate">
            {t.subjectToDailyCatch}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick WhatsApp Inquire Button (hidden on small phones where the card is too narrow) */}
          <button
            type="button"
            onClick={handleQuickWhatsApp}
            title={t.inquireWhatsapp}
            aria-label={t.inquireWhatsapp}
            className="hidden sm:flex w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 text-[#059669] items-center justify-center transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
          </button>

          {/* Add to Cart Button */}
          <button
            type="button"
            onClick={handleAddToCart}
            title={added ? t.addedToCart : t.addToCart}
            aria-label={added ? t.addedToCart : t.addToCart}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              added
                ? 'bg-[#059669] text-white scale-105'
                : 'bg-[#0B3954] hover:bg-[#082D42] text-white active:scale-95 shadow-xs'
            }`}
          >
            {added ? <Check className="w-4 h-4" /> : <Plus className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>
    </div>
  );
}
