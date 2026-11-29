import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductDetailClient from './ProductDetailClient';
import ProductCard from '@/components/ProductCard';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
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

  const whatsappNumber = settings.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-[#0f4c81]">
      <Header settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-10">
        {/* Interactive Client Component for gallery, weight selection & cart actions */}
        <ProductDetailClient product={product} whatsappNumber={whatsappNumber} />

        {/* Related Products */}
        {product.related_products && product.related_products.length > 0 && (
          <section className="pt-6 border-t border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Similar Freshwater & Sea Catches
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {product.related_products.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  whatsappNumber={whatsappNumber}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <FloatingWhatsApp whatsappNumber={whatsappNumber} />
      <MobileBottomNav />
      <Footer settings={settings} />
    </div>
  );
}

