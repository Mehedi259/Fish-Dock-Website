'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  MapPin,
  Phone,
  MessageCircle,
  Truck,
  Menu,
  X,
  ChevronDown,
  Fish
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { SystemSettings } from '@/types';

interface HeaderProps {
  settings?: SystemSettings;
}

const DELIVERY_AREAS = [
  'Mirpur, Dhaka',
  'Uttara, Dhaka',
  'Gulshan & Banani, Dhaka',
  'Dhanmondi, Dhaka',
  'Mohammadpur, Dhaka',
  'Badda & Rampura, Dhaka',
  'Bashundhara R/A, Dhaka',
  'Motijheel & Old Dhaka',
];

export default function Header({ settings }: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { deliveryArea, setDeliveryArea, getTotalCount, getIndicativeSubtotal } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalCount = mounted ? getTotalCount() : 0;
  const indicativeSubtotal = mounted ? getIndicativeSubtotal() : 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const whatsappNumber = settings?.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';
  const cleanPhone = whatsappNumber.replace(/\D/g, '');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-[#0f4c81] via-[#134e78] to-[#0f4c81] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium hidden sm:inline">Daily Morning Catch:</span>
            <span className="text-sky-100">100% Chemical-Free Fresh River & Sea Fish</span>
          </div>
          <div className="flex items-center gap-4 text-sky-200">
            <span className="hidden md:inline">Free Delivery over ৳2,000</span>
            <a
              href={`https://wa.me/${cleanPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-300 hover:text-white font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-sky-200 group-hover:scale-105 transition-transform bg-white">
              <Image
                src="/logo.jpg"
                alt="Fish Dock Logo"
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-[#0f4c81] flex items-center gap-1">
                FISH DOCK
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff6f59]"></span>
              </span>
              <span className="text-[10px] font-semibold text-[#ff6f59] tracking-wider uppercase -mt-1">
                Fresh Seafood Market
              </span>
            </div>
          </Link>

          {/* Delivery Location Selector */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-semibold text-[#0f4c81] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#ff6f59]" />
              <span className="text-slate-500">Deliver to:</span>
              <span className="max-w-[130px] truncate">{deliveryArea}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
          </div>

          {/* Search Bar matching mobile screenshot */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-md hidden md:block"
          >
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fish, e.g. Hilsa, Rui, Pabda, Prawn..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0f4c81] focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </form>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            <Link
              href="/track"
              className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0f4c81] px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Truck className="w-4 h-4 text-sky-600" />
              <span>Track Order</span>
            </Link>

            {/* Shopping Cart Button */}
            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0f4c81] hover:bg-[#0b3c65] text-white shadow-sm transition-all group"
            >
              <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold hidden sm:inline">
                ৳{indicativeSubtotal.toLocaleString()}
              </span>
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#ff6f59] text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs animate-bounce">
                  {totalCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-slate-700 hover:text-[#0f4c81]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
                placeholder="Search fish, e.g. Hilsa, Rui, Pabda..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-800"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </form>
        </div>
      </div>

      {/* Location Selector Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-sky-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-[#0f4c81] font-bold">
                <MapPin className="w-4 h-4 text-[#ff6f59]" />
                <h3>Select Delivery Area</h3>
              </div>
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-500 my-3">
              We dispatch fresh morning catches right from our Sadarghat & Mirpur hubs to every location in Dhaka.
            </p>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {DELIVERY_AREAS.map((area) => (
                <button
                  key={area}
                  onClick={() => {
                    setDeliveryArea(area);
                    setIsLocationModalOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                    deliveryArea === area
                      ? 'bg-sky-100 text-[#0f4c81] font-bold border border-sky-300'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>{area}</span>
                  {deliveryArea === area && (
                    <span className="w-2 h-2 rounded-full bg-[#0f4c81]"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-2 animate-in slide-in-from-top-2">
          <div className="pb-2 border-b border-slate-100">
            <button
              onClick={() => {
                setIsLocationModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-xs font-semibold text-[#0f4c81] w-full py-1.5"
            >
              <MapPin className="w-4 h-4 text-[#ff6f59]" />
              <span>Deliver to: {deliveryArea}</span>
              <ChevronDown className="w-3 h-3 text-slate-400 ml-auto" />
            </button>
          </div>
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0f4c81]"
          >
            All Fish Catalog
          </Link>
          <Link
            href="/track"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0f4c81]"
          >
            Track My Order
          </Link>
          <Link
            href="/cart"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0f4c81]"
          >
            Shopping Cart ({totalCount})
          </Link>
        </div>
      )}
    </header>
  );
}

