import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import ProductGridSkeleton from '@/components/ProductGridSkeleton';

export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#DCE8F2]">
          <div className="space-y-2">
            <div className="h-8 w-56 rounded-xl shimmer-bg" />
            <div className="h-3.5 w-44 rounded-md shimmer-bg" />
          </div>
          <div className="h-9 w-44 rounded-xl shimmer-bg" />
        </div>

        <div className="flex items-center gap-2.5 overflow-hidden py-1.5">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-11 w-32 rounded-2xl shimmer-bg shrink-0" />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-8 w-24 rounded-full shimmer-bg" />
          ))}
        </div>

        <ProductGridSkeleton count={8} />
      </main>

      <MobileBottomNav />
      <Footer />
    </div>
  );
}

