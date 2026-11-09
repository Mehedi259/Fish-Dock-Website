'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Plus, Check, MessageCircle, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
  whatsappNumber?: string;
}

export default function ProductCard({ product, whatsappNumber = '+8801712345678' }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const priceNum = typeof product.base_price === 'string'
    ? parseFloat(product.base_price)
    : product.base_price;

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
    const text = encodeURIComponent(
      `Hello Fish Dock! I am interested in ordering:\n🐟 *${product.name}* (${product.bangla_name || ''})\nListed Price: ৳${priceNum?.toLocaleString()}/${product.unit}\nPlease confirm today's morning catch availability and exact piece size.`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  const imageUrl = product.primary_image_url ||
    (product.images && product.images.length > 0 ? product.images[0].image_url : null) ||
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80';

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-md hover:border-sky-200 transition-all duration-300 flex flex-col justify-between">
      <Link href={`/products/${product.slug}`} className="block relative">
        {/* Product Image on Crushed Ice */}
        <div className="relative aspect-4/3 w-full bg-gradient-to-b from-sky-50 to-slate-100 overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Ice / Freshness gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

          {/* Favorite Heart Button (matches reference screenshot) */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-slate-500 hover:text-[#ff6f59] shadow-xs transition-colors"
            aria-label="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#ff6f59] text-[#ff6f59]' : ''}`} />
          </button>

          {/* Badges */}
          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
            {product.is_fresh_arrival && (
              <span className="bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs shadow-xs">
                Fresh Catch
              </span>
            )}
            {product.origin && (
              <span className="bg-sky-900/80 text-sky-100 text-[9px] font-medium px-1.5 py-0.5 rounded-md backdrop-blur-xs hidden sm:inline">
                {product.origin}
              </span>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-3 sm:p-4">
          {/* Fish Name */}
          <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-[#0f4c81] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {product.bangla_name && (
            <p className="text-xs text-slate-500 font-medium line-clamp-1">
              {product.bangla_name}
            </p>
          )}

          {/* Standard Weight Spec (e.g. ≈ 800g – 1kg per piece) */}
          <p className="text-[11px] sm:text-xs text-slate-500 mt-1 font-normal flex items-center gap-1">
            <span>{product.standard_weight_range || `Sold per ${product.unit}`}</span>
          </p>

          {/* Indicative Notice Label */}
          <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md w-fit">
            <AlertCircle className="w-2.5 h-2.5 shrink-0" />
            <span className="truncate max-w-[170px]">{product.price_notice_label || 'Indicative Price'}</span>
          </div>
        </div>
      </Link>

      {/* Pricing and Action Buttons */}
      <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-1 flex items-center justify-between border-t border-slate-50">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-lg font-extrabold text-[#0f4c81]">
              ৳ {priceNum ? priceNum.toLocaleString() : 'N/A'}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              / {product.unit}
            </span>
          </div>
          <span className="text-[9px] text-slate-400 block -mt-0.5">
            Subject to daily catch
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Quick WhatsApp Inquire Button */}
          <button
            onClick={handleQuickWhatsApp}
            title="Inquire directly on WhatsApp"
            className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
          </button>

          {/* Plus Add to Cart Button (matches reference screenshot) */}
          <button
            onClick={handleAddToCart}
            title="Add to Cart"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              added
                ? 'bg-emerald-600 text-white scale-105'
                : 'bg-[#0f4c81] hover:bg-[#0b3c65] text-white active:scale-95 shadow-xs'
            }`}
          >
            {added ? <Check className="w-4 h-4" /> : <Plus className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>
    </div>
  );
}

