'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Waves,
  HelpCircle,
  ChevronDown,
  Loader2,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroBanner from '@/components/HeroBanner';
import CategorySlider from '@/components/CategorySlider';
import ProductCard from '@/components/ProductCard';
import ProductGridSkeleton from '@/components/ProductGridSkeleton';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  Banner,
  Category,
  FAQ,
  Product,
  SystemSettings,
  Testimonial,
} from '@/types';
import {
  formatDigits,
  localizeFaq,
  localizeTestimonial,
  useTranslation,
} from '@/lib/i18n';

interface HomePageClientProps {
  categories: Category[];
  allProducts: Product[];
  banners: Banner[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  settings: SystemSettings;
}

function sortByPriceDesc(list: Product[]): Product[] {
  return [...list].sort((a, b) => Number(b.base_price) - Number(a.base_price));
}

export default function HomePageClient({
  categories,
  allProducts,
  banners,
  testimonials,
  faqs,
  settings,
}: HomePageClientProps) {
  const router = useRouter();
  const { lang, t } = useTranslation();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [isNavigating, startTransition] = useTransition();
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);

  const sortedAll = sortByPriceDesc(allProducts);
  const popularProducts = sortByPriceDesc(sortedAll.filter((p) => p.is_popular));
  const riverFishProducts = sortByPriceDesc(sortedAll.filter((p) => p.category_slug === 'river-fish'));
  const freshArrivals = sortByPriceDesc(sortedAll.filter((p) => p.is_fresh_arrival));
  const whatsappNumber = settings.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';

  const handleCategorySelect = (slug: string) => {
    setPendingSlug(slug);
    startTransition(() => {
      router.push(slug ? `/products?category=${encodeURIComponent(slug)}` : '/products');
    });
  };

  const steps = [
    { num: 1, title: t.step1Title, desc: t.step1Desc },
    { num: 2, title: t.step2Title, desc: t.step2Desc },
    { num: 3, title: t.step3Title, desc: t.step3Desc },
    { num: 4, title: t.step4Title, desc: t.step4Desc },
  ];

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col selection:bg-[#EBF4FA] selection:text-[#0B3954]">
      <Header settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6 space-y-8 sm:space-y-12">
        {/* Category Slider with Immediate Shimmer Feedback */}
        <section aria-label="Fish Categories">
          <CategorySlider
            categories={categories}
            onSelectCategory={handleCategorySelect}
            pendingSlug={pendingSlug}
            isPending={isNavigating}
          />
        </section>

        {/* Immediate Shimmer Transition Grid when a category is clicked */}
        {isNavigating ? (
          <section aria-label="Loading Category" className="space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B3954] bg-[#EBF4FA] border border-[#CFE1F0] px-4 py-2.5 rounded-2xl w-fit">
              <Loader2 className="w-4 h-4 animate-spin text-[#0D9488]" />
              <span>{t.loadingCategory}</span>
            </div>
            <ProductGridSkeleton count={8} />
          </section>
        ) : (
          <>
            {/* Hero Banner Slider */}
            <section aria-label="Hero Highlights">
              <HeroBanner banners={banners} whatsappNumber={whatsappNumber} />
            </section>

            {/* Popular & High-Price Fish Section */}
            <section aria-label="Popular Fish">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] tracking-tight flex items-center gap-2">
                    {t.popularFish}
                    <span className="w-2 h-2 rounded-full bg-[#E85D4A]"></span>
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {t.popularFishSub}
                  </p>
                </div>
                <Link
                  href="/products?popular=true"
                  className="text-xs sm:text-sm font-bold text-[#0B3954] hover:text-[#0D9488] flex items-center gap-1 transition-colors shrink-0"
                >
                  <span>{t.seeAll}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {(popularProducts.length > 0 ? popularProducts : sortedAll)
                  .slice(0, 8)
                  .map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      whatsappNumber={whatsappNumber}
                    />
                  ))}
              </div>
            </section>

