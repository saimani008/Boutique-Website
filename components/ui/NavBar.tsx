'use client';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { useSearchStore } from '@/store/useSearchStore';
import { Search, ShoppingBag, Menu, UserCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function NavBar() {
  const { items, toggleCart } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { openSearch } = useSearchStore();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = items.reduce((total: number, item: any) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/60 backdrop-blur-xl border-b border-gray-100 transition-all">
      <div className="flex h-16 items-center justify-between px-4 md:px-12 xl:px-24 mx-auto max-w-7xl">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight z-50">Boutique</Link>
        <nav className="hidden md:flex gap-8">
          <Link href="/products" className="text-sm font-medium hover:text-gray-600 transition-colors">Shop</Link>
          <Link href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Collections</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-gray-600 transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-2 md:gap-4 z-50">
          <button onClick={openSearch} className="p-2 md:hover:bg-gray-100 rounded-full transition-colors hidden md:block">
            <Search className="w-5 h-5" />
          </button>
          
          {mounted && isAuthenticated ? (
            <div className="relative group hidden md:block">
              <button className="flex items-center gap-2 p-2 md:hover:bg-gray-100 rounded-full transition-colors">
                <UserCircle className="w-5 h-5" />
              </button>
              {/* Dropdown via hover */}
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 shadow-xl opacity-0 invisible md:group-hover:opacity-100 md:group-hover:visible transition-all flex flex-col z-50">
                <Link href="/profile" className="px-4 py-3 text-sm md:hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50">Profile Settings</Link>
                {user?.role === 'admin' && (
                  <Link href="/admin" className="px-4 py-3 text-sm md:hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50">Admin Dashboard</Link>
                )}
                <button onClick={logout} className="px-4 py-3 text-sm text-left md:hover:bg-gray-50 text-red-600">Sign Out</button>
              </div>
            </div>
          ) : (
            mounted && <Link href="/login" className="text-sm font-medium hidden md:block md:hover:text-gray-600 transition-colors">Sign In</Link>
          )}

          <button 
            className="p-2 md:hover:bg-gray-100 rounded-full transition-colors relative hidden md:block" 
            id="cart-button"
            onClick={toggleCart}
          >
            <ShoppingBag className="w-5 h-5" />
            {mounted && itemCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </button>
          
          {/* Mobile Overlay Initiator */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="md:hidden p-2 hover:bg-gray-100 rounded-full z-50 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Full Screen Blur Overlay mapping to mobile */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 min-h-screen bg-white/95 backdrop-blur-3xl z-40 flex flex-col pt-24 px-8 overflow-y-auto w-full animate-in fade-in slide-in-from-top-4">
           <nav className="flex flex-col gap-8 text-center text-2xl font-serif">
             <Link href="/products" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
             <Link href="#" onClick={() => setIsMobileMenuOpen(false)}>New Collections</Link>
             <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
           </nav>
           <div className="mt-auto pb-32 flex flex-col items-center gap-4 border-t border-gray-100 pt-8 w-full uppercase tracking-widest text-xs font-medium">
             {isAuthenticated ? (
               <>
                 <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>My Profile</Link>
                 <button onClick={() => { logout(); setIsMobileMenuOpen(false); }}>Sign Out</button>
               </>
             ) : (
               <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Sign In / Register</Link>
             )}
           </div>
        </div>
      )}
    </header>
  );
}
