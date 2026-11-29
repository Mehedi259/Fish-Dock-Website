'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, ShieldCheck, Clock, Award } from 'lucide-react';
import { Banner } from '@/types';

interface HeroBannerProps {
  banners?: Banner[];
  whatsappNumber?: string;
}

export default function HeroBanner({ banners = [], whatsappNumber = '+880 1826-340220' }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultBanners = [
    {
      id: 'default-1',
      title: 'Fresh River & Sea Fish',
      subtitle: 'Direct from trusted fishermen to your home. 100% formalin-free morning catch from Padma, Meghna & Bay of Bengal.',
      badge_text: 'Fresh Catch Daily',
      button_text: 'Shop Now →',
      link_url: '/products',
      image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
      display_order: 1,
    },
    {
      id: 'default-2',
      title: 'Padma River Silver Hilsa',
      subtitle: 'Original Chandpur Ilish landed at dawn, chilled in ice without chemicals. Confirmed on WhatsApp with exact weighing photo.',
      badge_text: 'Festival Special',
      button_text: 'Order Hilsa →',
      link_url: '/products/hilsa-ilish-padma',
      image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
      display_order: 2,
    },
  ];

  const activeBanners = banners.length > 0 ? banners : defaultBanners;

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  const banner = activeBanners[currentIndex];
  const cleanPhone = whatsappNumber.replace(/\D/g, '');

  return (
    <div className="relative w-full">
      {/* Main Hero Card Container */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-100 via-sky-50 to-blue-100/70 border border-sky-200/80 shadow-sm min-h-[260px] sm:min-h-[320px] md:min-h-[360px] flex flex-col justify-between p-6 sm:p-10">
        {/* Background Image presentation matching reference */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-3/5 lg:w-1/2 opacity-80 sm:opacity-100 pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              src={banner.image_url}
              alt={banner.title}
              fill
              priority
              className="object-cover object-center sm:object-right mix-blend-multiply"
            />
            {/* Soft left gradient fade */}
            <div className="absolute inset-0 bg-gradient-to-r from-sky-100 via-sky-100/60 to-transparent sm:block hidden"></div>
          </div>
        </div>

        {/* Text & Action CTA */}
        <div className="relative z-10 max-w-lg space-y-3 sm:space-y-4">
          {banner.badge_text && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-[#0f4c81] text-[11px] font-extrabold uppercase tracking-wider shadow-xs border border-sky-200">
              <span className="w-2 h-2 rounded-full bg-[#ff6f59]"></span>
              {banner.badge_text}
            </span>
          )}

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#0f4c81] tracking-tight leading-[1.15]">
            {banner.title}
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed max-w-md">
            {banner.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={banner.link_url}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0f4c81] hover:bg-[#0b3c65] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <span>{banner.button_text}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hello Fish Dock! I would like to inquire about today\'s fresh morning catch and prices.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Order</span>
            </a>
          </div>
        </div>

        {/* Slider Indicator Dots (matches reference screenshot dots) */}
        {activeBanners.length > 1 && (
          <div className="relative z-10 flex items-center justify-center gap-1.5 pt-4">
            {activeBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all rounded-full ${
                  currentIndex === idx
                    ? 'w-6 h-2 bg-[#0f4c81]'
                    : 'w-2 h-2 bg-sky-300 hover:bg-sky-400'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Trust Badges Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">100% Chemical Free</h4>
            <p className="text-[10px] text-slate-500">Zero formalin guarantee</p>
          </div>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Dawn Landing</h4>
            <p className="text-[10px] text-slate-500">Iced immediately at ghat</p>
          </div>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">WhatsApp Weighing</h4>
            <p className="text-[10px] text-slate-500">Live scale photo & price</p>
          </div>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#ff6f59] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Custom Cutting</h4>
            <p className="text-[10px] text-slate-500">Curry, whole, or fillets</p>
          </div>
        </div>
      </div>
    </div>
  );
}

