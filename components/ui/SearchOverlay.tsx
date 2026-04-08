'use client';
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSearchStore } from '@/store/useSearchStore';
import { useProductStore } from '@/store/useProductStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import Image from 'next/image';

export function SearchOverlay() {
  const { isOpen, closeSearch } = useSearchStore();
  const products = useProductStore((state) => state.products);
  const pathname = usePathname();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Automatically close search upon navigation
  useEffect(() => {
    if (isOpen) closeSearch();
  }, [pathname]);

  // Debouncing logic preventing render lockups while typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);
    return () => clearTimeout(handler);
  }, [query]);

  // Prevent background scrolling while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const rawString = debouncedQuery.toLowerCase().trim();

  // Search logic iterating strictly mapped metrics
  const results = rawString ? products.filter(p => 
    p.name.toLowerCase().includes(rawString) || 
    p.description.toLowerCase().includes(rawString) || 
    p.category.toLowerCase().includes(rawString)
  ) : [];

  // Reusable navigate handler mapping explicit closures not reliant strictly on auto PathName hooking
  const handleNavigate = (id: string) => {
    closeSearch();
    router.push(`/products/${id}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-100 bg-white/95 backdrop-blur-2xl flex flex-col pt-16 md:pt-24 px-4 overflow-hidden"
        >
          {/* Close button locking to top corner */}
          <button 
             onClick={closeSearch} 
             className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
             <X className="w-6 h-6" />
          </button>

          <div className="w-full max-w-4xl mx-auto flex flex-col flex-1">
             {/* Unified Search Input Engine */}
             <div className="relative mb-12">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
               <input 
                 autoFocus
                 type="text" 
                 value={query}
                 onChange={(e) => setQuery(e.target.value)}
                 className="w-full text-2xl md:text-4xl lg:text-5xl border-b-2 border-gray-200 focus:border-black py-6 pl-14 outline-none bg-transparent placeholder-gray-300 transition-colors"
                 placeholder="Search for dresses, collections..."
               />
             </div>

             {/* Output Logic Viewport */}
             <div className="flex-1 overflow-y-auto hide-scrollbar pb-32">
                {rawString.length > 0 ? (
                   <div>
                     {results.length > 0 ? (
                       <div>
                         <p className="font-serif text-gray-500 mb-8 italic tracking-wide">
                           {results.length} result{results.length !== 1 ? 's' : ''} found for '{debouncedQuery}'
                         </p>
                         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                           {results.map((item) => (
                             <button key={item.id} onClick={() => handleNavigate(item.id)} className="group text-left border border-transparent hover:border-gray-100 p-2 transition-colors">
                               <div className="relative w-full aspect-3/4 bg-gray-50 mb-3 overflow-hidden">
                                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover md:group-hover:scale-105 transition-transform duration-700" />
                               </div>
                               <p className="font-medium text-sm md:text-base leading-tight mb-1">{item.name}</p>
                               <p className="text-gray-500 text-xs">${item.price.toFixed(2)}</p>
                             </button>
                           ))}
                         </div>
                       </div>
                     ) : (
                       <div className="text-center pt-10">
                         <h3 className="font-serif text-2xl mb-4">No exact matches found</h3>
                         <p className="text-gray-500 mb-12 max-w-sm mx-auto leading-relaxed">
                           No dresses match your search, but you might elegantly love these new arrivals.
                         </p>

                         {/* Fallback Array Slicing */}
                         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-left">
                           {products.slice(0, 4).map((item) => (
                             <button key={item.id} onClick={() => handleNavigate(item.id)} className="group border border-transparent hover:border-gray-100 p-2 transition-colors">
                               <div className="relative w-full aspect-3/4 bg-gray-50 mb-3 overflow-hidden">
                                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover md:group-hover:scale-105 transition-transform duration-700" />
                               </div>
                               <p className="font-medium text-sm md:text-base leading-tight mb-1">{item.name}</p>
                               <p className="text-gray-500 text-xs md:text-sm">${item.price.toFixed(2)}</p>
                             </button>
                           ))}
                         </div>
                       </div>
                     )}
                   </div>
                ) : (
                   <div className="opacity-50 flex items-center justify-center h-full pb-32">
                     <p className="font-serif text-xl tracking-wide max-w-sm text-center">Start typing to explore the pristine collection...</p>
                   </div>
                )}
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