            {/* Fresh River Catch Section (Highest-priced river fish first) */}
            {riverFishProducts.length > 0 && (
              <section aria-label="River Fish">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] tracking-tight flex items-center gap-2">
                      {t.riverFishHeading}
                      <Waves className="w-5 h-5 text-[#0D9488] inline" />
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {t.riverFishSub}
                    </p>
                  </div>
                  <Link
                    href="/products?category=river-fish"
                    className="text-xs sm:text-sm font-bold text-[#0B3954] hover:text-[#0D9488] flex items-center gap-1 transition-colors shrink-0"
                  >
                    <span>{t.viewAllRiverFish}</span>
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
            )}

            {/* Fresh Arrivals Section (Highest-priced first) */}
            {freshArrivals.length > 0 && (
              <section
                aria-label="Fresh Arrivals"
                className="bg-gradient-to-r from-[#EBF4FA] via-white to-[#EDF7F5] p-4 sm:p-6 rounded-3xl border border-[#DCE8F2]"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#E85D4A] bg-[#E85D4A]/10 px-2.5 py-1 rounded-full">
                      {t.morningLandings}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] tracking-tight mt-1.5">
                      {t.todaysFreshArrivals}
                    </h2>
                  </div>
                  <Link
                    href="/products?fresh_arrival=true"
                    className="text-xs sm:text-sm font-bold text-[#0B3954] hover:text-[#0D9488] flex items-center gap-1 transition-colors shrink-0"
                  >
                    <span>{t.browseAll}</span>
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
          </>
        )}

        {/* How WhatsApp Ordering Works */}
        <section
          id="how-it-works"
          className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)]"
        >
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B3954] bg-[#EBF4FA] px-3 py-1 rounded-full border border-[#CFE1F0]">
              {t.transparentReliable}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A2540] tracking-tight mt-2.5">
              {t.howItWorksTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              {t.howItWorksSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => (
              <div
                key={step.num}
                className="text-center p-5 rounded-2xl bg-[#F6F9FC] border border-[#DCE8F2] hover:border-[#B5CFE3] transition-colors"
              >
                <div className="w-11 h-11 mx-auto rounded-2xl bg-[#0B3954] text-white flex items-center justify-center font-bold text-lg mb-3 shadow-sm">
                  {formatDigits(step.num, lang)}
                </div>
                <h4 className="text-sm font-bold text-[#0A2540] mb-1.5">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Testimonials */}
        {testimonials.length > 0 && (
          <section aria-label="Customer Reviews">
            <div className="text-center max-w-lg mx-auto mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] tracking-tight">
                {t.trustedHeading}
              </h2>
              <p className="text-xs text-slate-500 mt-1">{t.trustedSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {testimonials.map((rawT) => {
                const item = localizeTestimonial(rawT, lang);
                return (
                  <div
                    key={item.id}
                    className="bg-white p-5 rounded-2xl border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] flex flex-col justify-between"
                  >
                    <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                      &ldquo;{item.comment}&rdquo;
                    </p>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                      <div>
                        <h4 className="text-xs font-bold text-[#0A2540]">{item.customer_name}</h4>
                        <p className="text-[10px] text-slate-400">{item.customer_area}</p>
                      </div>
                      <div className="flex text-amber-400 text-xs font-bold">
                        {'★'.repeat(item.rating)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Interactive Frequently Asked Questions */}
        {faqs.length > 0 && (
          <section
            id="faqs"
            className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)]"
          >
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-[#0B3954]" />
              <h2 className="text-xl font-bold text-[#0A2540]">{t.faqHeading}</h2>
            </div>

            <div className="space-y-3">
              {faqs.map((rawFaq, idx) => {
                const faq = localizeFaq(rawFaq, lang);
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={rawFaq.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#EBF4FA]/60 border-[#CFE1F0]'
                        : 'bg-[#F6F9FC] border-[#DCE8F2]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#0A2540] flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#E85D4A] shrink-0"></span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0B3954] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pl-8 text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <FloatingWhatsApp whatsappNumber={whatsappNumber} settings={settings} />
      <MobileBottomNav />
      <Footer settings={settings} />
    </div>
  );
}
