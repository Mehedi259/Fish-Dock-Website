'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SystemSettings } from '@/types';
import { useTranslation } from '@/lib/i18n';

interface FloatingWhatsAppProps {
  whatsappNumber?: string;
  settings?: SystemSettings;
  /** Hide on phones for pages that already show their own WhatsApp/total buttons near the bottom-right. */
  hideOnMobile?: boolean;
}

export default function FloatingWhatsApp({ whatsappNumber, settings, hideOnMobile = false }: FloatingWhatsAppProps) {
  const { lang, t } = useTranslation();
  const number = whatsappNumber || settings?.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';
  const cleanPhone = number.replace(/\D/g, '');
  const message =
    lang === 'bn'
      ? 'হ্যালো ফিশ ডক! আমি আজকের তাজা মাছের প্রাপ্যতা ও বাজারদর সম্পর্কে জানতে চাই।'
      : "Hello Fish Dock! I want to check today's fresh fish availability and market rates.";
  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={`fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-40 group ${hideOnMobile ? 'hidden md:block' : ''}`}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-[#059669] hover:bg-[#047857] text-white px-3.5 sm:px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
        aria-label={t.orderOnWhatsapp}
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
        <span className="text-xs sm:text-sm font-bold hidden sm:inline">
          {t.orderOnWhatsapp}
        </span>
      </a>
    </div>
  );
}
