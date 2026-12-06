'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageCircle, Mail, MapPin, Shield, Heart } from 'lucide-react';
import { SystemSettings } from '@/types';
import { useTranslation } from '@/lib/i18n';

interface FooterProps {
  settings?: SystemSettings;
}

export default function Footer({ settings }: FooterProps) {
  const { t } = useTranslation();
  const whatsappNumber = settings?.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';
  const cleanPhone = whatsappNumber.replace(/\D/g, '');
  const storePhone = settings?.STORE_PHONE || '+8801712345678';
  const cleanStorePhone = storePhone.replace(/\s+/g, '');
  const storeEmail = settings?.STORE_EMAIL || 'care@fishdock.com';

  return (
    <footer className="bg-[#061F2F] text-slate-300 pt-12 pb-24 md:pb-12 border-t border-[#0F354D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 w-fit">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-sky-400/50 bg-white">
                <Image src="/logo.jpg" alt="Fish Dock Logo" fill className="object-contain p-0.5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {t.brandName}
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E85D4A] ml-1"></span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t.footerAbout}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${cleanPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 text-xs font-semibold border border-emerald-500/30 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.waHelpline}</span>
              </a>
              <a
                href={`tel:${cleanStorePhone}`}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-400/15 text-sky-200 hover:bg-sky-400/25 text-xs font-semibold border border-sky-400/30 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{t.callUs}</span>
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              {t.fishVarieties}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products?category=river-fish" className="hover:text-white transition-colors">
                  {t.catRiver}
                </Link>
              </li>
              <li>
                <Link href="/products?category=sea-fish" className="hover:text-white transition-colors">
                  {t.catSea}
                </Link>
              </li>
              <li>
                <Link href="/products?category=prawn" className="hover:text-white transition-colors">
                  {t.catPrawn}
                </Link>
              </li>
              <li>
                <Link href="/products?category=crab" className="hover:text-white transition-colors">
                  {t.catCrab}
                </Link>
              </li>
              <li>
                <Link href="/products?category=live-fish" className="hover:text-white transition-colors">
                  {t.catLive}
                </Link>
              </li>
              <li>
                <Link href="/products?category=premium-fish" className="hover:text-white transition-colors">
                  {t.catPremium}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              {t.customerSupport}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/track" className="hover:text-white transition-colors">
                  {t.trackYourOrder}
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  {t.shoppingCart}
                </Link>
              </li>
              <li>
                <Link href="/products?saved=true" className="hover:text-white transition-colors">
                  {t.savedWishlistTitle}
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-white transition-colors">
                  {t.howWaOrderingWorks}
                </Link>
              </li>
              <li>
                <Link href="/#faqs" className="hover:text-white transition-colors">
                  {t.faqsFreshness}
                </Link>
              </li>
              <li>
                <span className="text-slate-400">{t.dhakaDeliveries}</span>
              </li>
            </ul>
          </div>

          {/* Contact Hub */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              {t.contactHubs}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E85D4A] shrink-0 mt-0.5" />
                <span>{t.hubAddress}</span>
              </li>
              <li>
                <a
                  href={`tel:${cleanStorePhone}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{storePhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${storeEmail}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{storeEmail}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Dynamic Pricing Clarification */}
        <div className="p-4 rounded-2xl bg-[#0B2D44]/80 border border-[#16425E] text-xs text-slate-300 flex items-start gap-3 mb-8">
          <Shield className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">{t.priceIntegrityTitle}</strong> {t.priceIntegrityDesc}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#123750] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} {t.copyright}</p>
          <p className="flex items-center gap-1">
            {t.engineeredWith} <Heart className="w-3.5 h-3.5 text-[#E85D4A] fill-[#E85D4A]" /> {t.forSeafoodLovers}
          </p>
        </div>
      </div>
    </footer>
  );
}
