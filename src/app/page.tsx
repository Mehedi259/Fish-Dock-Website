import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroBanner from '@/components/HeroBanner';
import CategorySlider from '@/components/CategorySlider';
import ProductCard from '@/components/ProductCard';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  getCategories,
  getProducts,
  getBanners,
  getTestimonials,
  getFAQs,
  getPublicSettings
} from '@/lib/api';
import {
  ArrowRight,
  Fish,
  Waves,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  MessageCircle,
  Scale,
  Truck,
  ShieldCheck
} from 'lucide-react';

export const revalidate = 30; // Cached ISR with 30s market freshness

export default async function HomePage() {
  const [
    categories,
    allProductsRes,
    banners,
    testimonials,
    faqs,
    settings
  ] = await Promise.all([
    getCategories(),
    getProducts(),
    getBanners(),
    getTestimonials(),
    getFAQs(),
    getPublicSettings()
  ]);

  const allProducts = allProductsRes.results || [];
  const popularProducts = allProducts.filter((p) => p.is_popular);
  const riverFishProducts = allProducts.filter((p) => p.category_slug === 'river-fish');
  const seaFishProducts = allProducts.filter((p) => p.category_slug === 'sea-fish');
  const freshArrivals = allProducts.filter((p) => p.is_fresh_arrival);

  const whatsappNumber = settings.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-[#0f4c81]">
      {/* Top Header */}
      <Header settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6 space-y-8 sm:space-y-12">
        {/* Category Icon Slider matching Reference Screenshot */}
        <section aria-label="Fish Categories">
          <CategorySlider categories={categories} />
        </section>

        {/* Hero Banner Slider matching Reference Screenshot */}
        <section aria-label="Hero Highlights">
          <HeroBanner banners={banners} whatsappNumber={whatsappNumber} />
        </section>

        {/* Popular Fish Section matching Screenshot ("Popular Fish" header with "See All ->") */}
        <section aria-label="Popular Fish">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                Popular Fish
                <span className="w-2 h-2 rounded-full bg-[#ff6f59]"></span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Most requested river & sea catches by families in Dhaka
              </p>
            </div>
            <Link
              href="/products?popular=true"
              className="text-xs sm:text-sm font-bold text-[#0f4c81] hover:text-[#ff6f59] flex items-center gap-1 transition-colors"
            >
              <span>See All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {(popularProducts.length > 0 ? popularProducts : allProducts.slice(0, 4)).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        </section>

        {/* Fresh River Catch Section */}
        <section aria-label="River Fish">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                Padma & Meghna River Fish
                <Waves className="w-5 h-5 text-sky-600 inline" />
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Pure freshwater delicacy landed at morning ghats
              </p>
            </div>
            <Link
              href="/products?category=river-fish"
              className="text-xs sm:text-sm font-bold text-[#0f4c81] hover:text-[#ff6f59] flex items-center gap-1 transition-colors"
            >
              <span>View All River Fish</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {riverFishProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        </section>

        {/* Fresh Arrivals Section */}
        {freshArrivals.length > 0 && (
          <section aria-label="Fresh Arrivals" className="bg-gradient-to-r from-sky-50 via-white to-blue-50/50 p-4 sm:p-6 rounded-3xl border border-sky-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#ff6f59] bg-[#ff6f59]/10 px-2.5 py-1 rounded-full">
                  Morning Landings
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                  Today’s Fresh Arrivals
                </h2>
              </div>
              <Link
                href="/products?fresh_arrival=true"
                className="text-xs sm:text-sm font-bold text-[#0f4c81] hover:text-[#ff6f59] flex items-center gap-1 transition-colors"
              >
                <span>Browse All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {freshArrivals.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  whatsappNumber={whatsappNumber}
                />
              ))}
            </div>
          </section>
        )}

        {/* How WhatsApp Ordering Works */}
        <section id="how-it-works" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f4c81] bg-sky-100/70 px-3 py-1 rounded-full">
              Transparent & Reliable
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
              How WhatsApp Ordering Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Because daily fish catches vary in size and market prices, we keep everything honest with live WhatsApp confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 rounded-2xl bg-sky-50/50 border border-sky-100">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#0f4c81] text-white flex items-center justify-center font-bold text-lg mb-3 shadow-sm">
                1
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Select Fish & Weight</h4>
              <p className="text-xs text-slate-500">
                Choose your favorite freshwater or marine fish, piece size, and cutting preferences.
              </p>
            </div>

            <div className="text-center p-4 rounded-2xl bg-sky-50/50 border border-sky-100">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#0f4c81] text-white flex items-center justify-center font-bold text-lg mb-3 shadow-sm">
                2
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Submit Order Request</h4>
              <p className="text-xs text-slate-500">
                Enter your delivery address and slot (no account needed). Your request is saved in our database.
              </p>
            </div>

            <div className="text-center p-4 rounded-2xl bg-sky-50/50 border border-sky-100">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#0f4c81] text-white flex items-center justify-center font-bold text-lg mb-3 shadow-sm">
                3
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">WhatsApp Live Weighing</h4>
              <p className="text-xs text-slate-500">
                Our agent sends real scale photos, confirms exact piece weight, and verifies the morning rate.
              </p>
            </div>

            <div className="text-center p-4 rounded-2xl bg-sky-50/50 border border-sky-100">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#0f4c81] text-white flex items-center justify-center font-bold text-lg mb-3 shadow-sm">
                4
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Chilled Ice Delivery</h4>
              <p className="text-xs text-slate-500">
                Your fish is cut hygienically, packed in crushed ice, and dispatched promptly to your door.
              </p>
            </div>
          </div>
        </section>

        {/* Customer Testimonials */}
        {testimonials.length > 0 && (
          <section aria-label="Customer Reviews">
            <div className="text-center max-w-lg mx-auto mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Trusted by 5,000+ Seafood Lovers in Dhaka
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real feedback from our regular household customers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                  <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{t.customer_name}</h4>
                      <p className="text-[10px] text-slate-400">{t.customer_area}</p>
                    </div>
                    <div className="flex text-amber-400 text-xs font-bold">
                      {'★'.repeat(t.rating)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Frequently Asked Questions */}
        {faqs.length > 0 && (
          <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xs">
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-[#0f4c81]" />
              <h2 className="text-xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6f59]"></span>
                    {faq.question}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line pl-3.5">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp whatsappNumber={whatsappNumber} />

      {/* Mobile Bottom Navigation matching Reference Screenshot */}
      <MobileBottomNav />

      {/* Footer */}
      <Footer settings={settings} />
    </div>
  );
}
