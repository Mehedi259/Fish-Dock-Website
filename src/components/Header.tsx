'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  MapPin,
  MessageCircle,
  Truck,
  Menu,
  X,
  ChevronDown,
  Heart,
  Globe
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { SystemSettings } from '@/types';
import { DELIVERY_AREAS } from '@/lib/constants';
import { formatDigits, formatPrice, localizeArea, useTranslation } from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';

interface HeaderProps {
  settings?: SystemSettings;
}

export default function Header({ settings }: HeaderProps) {
  const router = useRouter();
  const { lang, setLang, t } = useTranslation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mounted = useIsMounted();

  const { deliveryArea, setDeliveryArea, getTotalCount, getIndicativeSubtotal, wishlistIds } = useCartStore();

  useEffect(() => {
    if (!isLocationModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLocationModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLocationModalOpen]);

  const totalCount = mounted ? getTotalCount() : 0;
  const indicativeSubtotal = mounted ? getIndicativeSubtotal() : 0;
  const wishlistCount = mounted ? (wishlistIds?.length || 0) : 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/products');
    }
    setMobileMenuOpen(false);
  };

  const whatsappNumber = settings?.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';
  const cleanPhone = whatsappNumber.replace(/\D/g, '');
  const freeThreshold = Number(settings?.FREE_DELIVERY_THRESHOLD || 2000);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)]">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-[#061F2F] via-[#0B3954] to-[#061F2F] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
            <span className="font-semibold hidden sm:inline shrink-0">{t.dailyMorningCatch}</span>
            <span className="text-sky-100 truncate">{t.chemicalFreeTopNotice}</span>
          </div>
          <div className="flex items-center gap-4 text-sky-200 shrink-0">
            <span className="hidden md:inline">
              {lang === 'bn'
                ? `৳${formatPrice(freeThreshold, lang)}+ অর্ডারে ফ্রি ডেলিভারি`
                : `Free Delivery over ৳${freeThreshold.toLocaleString()}`}
            </span>
            <a
              href={`https://wa.me/${cleanPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-300 hover:text-white font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.whatsappDirect}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl overflow-hidden shadow-xs border border-[#DCE8F2] group-hover:scale-105 transition-transform bg-white">
              <Image
                src="/logo.jpg"
                alt="Fish Dock Logo"
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-[#0B3954] flex items-center gap-1 whitespace-nowrap">
                {t.brandName}
                <span className="inline-block w-1.5 h-1.5 shrink-0 rounded-full bg-[#E85D4A]"></span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-[#0D9488] tracking-wide sm:tracking-wider uppercase -mt-1 truncate">
                {t.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Delivery Location Selector */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF4FA] hover:bg-[#DCEAF5] border border-[#CFE1F0] text-xs font-semibold text-[#0B3954] transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E85D4A]" />
              <span className="text-slate-500">{t.deliverTo}</span>
              <span className="max-w-[130px] truncate">{localizeArea(deliveryArea, lang)}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-md hidden md:block"
          >
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2 text-sm bg-[#F6F9FC] border border-[#DCE8F2] rounded-full focus:outline-none focus:ring-2 focus:ring-[#0B3954] focus:bg-white transition-all text-[#0A2540] placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Bilingual Language Switcher (EN / বাংলা) */}
            <div
              className="flex items-center p-0.5 rounded-full bg-[#EBF4FA] border border-[#CFE1F0]"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0B3954] text-white shadow-xs'
                    : 'text-[#0B3954] hover:bg-white/60'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-[#0B3954] text-white shadow-xs'
                    : 'text-[#0B3954] hover:bg-white/60'
                }`}
              >
                বাংলা
              </button>
            </div>

            {/* Saved Wishlist Quick Link */}
            <Link
              href="/products?saved=true"
              className="hidden sm:flex relative items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0B3954] px-2.5 py-1.5 rounded-lg hover:bg-[#EBF4FA] transition-colors"
              title={t.saved}
            >
              <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'text-[#E85D4A] fill-[#E85D4A]' : 'text-slate-500'}`} />
              <span className="hidden xl:inline">{t.saved}</span>
              {wishlistCount > 0 && (
                <span className="text-[10px] font-extrabold text-[#E85D4A]">
                  ({formatDigits(wishlistCount, lang)})
                </span>
              )}
            </Link>

            {/* Track Order Link */}
            <Link
              href="/track"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B3954] px-2.5 py-1.5 rounded-lg hover:bg-[#EBF4FA] transition-colors"
            >
              <Truck className="w-4 h-4 text-[#0D9488]" />
              <span>{t.trackOrder}</span>
            </Link>

            {/* Shopping Cart Button */}
            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-full bg-[#0B3954] hover:bg-[#082D42] text-white shadow-sm transition-all group"
            >
              <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold hidden sm:inline">
                ৳{formatPrice(indicativeSubtotal, lang)}
              </span>
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#E85D4A] text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                  {formatDigits(totalCount, lang)}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 md:hidden text-[#0B3954] hover:bg-[#EBF4FA] rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="mt-2.5 md:hidden">
          <form onSubmit={handleSearchSubmit}>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholderShort}
                className="w-full pl-9 pr-9 py-2 text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-full focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Location Selector Modal */}
      {isLocationModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#061F2F]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsLocationModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-[#DCE8F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-[#0B3954] font-bold">
                <MapPin className="w-4 h-4 text-[#E85D4A]" />
                <h3>{t.selectDeliveryArea}</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-500 my-3 leading-relaxed">
              {t.deliveryAreaDesc}
            </p>
            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {DELIVERY_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    setDeliveryArea(area);
                    setIsLocationModalOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                    deliveryArea === area
                      ? 'bg-[#EBF4FA] text-[#0B3954] font-bold border border-[#CFE1F0]'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>{localizeArea(area, lang)}</span>
                  {deliveryArea === area && (
                    <span className="w-2 h-2 rounded-full bg-[#0B3954]"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#DCE8F2] px-4 py-3 space-y-2">
          <div className="pb-2 border-b border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setIsLocationModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-xs font-semibold text-[#0B3954] flex-1 py-1.5 text-left cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#E85D4A] shrink-0" />
              <span className="truncate">{t.deliverTo} {localizeArea(deliveryArea, lang)}</span>
              <ChevronDown className="w-3 h-3 text-slate-400 ml-auto shrink-0" />
            </button>
          </div>
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#0A2540] hover:text-[#0B3954]"
          >
            {t.allFishCatalog}
          </Link>
          <Link
            href="/products?saved=true"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-sm font-medium text-[#0A2540] hover:text-[#0B3954]"
          >
            <span>{t.savedWishlistTitle}</span>
            {wishlistCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#E85D4A]/10 text-[#E85D4A] text-xs font-bold">
                {formatDigits(wishlistCount, lang)}
              </span>
            )}
          </Link>
          <Link
            href="/track"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#0A2540] hover:text-[#0B3954]"
          >
            {t.trackMyOrder}
          </Link>
          <Link
            href="/cart"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#0A2540] hover:text-[#0B3954]"
          >
            {t.shoppingCart} ({formatDigits(totalCount, lang)})
          </Link>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#0D9488]" />
              {lang === 'bn' ? 'ভাষা:' : 'Language:'}
            </span>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="font-bold text-[#0B3954] underline cursor-pointer"
            >
              {lang === 'en' ? 'বাংলায় দেখুন' : 'Switch to English'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
