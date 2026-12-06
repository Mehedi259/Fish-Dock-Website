import React from 'react';
import ProductsPageClient from '@/components/ProductsPageClient';
import { getCategories, getProducts, getPublicSettings } from '@/lib/api';

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    featured?: string;
    popular?: string;
    fresh_arrival?: string;
    saved?: string;
    sort_by?: string;
    min_price?: string;
    max_price?: string;
  }>;
}

export const revalidate = 30;

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const isSavedView = resolvedParams.saved === 'true';

  const [categories, productsData, settings] = await Promise.all([
    getCategories(),
    getProducts(
      isSavedView
        ? { sort_by: resolvedParams.sort_by }
        : {
            category: resolvedParams.category,
            search: resolvedParams.search,
            featured: resolvedParams.featured === 'true',
            popular: resolvedParams.popular === 'true',
            fresh_arrival: resolvedParams.fresh_arrival === 'true',
            sort_by: resolvedParams.sort_by,
            min_price: resolvedParams.min_price ? parseFloat(resolvedParams.min_price) : undefined,
            max_price: resolvedParams.max_price ? parseFloat(resolvedParams.max_price) : undefined,
          }
    ),
    getPublicSettings(),
  ]);

  return (
    <ProductsPageClient
      categories={categories}
      products={productsData.results || []}
      settings={settings}
      filters={{
        category: resolvedParams.category,
        search: resolvedParams.search,
        featured: resolvedParams.featured === 'true',
        popular: resolvedParams.popular === 'true',
        fresh_arrival: resolvedParams.fresh_arrival === 'true',
        saved: isSavedView,
        sort_by: resolvedParams.sort_by,
      }}
    />
  );
}
