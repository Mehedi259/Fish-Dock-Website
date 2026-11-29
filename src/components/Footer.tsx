'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageCircle, Mail, MapPin, Shield, Clock, Heart } from 'lucide-react';
import { SystemSettings } from '@/types';

interface FooterProps {
  settings?: SystemSettings;
}

export default function Footer({ settings }: FooterProps) {
  const whatsappNumber = settings?.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';
  const cleanPhone = whatsappNumber.replace(/\D/g, '');

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-sky-400 bg-white">
                <Image src="/logo.jpg" alt="Fish Dock Logo" fill className="object-contain p-0.5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                FISH DOCK
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff6f59] ml-1"></span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Fish Dock is Bangladesh’s premier chemical-free fish e-commerce platform. Sourced at dawn from trusted fishermen along the Padma, Meghna, and Bay of Bengal, weighed and confirmed live on WhatsApp, and delivered fresh to your door in insulated ice packing.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${cleanPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 text-xs font-semibold border border-emerald-500/30 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Helpline</span>
              </a>
              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600/20 text-sky-300 hover:bg-sky-600/30 text-xs font-semibold border border-sky-500/30 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Us</span>
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Fish Varieties
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products?category=river-fish" className="hover:text-white transition-colors">
                  Padma & Meghna River Fish
                </Link>
              </li>
              <li>
                <Link href="/products?category=sea-fish" className="hover:text-white transition-colors">
                  Bay of Bengal Sea Fish
                </Link>
              </li>
              <li>
                <Link href="/products?category=prawn" className="hover:text-white transition-colors">
                  Golda & Bagda Prawns
                </Link>
              </li>
              <li>
                <Link href="/products?category=crab" className="hover:text-white transition-colors">
                  Sundarbans Live Mud Crab
                </Link>
              </li>
              <li>
                <Link href="/products?category=live-fish" className="hover:text-white transition-colors">
                  Live Indigenous Catch
                </Link>
              </li>
              <li>
                <Link href="/products?category=premium-fish" className="hover:text-white transition-colors">
                  Premium & Trophy Fish
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/track" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How WhatsApp Ordering Works
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition-colors">
                  FAQs & Freshness Guarantee
                </a>
              </li>
              <li>
                <span className="text-slate-500">Dhaka Deliveries: 7:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Hub */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Contact & Hubs
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#ff6f59] shrink-0 mt-0.5" />
                <span>Ghat #4, Sadarghat & Mirpur-1 Fish Market Hub, Dhaka-1216</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{settings?.STORE_PHONE || '+8801712345678'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{settings?.STORE_EMAIL || 'care@fishdock.com'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Dynamic Pricing Clarification */}
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-400 flex items-start gap-3 mb-8">
          <Shield className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-slate-200">Price Integrity Guarantee:</strong> Because seafood market prices vary each morning depending on river landing catches and tides, our website displays indicative listed rates. Our team verifies the fresh catch on calibrated digital scales and confirms the final price and piece size with you on WhatsApp prior to dispatch.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Fish Dock Bangladesh. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for genuine fresh seafood lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}

