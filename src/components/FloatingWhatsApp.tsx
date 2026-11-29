'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SystemSettings } from '@/types';

interface FloatingWhatsAppProps {
  whatsappNumber?: string;
  settings?: SystemSettings;
}

export default function FloatingWhatsApp({ whatsappNumber, settings }: FloatingWhatsAppProps) {
  const number = whatsappNumber || settings?.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';
  const cleanPhone = number.replace(/\D/g, '');
  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hello Fish Dock! I want to check today\'s fresh fish availability and market rates.')}`;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 group">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 sm:px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
        <span className="text-xs sm:text-sm font-bold hidden sm:inline">
          Order on WhatsApp
        </span>
      </a>
    </div>
  );
}
