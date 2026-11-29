'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { useCartStore } from '@/store/cartStore';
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
  const [mounted, setMounted] = useState(false);
  const {
    items,
    removeItem,
    updateQuantity,
    updateCutting,
    clearCart,
    getIndicativeSubtotal
  } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12 flex items-center justify-center">
          <div className="animate-pulse text-sm text-slate-400">Loading cart...</div>
        </main>
        <Footer />
      </div>
    );
  }

  const subtotal = getIndicativeSubtotal();
  const deliveryFee = subtotal >= 2000 || items.length === 0 ? 0 : 60;
  const indicativeGrandTotal = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-[#0f4c81]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <Link href="/" className="hover:text-[#0f4c81]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-700 font-bold">Shopping Cart</span>
        </nav>

        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Review Your Fresh Fish Cart
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {items.length} unique fish items selected
            </p>
          </div>

          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs font-semibold text-rose-600 hover:text-rose-800 transition-colors"
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const img = item.product.primary_image_url ||
                  (item.product.images && item.product.images[0]?.image_url) ||
                  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&q=80';
                const step = typeof item.product.step_qty === 'string'
                  ? parseFloat(item.product.step_qty)
                  : item.product.step_qty || 0.5;
                const itemTotal = item.indicative_unit_price * item.quantity;

                return (
                  <div
                    key={item.product.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-xs flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                        <Image src={img} alt={item.product.name} fill className="object-contain bg-white" />
                      </div>
                      <div>
                        <Link
                          href={`/products/${item.product.slug}`}
                          className="font-bold text-sm sm:text-base text-slate-900 hover:text-[#0f4c81] transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        {item.product.bangla_name && (
                          <p className="text-xs text-slate-400">{item.product.bangla_name}</p>
                        )}
                        <p className="text-xs font-extrabold text-[#0f4c81] mt-1">
                          ৳ {item.indicative_unit_price.toLocaleString()} / {item.product.unit}
                        </p>
                        <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md mt-1 inline-block">
                          {item.cutting_instruction}
                        </span>
                      </div>
                    </div>

                    {/* Quantity & Pricing Controls */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, Math.round((item.quantity - step) * 100) / 100)}
                            className="w-7 h-7 rounded-lg bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold shadow-xs active:scale-95"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-14 text-center font-bold text-xs text-slate-800">
                            {item.quantity} {item.product.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, Math.round((item.quantity + step) * 100) / 100)}
                            className="w-7 h-7 rounded-lg bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold shadow-xs active:scale-95"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-extrabold text-slate-900 block">
                          ≈ ৳ {itemTotal.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-400">Indicative item total</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary & Proceed Button */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                <h3 className="font-extrabold text-base text-slate-900 pb-3 border-b border-slate-100">
                  Estimated Summary
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Indicative Fish Subtotal</span>
                    <span className="font-bold text-slate-900">৳ {subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600">
                    <span>Estimated Delivery Fee</span>
                    <span className="font-bold text-slate-900">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-extrabold">FREE</span>
                      ) : (
                        `৳ ${deliveryFee}`
                      )}
                    </span>
                  </div>

                  {subtotal < 2000 && (
                    <p className="text-[11px] text-sky-700 bg-sky-50 p-2 rounded-xl">
                      Add ৳{(2000 - subtotal).toLocaleString()} more for Free Delivery!
                    </p>
                  )}

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-slate-900">Indicative Total</span>
                    <span className="text-xl font-black text-[#0f4c81]">
                      ≈ ৳ {indicativeGrandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Fluctuation Notice */}
                <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-[11px] text-amber-900 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-snug">
                    You are not paying now. Our team will verify the fresh morning catch weight on digital scale and confirm final exact pricing via WhatsApp before packing.
                  </p>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-3.5 px-6 rounded-full bg-[#0f4c81] hover:bg-[#0b3c65] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <span>Proceed to Delivery & Confirmation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Quality Guarantee Card */}
              <div className="bg-sky-50 rounded-2xl p-4 border border-sky-100 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-sky-600 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-slate-800">Freshness & Weight Assurance</h4>
                  <p className="text-slate-500 text-[11px]">
                    Receive digital scale photos on WhatsApp. Only pay for genuine verified weight.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 max-w-md mx-auto my-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Your Cart is Empty</h3>
            <p className="text-xs text-slate-500">
              Browse our fresh river and sea fish catch directly landed from trusted fishermen.
            </p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 rounded-full bg-[#0f4c81] text-white text-xs font-bold hover:bg-[#0b3c65] transition-colors"
            >
              Browse Fresh Fish
            </Link>
          </div>
        )}
      </main>

      <FloatingWhatsApp />
      <MobileBottomNav />
      <Footer />
    </div>
  );
}

