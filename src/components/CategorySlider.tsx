'use client';

import React from 'react';
import Link from 'next/link';
import { Waves, Fish, Sparkles, Crown, CircleDot, Shell } from 'lucide-react';
import { Category } from '@/types';

interface CategorySliderProps {
  categories: Category[];
  activeSlug?: string;
  onSelectCategory?: (slug: string) => void;
}

export default function CategorySlider({
  categories,
  activeSlug = '',
  onSelectCategory,
}: CategorySliderProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'waves':
        return <Waves className="w-5 h-5 text-sky-600" />;
      case 'fish':
        return <Fish className="w-5 h-5 text-indigo-600" />;
      case 'shrimp':
        return <Shell className="w-5 h-5 text-orange-500" />;
      case 'crab':
        return <CircleDot className="w-5 h-5 text-rose-500" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'crown':
        return <Crown className="w-5 h-5 text-purple-600" />;
      default:
        return <Fish className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2">
      <div className="flex items-center gap-2.5 min-w-max px-1">
        {/* 'All Fish' Pill matching reference */}
        <button
          onClick={() => onSelectCategory ? onSelectCategory('') : null}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all border ${
            !activeSlug
              ? 'bg-sky-100/90 text-[#0f4c81] border-sky-300 shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
          }`}
        >
          <div className="w-7 h-7 rounded-xl bg-sky-50 flex items-center justify-center">
            <Fish className="w-4 h-4 text-[#0f4c81]" />
          </div>
          <span>All Fish</span>
        </button>

        {/* Dynamic Categories */}
        {categories.map((cat) => {
          const isActive = activeSlug === cat.slug;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory ? onSelectCategory(cat.slug) : null}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all border ${
                isActive
                  ? 'bg-sky-100/90 text-[#0f4c81] border-sky-300 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div className="w-7 h-7 rounded-xl bg-slate-50 flex items-center justify-center">
                {getIcon(cat.icon_name)}
              </div>
              <div className="text-left">
                <span className="block">{cat.name}</span>
                {cat.bangla_name && (
                  <span className="text-[10px] text-slate-400 font-normal hidden sm:inline">
                    {cat.bangla_name}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

