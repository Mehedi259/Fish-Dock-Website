'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Filter, SlidersHorizontal, Heart, X, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductGridSkeleton from '@/components/ProductGridSkeleton';
import CategorySlider from '@/components/CategorySlider';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { Category, Product, SystemSettings } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { formatDigits, localizeCategoryName, useTranslation } from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';

interface ProductsPageClientProps {
  categories: Category[];
  products: Product[];
  settings: SystemSettings;
  filters: {
    category?: string;
    search?: string;
    featured?: boolean;
    popular?: boolean;
    fresh_arrival?: boolean;
    saved?: boolean;
    sort_by?: string;
  };
}

export default function ProductsPageClient({
  categories,
  products,
  settings,
  filters,
}: ProductsPageClientProps) {
  const router = useRouter();
  const { lang, t } = useTranslation();
  const mounted = useIsMounted();
  const wishlistIds = useCartStore((s) => s.wishlistIds);

  const [isPending, startTransition] = useTransition();
  const [pendingCategorySlug, setPendingCategorySlug] = useState<string | null>(null);

  const activeCategory = categories.find((c) => c.slug === filters.category);
  const whatsappNumber = settings.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';

  const activeSort = filters.sort_by || 'price_desc';

  // Ensure displayed products respect high-to-low price default even in fallback/saved mode
  const filteredBase = filters.saved
    ? mounted
      ? products.filter((p) => (wishlistIds || []).includes(p.id))
      : []
    : products;

  const displayedProducts = [...filteredBase].sort((a, b) => {
    if (activeSort === 'price_asc') return Number(a.base_price) - Number(b.base_price);
    if (activeSort === 'price_desc') return Number(b.base_price) - Number(a.base_price);
    if (activeSort === 'popular') {
      const popDiff = Number(b.is_popular) - Number(a.is_popular);
      return popDiff !== 0 ? popDiff : Number(b.base_price) - Number(a.base_price);
    }
    return 0;
  });

  const buildUrl = (overrides: Record<string, string | boolean | undefined>) => {
    const params = new URLSearchParams();
    const merged = {
      category: filters.category,
      search: filters.search,
      featured: filters.featured ? 'true' : undefined,
      popular: filters.popular ? 'true' : undefined,
      fresh_arrival: filters.fresh_arrival ? 'true' : undefined,
      saved: filters.saved ? 'true' : undefined,
      sort_by: filters.sort_by,
      ...overrides,
    };

    Object.entries(merged).forEach(([k, v]) => {
      if (v && v !== 'false') {
        params.set(k, String(v));
      }
    });

    const qs = params.toString();
    return qs ? `/products?${qs}` : '/products';
  };

  const navigateWithShimmer = (href: string, categorySlug: string | null = null) => {
    setPendingCategorySlug(categorySlug);
    startTransition(() => {
      router.push(href);
    });
  };

  const handleSortChange = (nextSort: string) => {
    navigateWithShimmer(buildUrl({ sort_by: nextSort === 'price_desc' ? undefined : nextSort }));
  };

  const handleCategorySelect = (slug: string) => {
    navigateWithShimmer(
      buildUrl({
        category: slug || undefined,
        saved: undefined,
      }),
      slug
    );
  };

  const headingTitle = filters.saved
    ? t.savedWishlistTitle
    : activeCategory
    ? localizeCategoryName(activeCategory, lang)
    : filters.search
    ? `${t.searchResultsFor} "${filters.search}"`
    : filters.popular
    ? t.popularCatalogTitle
    : filters.fresh_arrival
    ? t.freshArrivalsTitle
    : filters.featured
    ? t.featuredCatalogTitle
    : t.allFishCatalog;

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col selection:bg-[#EBF4FA] selection:text-[#0B3954]">
      <Header settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-5">
        {/* Page Title & Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#DCE8F2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight flex items-center gap-2">
              {filters.saved && <Heart className="w-6 h-6 text-[#E85D4A] fill-[#E85D4A]" />}
              <span>{headingTitle}</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {isPending
                ? t.loadingCategory
                : `${formatDigits(displayedProducts.length, lang)} ${t.availableCatchesCount}`}
            </p>
          </div>

          {/* Interactive Sort Selector */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#0B3954]" />
            <select
              value={activeSort}
              onChange={(e) => handleSortChange(e.target.value)}
              aria-label="Sort products"
              className="text-xs font-semibold bg-white border border-[#DCE8F2] rounded-xl px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B3954] text-[#0A2540] cursor-pointer shadow-2xs"
            >
              <option value="price_desc">{t.sortPriceDesc}</option>
              <option value="price_asc">{t.sortPriceAsc}</option>
              <option value="popular">{t.sortPopular}</option>
              <option value="newest">{t.sortNewest}</option>
            </select>
          </div>
        </div>

        {/* Category Pills Navigation with Pending Highlight */}
        <CategorySlider
          categories={categories}
          activeSlug={filters.category || ''}
          onSelectCategory={handleCategorySelect}
          pendingSlug={pendingCategorySlug}
          isPending={isPending}
        />

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigateWithShimmer('/products')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              !filters.popular && !filters.fresh_arrival && !filters.featured && !filters.saved && !filters.category && !filters.search
                ? 'bg-[#0B3954] text-white border-[#0B3954]'
                : 'bg-white text-slate-600 border-[#DCE8F2] hover:bg-[#EBF4FA]'
            }`}
          >
            {t.filterAll}
          </button>
          <button
            type="button"
            onClick={() =>
              navigateWithShimmer(
                buildUrl({
                  popular: filters.popular ? undefined : 'true',
                  fresh_arrival: undefined,
                  featured: undefined,
                  saved: undefined,
                })
              )
            }
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              filters.popular
                ? 'bg-[#0B3954] text-white border-[#0B3954]'
                : 'bg-white text-slate-600 border-[#DCE8F2] hover:bg-[#EBF4FA]'
            }`}
          >
            {t.filterPopular}
          </button>
          <button
            type="button"
            onClick={() =>
              navigateWithShimmer(
                buildUrl({
                  fresh_arrival: filters.fresh_arrival ? undefined : 'true',
                  popular: undefined,
                  featured: undefined,
                  saved: undefined,
                })
              )
            }
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              filters.fresh_arrival
                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                : 'bg-white text-slate-600 border-[#DCE8F2] hover:bg-[#EBF4FA]'
            }`}
          >
            {t.filterFreshArrivals}
          </button>
          <button
            type="button"
            onClick={() =>
              navigateWithShimmer(
                buildUrl({
                  featured: filters.featured ? undefined : 'true',
                  popular: undefined,
                  fresh_arrival: undefined,
                  saved: undefined,
                })
              )
            }
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              filters.featured
                ? 'bg-[#0B3954] text-white border-[#0B3954]'
                : 'bg-white text-slate-600 border-[#DCE8F2] hover:bg-[#EBF4FA]'
            }`}
          >
            {t.filterFeatured}
          </button>
          <button
            type="button"
            onClick={() => navigateWithShimmer('/products?saved=true')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
              filters.saved
                ? 'bg-[#E85D4A] text-white border-[#E85D4A]'
                : 'bg-white text-slate-600 border-[#DCE8F2] hover:bg-rose-50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${filters.saved ? 'fill-white' : 'text-[#E85D4A]'}`} />
            <span>{t.filterSaved}</span>
            {mounted && wishlistIds.length > 0 && (
              <span>({formatDigits(wishlistIds.length, lang)})</span>
            )}
          </button>

          {(filters.search || filters.category || filters.popular || filters.fresh_arrival || filters.featured || filters.saved) && (
            <button
              type="button"
              onClick={() => navigateWithShimmer('/products')}
              className="ml-auto px-3 py-1.5 rounded-full text-xs font-semibold text-[#E85D4A] hover:bg-rose-50 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t.resetFilters}</span>
            </button>
          )}
        </div>

        {/* Product Cards Grid or Shimmer Skeleton */}
        {isPending ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B3954] bg-[#EBF4FA] border border-[#CFE1F0] px-3.5 py-2 rounded-xl w-fit">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0D9488]" />
              <span>{t.loadingCategory}</span>
            </div>
            <ProductGridSkeleton count={8} />
          </div>
        ) : displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#DCE8F2] max-w-md mx-auto my-8">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#EBF4FA] text-[#0B3954] flex items-center justify-center mb-3">
              {filters.saved ? <Heart className="w-8 h-8 text-[#E85D4A]" /> : <Filter className="w-8 h-8" />}
            </div>
            <h3 className="text-base font-bold text-[#0A2540] mb-1">
              {t.noFishFound}
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              {filters.saved ? t.noSavedFishDesc : t.noFishFoundDesc}
            </p>
            <button
              type="button"
              onClick={() => navigateWithShimmer('/products')}
              className="inline-block px-5 py-2.5 rounded-full bg-[#0B3954] text-white text-xs font-bold hover:bg-[#082D42] transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        )}
      </main>

      <FloatingWhatsApp whatsappNumber={whatsappNumber} settings={settings} />
      <MobileBottomNav />
      <Footer settings={settings} />
    </div>
  );
}
