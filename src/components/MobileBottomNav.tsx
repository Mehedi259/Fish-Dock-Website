'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home, LayoutGrid, Tag, ClipboardList, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatDigits, useTranslation } from '@/lib/i18n';
import { useIsMounted } from '@/lib/useIsMounted';

function MobileBottomNavInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { lang, t } = useTranslation();
  const mounted = useIsMounted();
  const getTotalCount = useCartStore((s) => s.getTotalCount);

  const totalCount = mounted ? getTotalCount() : 0;
  const isFeatured = searchParams.get('featured') === 'true';

  const navItems = [
    { key: 'home', label: t.home, href: '/', icon: Home, active: pathname === '/' },
    {
      key: 'categories',
      label: t.categories,
      href: '/products',
      icon: LayoutGrid,
      active: pathname === '/products' && !isFeatured,
    },
    {
      key: 'offers',
      label: t.offers,
      href: '/products?featured=true',
      icon: Tag,
      active: pathname === '/products' && isFeatured,
    },
    { key: 'orders', label: t.orders, href: '/track', icon: ClipboardList, active: pathname === '/track' },
    {
      key: 'cart',
      label: t.cart,
      href: '/cart',
      icon: ShoppingCart,
      count: totalCount,
      active: pathname === '/cart' || pathname === '/checkout',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE8F2] md:hidden py-1.5 px-3 shadow-lg">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 relative transition-colors ${
                item.active ? 'text-[#0B3954] font-bold' : 'text-slate-500 hover:text-[#0B3954]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${item.active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#E85D4A] text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                    {formatDigits(item.count, lang)}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function MobileBottomNav() {
  return (
    <Suspense fallback={null}>
      <MobileBottomNavInner />
    </Suspense>
  );
}
