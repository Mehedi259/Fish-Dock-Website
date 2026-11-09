'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { useCartStore } from '@/store/cartStore';
import { submitOrder, getPublicSettings } from '@/lib/api';
import { Order, WhatsAppData, SystemSettings } from '@/types';
import {
  ShieldCheck,
  MessageCircle,
  Truck,
  CheckCircle2,
  Copy,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  Clock,
  ArrowLeft
} from 'lucide-react';

const DELIVERY_AREAS = [
  'Mirpur, Dhaka',
  'Uttara, Dhaka',
  'Gulshan & Banani, Dhaka',
  'Dhanmondi, Dhaka',
  'Mohammadpur, Dhaka',
  'Badda & Rampura, Dhaka',
  'Bashundhara R/A, Dhaka',
  'Motijheel & Old Dhaka',
  'Khilgaon & Malibagh, Dhaka',
];

const DELIVERY_SLOTS = [
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Express Catch (Earliest Available)',
];

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [whatsAppData, setWhatsAppData] = useState<WhatsAppData | null>(null);
  const [copied, setCopied] = useState(false);
  const [settings, setSettings] = useState<SystemSettings | null>(null);

  const { items, deliveryArea, getIndicativeSubtotal, clearCart } = useCartStore();

  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    delivery_address: '',
    delivery_area: deliveryArea || 'Mirpur, Dhaka',
    preferred_delivery_slot: DELIVERY_SLOTS[0],
    customer_notes: '',
  });

  useEffect(() => {
    setMounted(true);
    getPublicSettings().then(setSettings).catch(() => {});
  }, []);

  useEffect(() => {
    if (deliveryArea) {
      setForm((prev) => ({ ...prev, delivery_area: deliveryArea }));
    }
  }, [deliveryArea]);

  if (!mounted) return null;

  const subtotal = getIndicativeSubtotal();
  const deliveryFee = subtotal >= 2000 || items.length === 0 ? 0 : 60;
  const indicativeGrandTotal = subtotal + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (items.length === 0) {
      setSubmitError('Your cart is empty. Please add fish products before placing an order.');
      return;
    }

    if (!form.customer_name.trim() || !form.customer_phone.trim() || !form.delivery_address.trim()) {
      setSubmitError('Please complete your name, phone number, and delivery address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        customer_name: form.customer_name.trim(),
        customer_phone: form.customer_phone.trim(),
        customer_email: form.customer_email.trim(),
        delivery_address: form.delivery_address.trim(),
        delivery_area: form.delivery_area,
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

      // Trigger Confetti Celebration
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });

      setConfirmedOrder(result.order);
      setWhatsAppData(result.whatsapp);
      clearCart();
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit order request. Please check your details and try again.');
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
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-[#0f4c81]">
      <Header settings={settings || undefined} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-6">
          <Link href="/cart" className="hover:text-[#0f4c81] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Cart</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-700 font-bold">Delivery & WhatsApp Confirmation</span>
        </nav>

        {/* Success Screen after Order Creation */}
        {confirmedOrder && whatsAppData ? (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-100 shadow-md space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
                Order Saved in Backend
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Order Request Submitted!
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Your order reference is <strong className="text-[#0f4c81] font-mono font-extrabold">{confirmedOrder.order_reference}</strong>.
                Now please continue to WhatsApp so our team can verify today&apos;s morning catch weight and confirm your final amount.
              </p>
            </div>

            {/* Big WhatsApp Confirmation Action Button */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-center space-y-3 shadow-lg">
              <h3 className="font-extrabold text-lg sm:text-xl flex items-center justify-center gap-2">
                <MessageCircle className="w-6 h-6 fill-white" />
                <span>Confirm Final Price on WhatsApp</span>
              </h3>
              <p className="text-xs sm:text-sm text-emerald-50 max-w-lg mx-auto">
                Click below to open our pre-filled WhatsApp conversation with your complete order breakdown and address.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsAppData.deep_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-emerald-700 font-black text-sm shadow-md hover:bg-emerald-50 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span>Open WhatsApp Now</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-emerald-700/60 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copied ? 'Copied to Clipboard!' : 'Copy WhatsApp Message'}</span>
                </button>
              </div>
            </div>

            {/* Order Details & Summary Card */}
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200 gap-2">
                <div>
                  <span className="text-[11px] text-slate-400 font-medium">Customer</span>
                  <h4 className="text-sm font-bold text-slate-900">{confirmedOrder.customer_name} ({confirmedOrder.customer_phone})</h4>
                  <p className="text-xs text-slate-500">{confirmedOrder.delivery_address}, {confirmedOrder.delivery_area}</p>
                </div>
                <div className="sm:text-right">
                  <span className="text-[11px] text-slate-400 font-medium">Delivery Slot</span>
                  <p className="text-xs font-bold text-slate-800">{confirmedOrder.preferred_delivery_slot}</p>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Requested Fish Items:
                </h5>
                <ul className="space-y-2 text-xs">
                  {confirmedOrder.items.map((it) => (
                    <li key={it.id} className="flex items-center justify-between py-1 border-b border-slate-100 last:border-0">
                      <div>
                        <span className="font-bold text-slate-800">{it.product_name_snapshot}</span>
                        <span className="text-slate-500 ml-1.5">({it.quantity} {it.unit_snapshot})</span>
                        <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded ml-2">
                          {it.cutting_instruction}
                        </span>
                      </div>
                      <span className="font-bold text-[#0f4c81]">≈ ৳ {Number(it.indicative_total).toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className="text-slate-700">Indicative Subtotal + Delivery</span>
                <span className="text-base sm:text-lg font-black text-[#0f4c81]">
                  ≈ ৳ {(Number(confirmedOrder.indicative_subtotal) + Number(confirmedOrder.delivery_fee)).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Quick Link to Track Order */}
            <div className="flex items-center justify-between pt-2">
              <Link
                href={`/track?reference=${confirmedOrder.order_reference}`}
                className="text-xs font-bold text-[#0f4c81] hover:underline flex items-center gap-1"
              >
                <Truck className="w-4 h-4 text-sky-600" />
                <span>Track this Order</span>
              </Link>

              <Link
                href="/products"
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          /* Checkout Submission Form */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Delivery & Contact Details
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    No account required. Please provide accurate details for morning catch dispatch.
                  </p>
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
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="customer_name"
                        required
                        value={form.customer_name}
                        onChange={handleInputChange}
                        placeholder="e.g. Shakil Hasan"
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                        Phone Number (WhatsApp Active) *
                      </label>
                      <input
                        type="tel"
                        name="customer_phone"
                        required
                        value={form.customer_phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 01712345678"
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="customer_email"
                        value={form.customer_email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                        Delivery Area (Dhaka) *
                      </label>
                      <select
                        name="delivery_area"
                        value={form.delivery_area}
                        onChange={handleInputChange}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                      >
                        {DELIVERY_AREAS.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Complete Delivery Address *
                    </label>
                    <textarea
                      name="delivery_address"
                      required
                      rows={2}
                      value={form.delivery_address}
                      onChange={handleInputChange}
                      placeholder="House #, Road #, Sector/Block, Apartment name & floor"
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Preferred Delivery Window *
                    </label>
                    <select
                      name="preferred_delivery_slot"
                      value={form.preferred_delivery_slot}
                      onChange={handleInputChange}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                    >
                      {DELIVERY_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Special Fish Cleaning & Cutting Notes
                    </label>
                    <textarea
                      name="customer_notes"
                      rows={2}
                      value={form.customer_notes}
                      onChange={handleInputChange}
                      placeholder="e.g. Please leave Ilish eggs intact, cut Rui into large pieces, split head into two..."
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-900"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting || items.length === 0}
                      className="w-full py-4 px-6 rounded-full bg-[#0f4c81] hover:bg-[#0b3c65] disabled:bg-slate-300 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
                    >
                      {isSubmitting ? (
                        <span>Submitting Request...</span>
                      ) : (
                        <>
                          <MessageCircle className="w-5 h-5 fill-white" />
                          <span>Submit Order & Continue to WhatsApp</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar Summary */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                <h3 className="font-extrabold text-base text-slate-900 pb-3 border-b border-slate-100">
                  Cart Items ({items.length})
                </h3>

                <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.product.id} className="text-xs flex items-center justify-between">
                      <div className="max-w-[170px]">
                        <span className="font-bold text-slate-800 block truncate">{item.product.name}</span>
                        <span className="text-[10px] text-slate-400">
                          {item.quantity} {item.product.unit} • {item.cutting_instruction}
                        </span>
                      </div>
                      <span className="font-extrabold text-slate-900">
                        ৳ {(item.indicative_unit_price * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Indicative Subtotal</span>
                    <span className="font-bold text-slate-900">৳ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Estimated Delivery Fee</span>
                    <span className="font-bold text-slate-900">
                      {deliveryFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `৳ ${deliveryFee}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-slate-900">Indicative Total</span>
                    <span className="text-xl font-black text-[#0f4c81]">
                      ≈ ৳ {indicativeGrandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 text-[11px] text-slate-600 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#0f4c81]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>No Advance Payment Required</span>
                  </div>
                  <p>
                    You will confirm the morning market rate on WhatsApp once we weigh the exact fish.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <FloatingWhatsApp settings={settings || undefined} />
      <MobileBottomNav />
      <Footer settings={settings || undefined} />
    </div>
  );
}

