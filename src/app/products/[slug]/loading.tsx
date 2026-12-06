import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';

export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#DCE8F2]">
          <div className="h-4 w-56 rounded-md shimmer-bg mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-4">
              <div className="aspect-4/3 w-full rounded-2xl shimmer-bg" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 rounded-xl shimmer-bg" />
                <div className="h-16 rounded-xl shimmer-bg" />
              </div>
            </div>
            <div className="space-y-5">
              <div className="h-9 w-3/4 rounded-xl shimmer-bg" />
              <div className="h-7 w-48 rounded-full shimmer-bg" />
              <div className="h-28 w-full rounded-2xl shimmer-bg" />
              <div className="h-12 w-full rounded-2xl shimmer-bg" />
              <div className="h-12 w-full rounded-xl shimmer-bg" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-12 rounded-full shimmer-bg" />
                <div className="h-12 rounded-full shimmer-bg" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
      <Footer />
    </div>
  );
}

