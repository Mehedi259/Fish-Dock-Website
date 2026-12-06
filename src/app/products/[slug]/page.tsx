import React from 'react';
import { notFound } from 'next/navigation';
import ProductDetailPageClient from './ProductDetailPageClient';
import { getProductBySlug, getPublicSettings } from '@/lib/api';

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 30;

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProductBySlug(slug),
    getPublicSettings(),
  ]);

  if (!product) {
    notFound();
  }

  return <ProductDetailPageClient product={product} settings={settings} />;
}
