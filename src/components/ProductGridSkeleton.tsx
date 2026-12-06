'use client';

import React from 'react';

interface ProductGridSkeletonProps {
  count?: number;
}

export default function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5" aria-busy="true">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl overflow-hidden border border-[#DCE8F2] shadow-[0_2px_12px_-4px_rgba(11,57,84,0.06)] flex flex-col justify-between"
        >
          <div>
            <div className="aspect-4/3 w-full shimmer-bg" />
            <div className="p-3 sm:p-4 space-y-2.5">
              <div className="h-4 w-4/5 rounded-md shimmer-bg" />
              <div className="h-3 w-3/5 rounded-md shimmer-bg" />
              <div className="h-4 w-24 rounded-md shimmer-bg" />
            </div>
          </div>
          <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-2 flex items-center justify-between border-t border-slate-100">
            <div className="space-y-1.5">
              <div className="h-5 w-20 rounded-md shimmer-bg" />
              <div className="h-2.5 w-16 rounded-md shimmer-bg" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full shimmer-bg" />
              <div className="w-9 h-9 rounded-full shimmer-bg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

