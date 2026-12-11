'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ShimmerImage from '@/components/ShimmerImage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { useCartStore } from '@/store/cartStore';
import { getPublicSettings } from '@/lib/api';
import { SystemSettings } from '@/types';
import { CUTTING_OPTIONS, FALLBACK_FISH_IMAGE } from '@/lib/constants';
import {
  formatDigits,
  formatPrice,
  localizeCuttingOption,
  localizeProductName,
  localizeUnit,
  useTranslation,
} from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';
import {
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingBag,
  Info,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function CartPage() {
  const { lang, t } = useTranslation();
  const mounted = useIsMounted();
  const [settings, setSettings] = useState<SystemSettings | null>(null);

  const {
    items,
    removeItem,
    updateQuantity,
    updateCutting,
    clearCart,
    getIndicativeSubtotal,
  } = useCartStore();

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => {});
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F6F9FC] flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12 flex items-center justify-center">
          <div className="animate-pulse text-sm text-slate-400">{t.loadingCart}</div>
        </main>
        <Footer />
      </div>
    );
  }

  const subtotal = getIndicativeSubtotal();
  const baseDeliveryFee = Number(settings?.DEFAULT_DELIVERY_FEE || 60);
  const freeThreshold = Number(settings?.FREE_DELIVERY_THRESHOLD || 2000);
  const deliveryFee = subtotal >= freeThreshold || items.length === 0 ? 0 : baseDeliveryFee;
  const indicativeGrandTotal = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col selection:bg-[#EBF4FA] selection:text-[#0B3954]">
      <Header settings={settings || undefined} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <Link href="/" className="hover:text-[#0B3954] transition-colors">
            {t.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0A2540] font-bold">{t.shoppingCart}</span>
        </nav>

        <div className="flex items-center justify-between pb-3 border-b border-[#DCE8F2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
              {t.reviewCart}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {formatDigits(items.length, lang)} {t.uniqueItemsSelected}
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold text-[#E85D4A] hover:text-rose-700 transition-colors cursor-pointer"
            >
              {t.clearCart}
            </button>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const img =
                  item.product.primary_image_url ||
                  (item.product.images && item.product.images[0]?.image_url) ||
                  FALLBACK_FISH_IMAGE;
                const step =
                  typeof item.product.step_qty === 'string'
                    ? parseFloat(item.product.step_qty)
                    : item.product.step_qty || 0.5;
                const itemTotal = item.indicative_unit_price * item.quantity;
                const displayName = localizeProductName(item.product, lang);

                return (
                  <div
                    key={item.product.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                  >
                    <div className="flex items-start gap-3.5 w-full sm:w-auto">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F9FBFD] shrink-0 border border-[#DCE8F2]">
                        <ShimmerImage src={img} alt={displayName} fill className="object-contain p-1" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/products/${item.product.slug}`}
                          className="font-bold text-sm sm:text-base text-[#0A2540] hover:text-[#0B3954] transition-colors block truncate"
                        >
                          {displayName}
                        </Link>
                        <p className="text-xs font-extrabold text-[#0B3954] mt-1">
                          ৳ {formatPrice(item.indicative_unit_price, lang)} / {localizeUnit(item.product.unit, lang)}
                        </p>

                        {/* Editable Cutting Style right in Cart */}
                        {item.product.allows_cutting_instructions !== false && (
                          <div className="mt-2">
                            <select
                              value={item.cutting_instruction}
                              onChange={(e) => updateCutting(item.product.id, e.target.value)}
                              aria-label={t.cuttingPref}
                              className="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#0B3954] max-w-full cursor-pointer"
                            >
                              {CUTTING_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {localizeCuttingOption(opt, lang)}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quantity & Pricing Controls */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-[#DCE8F2] rounded-xl bg-[#F6F9FC] p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                Math.round((item.quantity - step) * 100) / 100
                              )
                            }
                            className="w-7 h-7 rounded-lg bg-white text-[#0B3954] hover:bg-[#EBF4FA] flex items-center justify-center font-bold shadow-xs active:scale-95 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-16 text-center font-bold text-xs text-[#0A2540]">
                            {formatDigits(item.quantity, lang)} {localizeUnit(item.product.unit, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                Math.round((item.quantity + step) * 100) / 100
                              )
                            }
                            className="w-7 h-7 rounded-lg bg-white text-[#0B3954] hover:bg-[#EBF4FA] flex items-center justify-center font-bold shadow-xs active:scale-95 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          className="p-1.5 text-slate-400 hover:text-[#E85D4A] transition-colors cursor-pointer"
                          title={t.removeItem}
                          aria-label={t.removeItem}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-extrabold text-[#0A2540] block">
                          ≈ ৳ {formatPrice(itemTotal, lang)}
                        </span>
                        <span className="text-[10px] text-slate-400">{t.indicativeItemTotal}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary & Proceed Button */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] space-y-4">
                <h3 className="font-extrabold text-base text-[#0A2540] pb-3 border-b border-slate-100">
                  {t.estimatedSummary}
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>{t.indicativeFishSubtotal}</span>
                    <span className="font-bold text-[#0A2540]">
                      ৳ {formatPrice(subtotal, lang)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600">
                    <span>{t.estimatedDeliveryFee}</span>
                    <span className="font-bold text-[#0A2540]">
                      {deliveryFee === 0 ? (
                        <span className="text-[#059669] font-extrabold">{t.free}</span>
                      ) : (
                        `৳ ${formatPrice(deliveryFee, lang)}`
                      )}
                    </span>
                  </div>

                  {subtotal < freeThreshold && (
                    <p className="text-[11px] text-[#0B3954] bg-[#EBF4FA] border border-[#CFE1F0] p-2.5 rounded-xl font-medium">
                      {t.addPrefix} ৳{formatPrice(freeThreshold - subtotal, lang)} {t.addMoreFreeDelivery}
                    </p>
                  )}

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-[#0A2540]">{t.indicativeTotal}</span>
                    <span className="text-xl font-black text-[#0B3954]">
                      ≈ ৳ {formatPrice(indicativeGrandTotal, lang)}
                    </span>
                  </div>
                </div>

                {/* Fluctuation Notice */}
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200/80 text-[11px] text-amber-900 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-snug">{t.notPayingNowNote}</p>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-3.5 px-6 rounded-full bg-[#0B3954] hover:bg-[#082D42] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <span>{t.proceedCheckout}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Quality Guarantee Card */}
              <div className="bg-[#EBF4FA] rounded-2xl p-4 border border-[#CFE1F0] flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-[#0D9488] shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-[#0A2540]">{t.freshnessWeightAssurance}</h4>
                  <p className="text-slate-600 text-[11px]">{t.freshnessWeightAssuranceDesc}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#DCE8F2] max-w-md mx-auto my-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#EBF4FA] text-[#0B3954] flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-[#0A2540]">{t.cartEmpty}</h3>
            <p className="text-xs text-slate-500">{t.cartEmptyDesc}</p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 rounded-full bg-[#0B3954] text-white text-xs font-bold hover:bg-[#082D42] transition-colors"
            >
              {t.browseFreshFish}
            </Link>
          </div>
        )}
      </main>

      <FloatingWhatsApp settings={settings || undefined} hideOnMobile />
      <MobileBottomNav />
      <Footer settings={settings || undefined} />
    </div>
  );
}
