'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductDetailClient from './ProductDetailClient';
import ProductCard from '@/components/ProductCard';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomNav from '@/components/MobileBottomNav';
import { Product, SystemSettings } from '@/types';
import { useTranslation } from '@/lib/i18n';

interface ProductDetailPageClientProps {
  product: Product;
  settings: SystemSettings;
}

export default function ProductDetailPageClient({
  product,
  settings,
}: ProductDetailPageClientProps) {
  const { t } = useTranslation();
  const whatsappNumber = settings.WHATSAPP_BUSINESS_NUMBER || '+880 1826-340220';

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col selection:bg-[#EBF4FA] selection:text-[#0B3954]">
      <Header settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-10">
        <ProductDetailClient product={product} whatsappNumber={whatsappNumber} />

        {/* Related Products */}
        {product.related_products && product.related_products.length > 0 && (
          <section className="pt-6 border-t border-[#DCE8F2]">
            <h2 className="text-xl font-bold text-[#0A2540] mb-4">
              {t.similarCatches}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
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

      <FloatingWhatsApp whatsappNumber={whatsappNumber} settings={settings} hideOnMobile />
      <MobileBottomNav />
      <Footer settings={settings} />
    </div>
  );
}

