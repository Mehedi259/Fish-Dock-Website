'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { trackOrder, getPublicSettings } from '@/lib/api';
import { Order, WhatsAppData, SystemSettings } from '@/types';
import {
  Search,
  Truck,
  CheckCircle2,
  Clock,
  MessageCircle,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const STATUS_STEPS = [
  { key: 'pending_confirmation', label: 'Pending Confirmation' },
  { key: 'price_confirmed', label: 'Price Confirmed on WhatsApp' },
  { key: 'confirmed', label: 'Confirmed & Scheduled' },
  { key: 'processing', label: 'Hygienic Cutting & Ice Packing' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered Fresh' },
];

function TrackContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('reference') || '';

  const [inputVal, setInputVal] = useState(initialRef);
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [whatsapp, setWhatsapp] = useState<WhatsAppData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialRef) {
      handleSearch(initialRef);
    }
  }, [initialRef]);

  const handleSearch = async (val: string) => {
    if (!val.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    setOrder(null);
    setWhatsapp(null);

    try {
      const isPhone = /^\+?[0-9]{8,15}$/.test(val.trim());
      const query = isPhone ? { phone: val.trim() } : { reference: val.trim() };
      const res = await trackOrder(query);

      if (res && res.order) {
        setOrder(res.order);
        setWhatsapp(res.whatsapp);
      } else {
        setErrorMsg(`No matching order found for "${val.trim()}". Please double-check your Order ID (e.g. FD-2026-1001) or Phone Number.`);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error tracking order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStepState = (stepKey: string, currentStatus: string) => {
    const orderIndex = STATUS_STEPS.findIndex((s) => s.key === currentStatus);
    const stepIndex = STATUS_STEPS.findIndex((s) => s.key === stepKey);

    if (currentStatus === 'cancelled' || currentStatus === 'rejected') {
      return 'cancelled';
    }
    if (orderIndex >= stepIndex && orderIndex !== -1) return 'completed';
    return 'pending';
  };

  return (
    <>
      {/* Search Box Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-sky-50 text-[#0f4c81] flex items-center justify-center">
          <Truck className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Track Your Fresh Catch Order
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Enter your Order ID (e.g. FD-2026-1001) or registered phone number
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(inputVal);
          }}
          className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
        >
          <div className="relative flex-1">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="FD-2026-XXXX or 017XXXXXXXX"
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0f4c81] font-mono text-slate-900"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={loading || !inputVal.trim()}
            className="px-6 py-3 rounded-full bg-[#0f4c81] hover:bg-[#0b3c65] disabled:bg-slate-300 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
          >
            {loading ? 'Searching...' : 'Track Order'}
          </button>
        </form>

        {errorMsg && (
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Order Details View */}
      {order && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-8 animate-in fade-in duration-300">
          {/* Order Header Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase font-bold text-slate-400">
                Order ID
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0f4c81] font-mono">
                {order.order_reference}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Placed on {new Date(order.created_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide bg-sky-100 text-[#0f4c81]">
                Status: {order.status.replace(/_/g, ' ')}
              </span>
              {order.whatsapp_status === 'confirmed_via_whatsapp' && (
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  WhatsApp Confirmed
                </span>
              )}
            </div>
          </div>

          {/* Lifecycle Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Order Progress:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {STATUS_STEPS.map((step) => {
                const state = getStepState(step.key, order.status);
                return (
                  <div
                    key={step.key}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      state === 'completed'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-slate-50 border-slate-100 text-slate-400'
                    }`}
                  >
                    <div className="w-6 h-6 mx-auto rounded-full flex items-center justify-center mb-1.5">
                      {state === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Clock className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                    <span className="text-[10px] font-bold block leading-tight">
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing Overview */}
          <div className="p-4 sm:p-6 rounded-2xl bg-sky-50/60 border border-sky-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500 font-medium block">
                Indicative Requested Total:
              </span>
              <span className="text-base font-extrabold text-slate-800">
                ≈ ৳ {(Number(order.indicative_subtotal) + Number(order.delivery_fee)).toLocaleString()}
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-500 font-medium block">
                Final WhatsApp Confirmed Amount:
              </span>
              {order.final_confirmed_amount ? (
                <span className="text-2xl font-black text-emerald-700">
                  ৳ {Number(order.final_confirmed_amount).toLocaleString()}
                </span>
              ) : (
                <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md inline-block">
                  Pending Scale Weight Confirmation
                </span>
              )}
            </div>

            {whatsapp && (
              <a
                href={whatsapp.deep_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
          </div>

          {/* Items Ordered */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Ordered Catch Items:
            </h4>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800">{item.product_name_snapshot}</span>
                    <span className="text-slate-500 ml-2">
                      Requested: {item.quantity} {item.unit_snapshot}
                    </span>
                    {item.quantity_adjusted && (
                      <span className="text-emerald-700 font-bold ml-2">
                        (Exact Scale Weight: {item.quantity_adjusted} {item.unit_snapshot})
                      </span>
                    )}
                    <div className="text-[11px] text-amber-800 mt-0.5">
                      Cut: {item.cutting_instruction}
                      {item.adjustment_reason && ` • Note: ${item.adjustment_reason}`}
                    </div>
                  </div>
                  <div className="sm:text-right">
                    {item.final_total ? (
                      <span className="font-bold text-emerald-700 text-sm">
                        ৳ {Number(item.final_total).toLocaleString()}
                      </span>
                    ) : (
                      <span className="font-bold text-[#0f4c81]">
                        ≈ ৳ {Number(item.indicative_total).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Destination */}
          <div className="pt-4 border-t border-slate-100 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-bold text-slate-800">Delivery Address: </span>
              <span>{order.delivery_address}, {order.delivery_area}</span>
            </div>
            <div>
              <span className="font-bold text-slate-800">Slot: </span>
              <span>{order.preferred_delivery_slot}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function TrackPage() {
  const [settings, setSettings] = useState<SystemSettings | null>(null);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-[#0f4c81]">
      <Header settings={settings || undefined} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <Link href="/" className="hover:text-[#0f4c81]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-700 font-bold">Track Your Seafood Order</span>
        </nav>

        <Suspense fallback={<div className="text-center py-12 text-sm text-slate-400">Loading order tracker...</div>}>
          <TrackContent />
        </Suspense>
      </main>

      <FloatingWhatsApp settings={settings || undefined} />
      <MobileBottomNav />
      <Footer settings={settings || undefined} />
    </div>
  );
}
