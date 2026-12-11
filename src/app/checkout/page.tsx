'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { useCartStore } from '@/store/cartStore';
import { submitOrder, getPublicSettings } from '@/lib/api';
import { Order, WhatsAppData, SystemSettings } from '@/types';
import { DELIVERY_AREAS, DELIVERY_SLOTS } from '@/lib/constants';
import {
  formatDigits,
  formatPrice,
  localizeArea,
  localizeCuttingOption,
  localizeOrderItemName,
  localizeProductName,
  localizeSlot,
  localizeUnit,
  useTranslation,
} from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';
import {
  ShieldCheck,
  MessageCircle,
  Truck,
  CheckCircle2,
  Copy,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';

export default function CheckoutPage() {
  const { lang, t } = useTranslation();
  const mounted = useIsMounted();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [whatsAppData, setWhatsAppData] = useState<WhatsAppData | null>(null);
  const [copied, setCopied] = useState(false);
  const [settings, setSettings] = useState<SystemSettings | null>(null);

  const { items, deliveryArea, getIndicativeSubtotal, clearCart } = useCartStore();

  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    delivery_address: '',
    preferred_delivery_slot: DELIVERY_SLOTS[0] as string,
    customer_notes: '',
  });

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => {});
  }, []);

  if (!mounted) return null;

  const activeDeliveryArea = selectedArea ?? deliveryArea ?? DELIVERY_AREAS[0];

  const subtotal = getIndicativeSubtotal();
  const baseDeliveryFee = Number(settings?.DEFAULT_DELIVERY_FEE || 60);
  const freeThreshold = Number(settings?.FREE_DELIVERY_THRESHOLD || 2000);
  const deliveryFee = subtotal >= freeThreshold || items.length === 0 ? 0 : baseDeliveryFee;
  const indicativeGrandTotal = subtotal + deliveryFee;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (items.length === 0) {
      setSubmitError(t.emptyCartSubmitError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!form.customer_name.trim() || !form.customer_phone.trim() || !form.delivery_address.trim()) {
      setSubmitError(t.incompleteFormError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        customer_name: form.customer_name.trim(),
        customer_phone: form.customer_phone.trim(),
        customer_email: form.customer_email.trim(),
        delivery_address: form.delivery_address.trim(),
        delivery_area: activeDeliveryArea,
        delivery_city: 'Dhaka',
        preferred_delivery_slot: form.preferred_delivery_slot,
        customer_notes: form.customer_notes.trim(),
        items: items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
          cutting_instruction: item.cutting_instruction,
        })),
      };

      const result = await submitOrder(payload);

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });

      setConfirmedOrder(result.order);
      setWhatsAppData(result.whatsapp);
      clearCart();
      // On phones the user is scrolled down at the submit button; bring the confirmation into view.
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.submitFailedError;
      setSubmitError(msg || t.submitFailedError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = () => {
    if (whatsAppData?.message_text) {
      navigator.clipboard.writeText(whatsAppData.message_text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col selection:bg-[#EBF4FA] selection:text-[#0B3954]">
      <Header settings={settings || undefined} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-6">
          <Link href="/cart" className="hover:text-[#0B3954] flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToCart}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0A2540] font-bold">{t.deliveryWhatsappConfirm}</span>
        </nav>

        {/* Success Screen after Order Creation */}
        {confirmedOrder && whatsAppData ? (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-200 shadow-md space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
                {t.orderSavedBackend}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
                {t.orderRequestSubmitted}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                {t.orderRefIntro}{' '}
                <strong className="text-[#0B3954] font-mono font-extrabold">
                  {confirmedOrder.order_reference}
                </strong>
                . {t.orderRefSuffix}
              </p>
            </div>

            {/* Big WhatsApp Confirmation Action Button */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#059669] to-[#0D9488] text-white text-center space-y-3 shadow-lg">
              <h3 className="font-extrabold text-lg sm:text-xl flex items-center justify-center gap-2">
                <MessageCircle className="w-6 h-6 fill-white" />
                <span>{t.confirmFinalPriceWa}</span>
              </h3>
              <p className="text-xs sm:text-sm text-emerald-50 max-w-lg mx-auto">
                {t.openWaDesc}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsAppData.deep_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-emerald-700 font-black text-sm shadow-md hover:bg-emerald-50 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span>{t.openWaNow}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-emerald-800/50 hover:bg-emerald-800/70 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copied ? t.copiedClipboard : t.copyWaMessage}</span>
                </button>
              </div>
            </div>

            {/* Order Details & Summary Card */}
            <div className="bg-[#F6F9FC] rounded-2xl p-4 sm:p-6 border border-[#DCE8F2] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#DCE8F2] gap-2">
                <div>
                  <span className="text-[11px] text-slate-400 font-medium">{t.customerLabel}</span>
                  <h4 className="text-sm font-bold text-[#0A2540]">
                    {confirmedOrder.customer_name} ({confirmedOrder.customer_phone})
                  </h4>
                  <p className="text-xs text-slate-500">
                    {confirmedOrder.delivery_address}, {localizeArea(confirmedOrder.delivery_area, lang)}
                  </p>
                </div>
                <div className="sm:text-right">
                  <span className="text-[11px] text-slate-400 font-medium">{t.deliverySlotLabel}</span>
                  <p className="text-xs font-bold text-[#0A2540]">
                    {localizeSlot(confirmedOrder.preferred_delivery_slot, lang)}
                  </p>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {t.requestedFishItems}
                </h5>
                <ul className="space-y-2 text-xs">
                  {confirmedOrder.items.map((it) => (
                    <li
                      key={it.id}
                      className="flex items-center justify-between py-1 border-b border-slate-100 last:border-0"
                    >
                      <div>
                        <span className="font-bold text-[#0A2540]">
                          {localizeOrderItemName(it.product_name_snapshot, lang)}
                        </span>
                        <span className="text-slate-500 ml-1.5">
                          ({formatDigits(it.quantity, lang)} {localizeUnit(it.unit_snapshot, lang)})
                        </span>
                        <span className="text-[10px] text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded ml-2">
                          {localizeCuttingOption(it.cutting_instruction, lang)}
                        </span>
                      </div>
                      <span className="font-bold text-[#0B3954]">
                        ≈ ৳ {formatPrice(Number(it.indicative_total), lang)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#DCE8F2] flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className="text-slate-700">{t.indicativeSubDelivery}</span>
                <span className="text-base sm:text-lg font-black text-[#0B3954]">
                  ≈ ৳{' '}
                  {formatPrice(
                    Number(confirmedOrder.indicative_subtotal) + Number(confirmedOrder.delivery_fee),
                    lang
                  )}
                </span>
              </div>
            </div>

            {/* Quick Link to Track Order */}
            <div className="flex items-center justify-between pt-2">
              <Link
                href={`/track?reference=${confirmedOrder.order_reference}`}
                className="text-xs font-bold text-[#0B3954] hover:underline flex items-center gap-1"
              >
                <Truck className="w-4 h-4 text-[#0D9488]" />
                <span>{t.trackThisOrder}</span>
              </Link>

              <Link
                href="/products"
                className="text-xs font-semibold text-slate-500 hover:text-[#0A2540]"
              >
                {t.continueShopping}
              </Link>
            </div>
          </div>
        ) : (
          /* Checkout Submission Form */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] space-y-6">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#0A2540] tracking-tight">
                    {t.deliveryContactDetails}
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">{t.noAccountReq}</p>
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                        {t.fullNameReq}
                      </label>
                      <input
                        type="text"
                        name="customer_name"
                        required
                        value={form.customer_name}
                        onChange={handleInputChange}
                        placeholder={t.fullNamePlaceholder}
                        className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                        {t.phoneReq}
                      </label>
                      <input
                        type="tel"
                        name="customer_phone"
                        required
                        value={form.customer_phone}
                        onChange={handleInputChange}
                        placeholder={t.phonePlaceholder}
                        className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                        {t.emailOpt}
                      </label>
                      <input
                        type="email"
                        name="customer_email"
                        value={form.customer_email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                        {t.deliveryAreaReq}
                      </label>
                      <select
                        name="delivery_area"
                        value={activeDeliveryArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                      >
                        {DELIVERY_AREAS.map((a) => (
                          <option key={a} value={a}>
                            {localizeArea(a, lang)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                      {t.completeAddressReq}
                    </label>
                    <textarea
                      name="delivery_address"
                      required
                      rows={2}
                      value={form.delivery_address}
                      onChange={handleInputChange}
                      placeholder={t.addressPlaceholder}
                      className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                      {t.preferredSlotReq}
                    </label>
                    <select
                      name="preferred_delivery_slot"
                      value={form.preferred_delivery_slot}
                      onChange={handleInputChange}
                      className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                    >
                      {DELIVERY_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {localizeSlot(s, lang)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0A2540] block mb-1">
                      {t.specialNotesLabel}
                    </label>
                    <textarea
                      name="customer_notes"
                      rows={2}
                      value={form.customer_notes}
                      onChange={handleInputChange}
                      placeholder={t.specialNotesPlaceholder}
                      className="w-full text-xs bg-[#F6F9FC] border border-[#DCE8F2] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540]"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting || items.length === 0}
                      className="w-full py-4 px-6 rounded-full bg-[#0B3954] hover:bg-[#082D42] disabled:bg-slate-300 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span>{t.submittingReq}</span>
                      ) : (
                        <>
                          <MessageCircle className="w-5 h-5 fill-white" />
                          <span>{t.submitOrderContinueWa}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar Summary */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] space-y-4">
                <h3 className="font-extrabold text-base text-[#0A2540] pb-3 border-b border-slate-100">
                  {t.cartItemsCount} ({formatDigits(items.length, lang)})
                </h3>

                <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => {
                    const displayName = localizeProductName(item.product, lang);
                    return (
                      <li key={item.product.id} className="text-xs flex items-center justify-between gap-2">
                        <div className="max-w-[175px]">
                          <span className="font-bold text-[#0A2540] block truncate">{displayName}</span>
                          <span className="text-[10px] text-slate-400">
                            {formatDigits(item.quantity, lang)} {localizeUnit(item.product.unit, lang)} •{' '}
                            {localizeCuttingOption(item.cutting_instruction, lang)}
                          </span>
                        </div>
                        <span className="font-extrabold text-[#0A2540] shrink-0">
                          ৳ {formatPrice(item.indicative_unit_price * item.quantity, lang)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>{t.indicativeFishSubtotal}</span>
                    <span className="font-bold text-[#0A2540]">৳ {formatPrice(subtotal, lang)}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>{t.estimatedDeliveryFee}</span>
                    <span className="font-bold text-[#0A2540]">
                      {deliveryFee === 0 ? (
                        <span className="text-[#059669] font-bold">{t.free}</span>
                      ) : (
                        `৳ ${formatPrice(deliveryFee, lang)}`
                      )}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-[#0A2540]">{t.indicativeTotal}</span>
                    <span className="text-xl font-black text-[#0B3954]">
                      ≈ ৳ {formatPrice(indicativeGrandTotal, lang)}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#EBF4FA] border border-[#CFE1F0] text-[11px] text-slate-600 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#0B3954]">
                    <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                    <span>{t.noAdvancePayment}</span>
                  </div>
                  <p>{t.noAdvancePaymentDesc}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <FloatingWhatsApp settings={settings || undefined} hideOnMobile />
      <MobileBottomNav />
      <Footer settings={settings || undefined} />
    </div>
  );
}
