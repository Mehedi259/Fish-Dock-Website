import React from 'react';
import HomePageClient from '@/components/HomePageClient';
import {
  getCategories,
  getProducts,
  getBanners,
  getTestimonials,
  getFAQs,
  getPublicSettings,
} from '@/lib/api';

export const revalidate = 30; // Cached ISR with 30s market freshness

export default async function HomePage() {
  const [
    categories,
    allProductsRes,
    banners,
    testimonials,
    faqs,
    settings,
  ] = await Promise.all([
    getCategories(),
    getProducts(),
    getBanners(),
    getTestimonials(),
    getFAQs(),
    getPublicSettings(),
  ]);

  return (
    <HomePageClient
      categories={categories}
      allProducts={allProductsRes.results || []}
      banners={banners}
      testimonials={testimonials}
      faqs={faqs}
      settings={settings}
    />
  );
}
