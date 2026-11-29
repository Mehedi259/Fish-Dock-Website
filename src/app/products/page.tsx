import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CategorySlider from '@/components/CategorySlider';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { getCategories, getProducts, getPublicSettings } from '@/lib/api';
import { Filter, SlidersHorizontal } from 'lucide-react';

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    featured?: string;
    popular?: string;
    fresh_arrival?: string;
    sort_by?: string;
    min_price?: string;
    max_price?: string;
  }>;
}

export const revalidate = 30;

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedParams = await searchParams;

  const [categories, productsData, settings] = await Promise.all([
    getCategories(),
    getProducts({
      category: resolvedParams.category,
      search: resolvedParams.search,
      featured: resolvedParams.featured === 'true',
      popular: resolvedParams.popular === 'true',
      fresh_arrival: resolvedParams.fresh_arrival === 'true',
      sort_by: resolvedParams.sort_by,
      min_price: resolvedParams.min_price ? parseFloat(resolvedParams.min_price) : undefined,
      max_price: resolvedParams.max_price ? parseFloat(resolvedParams.max_price) : undefined,
    }),
    getPublicSettings(),
  ]);

  const activeCategory = categories.find((c) => c.slug === resolvedParams.category);
  const whatsappNumber = settings.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-[#0f4c81]">
      <Header settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        {/* Page Title & Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {activeCategory
                ? activeCategory.name
                : resolvedParams.search
                ? `Search: "${resolvedParams.search}"`
                : 'All Fresh Fish Catalog'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {productsData.count} available fresh catches directly from fishermen
            </p>
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <form method="GET" action="/products" className="inline-block">
              {resolvedParams.category && (
                <input type="hidden" name="category" value={resolvedParams.category} />
              )}
              {resolvedParams.search && (
                <input type="hidden" name="search" value={resolvedParams.search} />
              )}
              <select
                name="sort_by"
                defaultValue={resolvedParams.sort_by || 'newest'}
                className="text-xs font-semibold bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0f4c81] text-slate-700"
              >
                <option value="newest">Newest Landings</option>
                <option value="popular">Most Popular</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </form>
          </div>
        </div>

        {/* Category Pills Navigation */}
        <CategorySlider
          categories={categories}
          activeSlug={resolvedParams.category || ''}
        />

        {/* Product Cards Grid */}
        {productsData.results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {productsData.results.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto my-8">
            <div className="w-16 h-16 mx-auto rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">
              No Fish Found
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              We couldn’t find any fresh catch matching your current selection. Please try searching another term or browse all fish.
            </p>
            <a
              href="/products"
              className="inline-block px-5 py-2 rounded-full bg-[#0f4c81] text-white text-xs font-bold hover:bg-[#0b3c65] transition-colors"
            >
              Reset Filters
            </a>
          </div>
        )}
      </main>

      <FloatingWhatsApp whatsappNumber={whatsappNumber} />
      <MobileBottomNav />
      <Footer settings={settings} />
    </div>
  );
}

