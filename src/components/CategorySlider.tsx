'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Waves, Fish, Sparkles, Crown, CircleDot, Shell, Loader2 } from 'lucide-react';
import { Category } from '@/types';
import { localizeCategoryName, useTranslation } from '@/lib/i18n';

interface CategorySliderProps {
  categories: Category[];
  activeSlug?: string;
  onSelectCategory?: (slug: string) => void;
  pendingSlug?: string | null;
  isPending?: boolean;
}

export default function CategorySlider({
  categories,
  activeSlug = '',
  onSelectCategory,
  pendingSlug: externalPendingSlug,
  isPending: externalIsPending,
}: CategorySliderProps) {
  const router = useRouter();
  const { lang, t } = useTranslation();
  const [internalPending, startTransition] = useTransition();
  const [internalPendingSlug, setInternalPendingSlug] = useState<string | null>(null);

  const isLoading = externalIsPending ?? internalPending;
  const activePendingSlug = externalPendingSlug !== undefined ? externalPendingSlug : internalPendingSlug;

  const handleSelect = (slug: string) => {
    if (onSelectCategory) {
      onSelectCategory(slug);
      return;
    }
    setInternalPendingSlug(slug);
    startTransition(() => {
      router.push(slug ? `/products?category=${encodeURIComponent(slug)}` : '/products');
    });
  };

  const getIcon = (iconName: string, isActive: boolean, showSpinner: boolean) => {
    if (showSpinner) {
      return <Loader2 className={`w-4 h-4 animate-spin ${isActive ? 'text-white' : 'text-[#0B3954]'}`} />;
    }
    const baseClass = isActive ? 'w-4 h-4 text-white' : 'w-4 h-4';
    switch (iconName) {
      case 'waves':
        return <Waves className={`${baseClass} ${isActive ? '' : 'text-[#0B3954]'}`} />;
      case 'fish':
        return <Fish className={`${baseClass} ${isActive ? '' : 'text-[#0284C7]'}`} />;
      case 'shrimp':
        return <Shell className={`${baseClass} ${isActive ? '' : 'text-[#E85D4A]'}`} />;
      case 'crab':
        return <CircleDot className={`${baseClass} ${isActive ? '' : 'text-amber-600'}`} />;
      case 'sparkles':
        return <Sparkles className={`${baseClass} ${isActive ? '' : 'text-[#0D9488]'}`} />;
      case 'crown':
        return <Crown className={`${baseClass} ${isActive ? '' : 'text-amber-500'}`} />;
      default:
        return <Fish className={`${baseClass} ${isActive ? '' : 'text-[#0B3954]'}`} />;
    }
  };

  const isAllLoading = isLoading && activePendingSlug === '';
  const isAllActive = isAllLoading || (!activeSlug && !(isLoading && activePendingSlug !== null));

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-1.5">
      <div className="flex items-center gap-2.5 min-w-max px-0.5">
        {/* All Fish Pill */}
        <button
          type="button"
          onClick={() => handleSelect('')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border cursor-pointer ${
            isAllActive
              ? 'bg-[#0B3954] text-white border-[#0B3954] shadow-sm'
              : 'bg-white text-[#0A2540] hover:bg-[#EBF4FA] border-[#DCE8F2]'
          } ${isAllLoading ? 'ring-2 ring-[#0B3954]/30' : ''}`}
        >
          <div
            className={`w-7 h-7 rounded-xl flex items-center justify-center ${
              isAllActive ? 'bg-white/15' : 'bg-[#EBF4FA]'
            }`}
          >
            {isAllLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Fish className={`w-4 h-4 ${isAllActive ? 'text-white' : 'text-[#0B3954]'}`} />
            )}
          </div>
          <span>{t.allFish}</span>
        </button>

        {/* Dynamic Categories (strictly single language — zero EN/BN mixing) */}
        {categories.map((cat) => {
          const isThisLoading = isLoading && activePendingSlug === cat.slug;
          const isActive = isThisLoading || (!isLoading && activeSlug === cat.slug);
          const label = localizeCategoryName(cat, lang);

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.slug)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border cursor-pointer ${
                isActive
                  ? 'bg-[#0B3954] text-white border-[#0B3954] shadow-sm'
                  : 'bg-white text-[#0A2540] hover:bg-[#EBF4FA] border-[#DCE8F2]'
              } ${isThisLoading ? 'ring-2 ring-[#0B3954]/30' : ''}`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                  isActive ? 'bg-white/15' : 'bg-[#F6F9FC]'
                }`}
              >
                {getIcon(cat.icon_name, isActive, isThisLoading)}
              </div>
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
