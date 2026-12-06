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
  formatDigits,
  formatPrice,
  localizeArea,
  localizeCuttingOption,
  localizeOrderItemName,
  localizeSlot,
  localizeUnit,
  useTranslation,
} from '@/lib/i18n';
import {
  Search,
  Truck,
  CheckCircle2,
  Clock,
  MessageCircle,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const STATUS_KEYS = [
  'pending_confirmation',
  'price_confirmed',
  'confirmed',
  'processing',
  'out_for_delivery',
  'delivered',
] as const;

function TrackContent() {
  const searchParams = useSearchParams();
  const { lang, t } = useTranslation();
  const initialRef = searchParams.get('reference') || '';

  const [inputVal, setInputVal] = useState(initialRef);
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [whatsapp, setWhatsapp] = useState<WhatsAppData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
        setErrorMsg(`${t.orderNotFoundPrefix} "${val.trim()}". ${t.orderNotFoundSuffix}`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error tracking order.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialRef.trim()) return;
    let active = true;
    const isPhone = /^\+?[0-9]{8,15}$/.test(initialRef.trim());
    const query = isPhone ? { phone: initialRef.trim() } : { reference: initialRef.trim() };

    trackOrder(query)
      .then((res) => {
        if (!active) return;
        if (res && res.order) {
          setOrder(res.order);
          setWhatsapp(res.whatsapp);
          setErrorMsg(null);
        } else {
          setErrorMsg(`${t.orderNotFoundPrefix} "${initialRef.trim()}". ${t.orderNotFoundSuffix}`);
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setErrorMsg(err instanceof Error ? err.message : 'Error tracking order.');
      });

    return () => {
      active = false;
    };
  }, [initialRef, t.orderNotFoundPrefix, t.orderNotFoundSuffix]);

  const getStepState = (stepKey: string, currentStatus: string) => {
    const orderIndex = STATUS_KEYS.indexOf(currentStatus as (typeof STATUS_KEYS)[number]);
    const stepIndex = STATUS_KEYS.indexOf(stepKey as (typeof STATUS_KEYS)[number]);

    if (currentStatus === 'cancelled' || currentStatus === 'rejected') {
      return 'cancelled';
    }
    if (orderIndex >= stepIndex && orderIndex !== -1) return 'completed';
    return 'pending';
  };

  const getStatusLabel = (statusKey: string) => {
    const map = t.statusSteps as Record<string, string>;
    return map[statusKey] || statusKey.replace(/_/g, ' ');
  };

  return (
    <>
      {/* Search Box Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-[#EBF4FA] text-[#0B3954] flex items-center justify-center">
          <Truck className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
            {t.trackHeroTitle}
          </h1>
          <p className="text-xs text-slate-500 mt-1">{t.trackHeroSub}</p>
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
              placeholder={t.trackInputPlaceholder}
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-[#F6F9FC] border border-[#DCE8F2] rounded-full focus:outline-none focus:ring-2 focus:ring-[#0B3954] font-mono text-[#0A2540]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={loading || !inputVal.trim()}
            className="px-6 py-3 rounded-full bg-[#0B3954] hover:bg-[#082D42] disabled:bg-slate-300 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? t.searching : t.trackOrder}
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
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] space-y-8">
          {/* Order Header Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase font-bold text-slate-400">
                {t.orderIdLabel}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0B3954] font-mono">
                {order.order_reference}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t.placedOn}{' '}
                {new Date(order.created_at).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide bg-[#EBF4FA] text-[#0B3954] border border-[#CFE1F0]">
                {t.statusLabel} {getStatusLabel(order.status)}
              </span>
              {order.whatsapp_status === 'confirmed_via_whatsapp' && (
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t.waConfirmedBadge}
                </span>
              )}
            </div>
          </div>

          {/* Lifecycle Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.orderProgress}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {STATUS_KEYS.map((stepKey) => {
                const state = getStepState(stepKey, order.status);
                return (
                  <div
                    key={stepKey}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      state === 'completed'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-[#F6F9FC] border-[#DCE8F2] text-slate-400'
                    }`}
                  >
                    <div className="w-6 h-6 mx-auto rounded-full flex items-center justify-center mb-1.5">
                      {state === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                      ) : (
                        <Clock className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                    <span className="text-[10px] font-bold block leading-tight">
                      {getStatusLabel(stepKey)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing Overview */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#EBF4FA] border border-[#CFE1F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-600 font-medium block">
                {t.indicativeRequestedTotal}
              </span>
              <span className="text-base font-extrabold text-[#0A2540]">
                ≈ ৳ {formatPrice(Number(order.indicative_subtotal) + Number(order.delivery_fee), lang)}
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-600 font-medium block">
                {t.finalWaConfirmedAmount}
              </span>
              {order.final_confirmed_amount ? (
                <span className="text-2xl font-black text-[#059669]">
                  ৳ {formatPrice(Number(order.final_confirmed_amount), lang)}
                </span>
              ) : (
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md inline-block mt-0.5">
                  {t.pendingScaleConfirm}
                </span>
              )}
            </div>

            {whatsapp && (
              <a
                href={whatsapp.deep_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.chatOnWhatsapp}</span>
              </a>
            )}
          </div>

          {/* Items Ordered */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.orderedCatchItems}
            </h4>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-[#DCE8F2] bg-[#F6F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-[#0A2540]">
                      {localizeOrderItemName(item.product_name_snapshot, lang)}
                    </span>
                    <span className="text-slate-500 ml-2">
                      {t.requestedQty} {formatDigits(item.quantity, lang)} {localizeUnit(item.unit_snapshot, lang)}
                    </span>
                    {item.quantity_adjusted && (
                      <span className="text-[#059669] font-bold ml-2">
                        ({t.exactScaleWeight} {formatDigits(item.quantity_adjusted, lang)}{' '}
                        {localizeUnit(item.unit_snapshot, lang)})
                      </span>
                    )}
                    <div className="text-[11px] text-amber-800 mt-0.5">
                      {t.cutPrefix} {localizeCuttingOption(item.cutting_instruction, lang)}
                      {item.adjustment_reason && ` • ${t.notePrefix} ${item.adjustment_reason}`}
                    </div>
                  </div>
                  <div className="sm:text-right">
                    {item.final_total ? (
                      <span className="font-bold text-[#059669] text-sm">
                        ৳ {formatPrice(Number(item.final_total), lang)}
                      </span>
                    ) : (
                      <span className="font-bold text-[#0B3954]">
                        ≈ ৳ {formatPrice(Number(item.indicative_total), lang)}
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
              <span className="font-bold text-[#0A2540]">{t.deliveryAddressLabel} </span>
              <span>
                {order.delivery_address}, {localizeArea(order.delivery_area, lang)}
              </span>
            </div>
            <div>
              <span className="font-bold text-[#0A2540]">{t.slotLabel} </span>
              <span>{localizeSlot(order.preferred_delivery_slot, lang)}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function TrackPage() {
  const { t } = useTranslation();
  const [settings, setSettings] = useState<SystemSettings | null>(null);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col selection:bg-[#EBF4FA] selection:text-[#0B3954]">
      <Header settings={settings || undefined} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <Link href="/" className="hover:text-[#0B3954] transition-colors">
            {t.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0A2540] font-bold">{t.trackSeafoodOrder}</span>
        </nav>

        <Suspense
          fallback={
            <div className="text-center py-12 text-sm text-slate-400">
              {t.loadingOrderTracker}
            </div>
          }
        >
          <TrackContent />
        </Suspense>
      </main>

      <FloatingWhatsApp settings={settings || undefined} />
      <MobileBottomNav />
      <Footer settings={settings || undefined} />
    </div>
  );
}
