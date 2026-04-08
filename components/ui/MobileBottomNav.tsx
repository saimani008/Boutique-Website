'use client';
import Link from 'next/link';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { useSearchStore } from '@/store/useSearchStore';
import { useEffect, useState } from 'react';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { items, toggleCart } = useCartStore();
  const { openSearch } = useSearchStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-gray-100 flex justify-around items-center h-20 px-6 pb-safe safe-area-bottom">
      <Link href="/" className={`flex flex-col items-center gap-1 transition-colors ${pathname === '/' ? 'text-black' : 'text-gray-400'}`}>
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-widest uppercase">Home</span>
      </Link>
      
      <button onClick={openSearch} className="flex flex-col items-center gap-1 transition-colors text-gray-400">
        <Search className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-widest uppercase">Search</span>
      </button>

      <button onClick={toggleCart} className="flex flex-col items-center gap-1 transition-colors text-gray-400 relative">
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {mounted && itemCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] flex items-center justify-center rounded-full leading-none">
              {itemCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-medium tracking-widest uppercase">Cart</span>
      </button>

      <Link href="/profile" className={`flex flex-col items-center gap-1 transition-colors ${pathname.startsWith('/profile') ? 'text-black' : 'text-gray-400'}`}>
        <User className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-widest uppercase">Profile</span>
      </Link>
    </div>
  );
}
