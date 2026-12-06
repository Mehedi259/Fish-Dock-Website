'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Clock,
  Award,
  ChevronLeft,
  ChevronRight,
  Scissors
} from 'lucide-react';
import { Banner } from '@/types';
import { formatDigits, localizeBanner, useTranslation } from '@/lib/i18n';

interface HeroBannerProps {
  banners?: Banner[];
  whatsappNumber?: string;
}

const DEFAULT_BANNERS: Banner[] = [
  {
    id: 'default-1',
    title: 'Fresh River & Sea Fish',
    subtitle: 'Direct from trusted fishermen to your home. 100% chemical-free morning catch.',
    badge_text: 'Daily Fresh Catch',
    button_text: 'Shop Now →',
    link_url: '/products',
    image_url: '/images/hero-boat.webp',
    display_order: 1,
  },
  {
    id: 'default-2',
    title: 'Padma River Hilsa Festival',
    subtitle: 'Authentic Chandpur silver Ilish delivered to your doorstep with certified weight.',
    badge_text: 'Season Highlight',
    button_text: 'Order Ilish Now',
    link_url: '/products/hilsa-ilish-padma',
    image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
    display_order: 2,
  },
  {
    id: 'default-3',
    title: 'Bay of Bengal Deep-Sea Fleet',
    subtitle: 'Direct sea-catch trawlers landing Rupchanda, Coral Bhetki & Tiger Prawns iced right on board.',
    badge_text: 'Coastal Trawler Catch',
    button_text: 'Explore Sea Fish →',
    link_url: '/products?category=sea-fish',
    image_url: '/images/hero-bd-sea-trawler.webp',
    display_order: 3,
  },
  {
    id: 'default-4',
    title: 'Padma & Meghna Dawn Fleet',
    subtitle: 'Traditional Chandpur & Barisal fishing boats landing chemical-free Hilsa, Rui & Pabda every morning.',
    badge_text: 'River Ghat Landing',
    button_text: 'Shop River Fish →',
    link_url: '/products?category=river-fish',
    image_url: '/images/hero-bd-river-boat.webp',
    display_order: 4,
  },
];

export default function HeroBanner({ banners = [], whatsappNumber = '+880 1826-340220' }: HeroBannerProps) {
  const { lang, t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeBanners = banners.length > 0 ? banners : DEFAULT_BANNERS;
  const safeIndex = currentIndex % activeBanners.length;

  useEffect(() => {
    if (activeBanners.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeBanners.length, isPaused]);

  const rawBanner = activeBanners[safeIndex] || activeBanners[0];
  const banner = localizeBanner(rawBanner, lang);
  const cleanPhone = whatsappNumber.replace(/\D/g, '');

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const whatsappHeroMsg =
    lang === 'bn'
      ? 'হ্যালো ফিশ ডক! আজকের তাজা সকালের মাছ ও বাজারদর সম্পর্কে জানতে চাই।'
      : "Hello Fish Dock! I would like to inquire about today's fresh morning catch and prices.";

  return (
    <div className="relative w-full">
      {/* Main Hero Card Container */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#EBF4FA] via-[#F4F9FD] to-[#DDECF7] border border-[#CFE1F0] shadow-[0_4px_24px_-6px_rgba(11,57,84,0.12)] min-h-[280px] sm:min-h-[340px] md:min-h-[370px] flex flex-col justify-between p-6 sm:p-10"
      >
        {/* Background Image Presentation */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-3/5 lg:w-[54%] opacity-85 sm:opacity-100 pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              key={banner.image_url}
              src={banner.image_url}
              alt={banner.title}
              fill
              priority
              className="object-cover object-center sm:object-right mix-blend-multiply transition-opacity duration-500"
            />
            {/* Soft left gradient fade for sharp text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#EBF4FA] via-[#EBF4FA]/85 to-transparent sm:hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#EBF4FA] via-[#EBF4FA]/55 to-transparent hidden sm:block"></div>
          </div>
        </div>

        {/* Text & Action CTA */}
        <div className="relative z-10 max-w-lg space-y-3 sm:space-y-4">
          {banner.badge_text && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#0B3954] text-[11px] font-extrabold uppercase tracking-wider shadow-xs border border-[#CFE1F0]">
              <span className="w-2 h-2 rounded-full bg-[#E85D4A]"></span>
              {banner.badge_text}
            </span>
          )}

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#0B3954] tracking-tight leading-[1.16]">
            {banner.title}
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed max-w-md">
            {banner.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={banner.link_url || '/products'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B3954] hover:bg-[#082D42] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <span>{banner.button_text.replace(/\s*→\s*$/, '')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappHeroMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappOrder}</span>
            </a>
          </div>
        </div>

        {/* Bottom Slider Controls: Prev/Next + Dots + Slide Counter */}
        {activeBanners.length > 1 && (
          <div className="relative z-10 flex items-center justify-between pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.previousSlide}
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0B3954] border border-[#CFE1F0] shadow-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.nextSlide}
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0B3954] border border-[#CFE1F0] shadow-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-bold text-[#0B3954]/80 bg-white/80 px-2.5 py-0.5 rounded-full border border-[#CFE1F0] ml-1">
                {formatDigits(safeIndex + 1, lang)} / {formatDigits(activeBanners.length, lang)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {activeBanners.map((b, idx) => (
                <button
                  key={b.id || idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all rounded-full cursor-pointer ${
                    safeIndex === idx
                      ? 'w-7 h-2 bg-[#0B3954]'
                      : 'w-2 h-2 bg-[#0B3954]/25 hover:bg-[#0B3954]/50'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Trust Badges Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        <div className="bg-white p-3.5 rounded-2xl border border-[#DCE8F2] shadow-[0_2px_10px_-4px_rgba(11,57,84,0.05)] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0A2540]">{t.trust1Title}</h4>
            <p className="text-[11px] text-slate-500">{t.trust1Desc}</p>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-[#DCE8F2] shadow-[0_2px_10px_-4px_rgba(11,57,84,0.05)] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EBF4FA] text-[#0B3954] flex items-center justify-center shrink-0">
            <Clock className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0A2540]">{t.trust2Title}</h4>
            <p className="text-[11px] text-slate-500">{t.trust2Desc}</p>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-[#DCE8F2] shadow-[0_2px_10px_-4px_rgba(11,57,84,0.05)] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Award className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0A2540]">{t.trust3Title}</h4>
            <p className="text-[11px] text-slate-500">{t.trust3Desc}</p>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-[#DCE8F2] shadow-[0_2px_10px_-4px_rgba(11,57,84,0.05)] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-rose-50 text-[#E85D4A] flex items-center justify-center shrink-0">
            <Scissors className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0A2540]">{t.trust4Title}</h4>
            <p className="text-[11px] text-slate-500">{t.trust4Desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
