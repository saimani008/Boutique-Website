'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/lib/data';
import { AddToCartForm } from '@/components/ui/AddToCartForm';
import { useProductStore } from '@/store/useProductStore';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductPage() {
  const params = useParams();
  const productsStore = useProductStore((state) => state.products);
  const [mounted, setMounted] = useState(false);
  
  // Carousel State Contexts
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const product = mounted 
    ? (productsStore.find(p => p.id === params.id) || MOCK_PRODUCTS.find(p => p.id === params.id))
    : MOCK_PRODUCTS.find(p => p.id === params.id);

  // IntersectionObserver for Mobile Scroll constraints updating explicit dots logic natively.
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollPosition = scrollContainer.scrollLeft;
      const width = scrollContainer.clientWidth;
      const newIndex = Math.round(scrollPosition / width);
      setCurrentIndex(newIndex);
    };

    // Note: Reacting strictly onto native CSS scroll bounds bypassing expensive drag listeners
    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [mounted, product]);


  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
        <p className="text-gray-500 mb-8">The item you're looking for might have been sold out or removed.</p>
        <Link href="/products" className="text-sm font-medium uppercase tracking-widest border-b border-black pb-1">
          Return to Shop
        </Link>
      </div>
    );
  }

  // Construct functional Gallery layout natively defaulting to duplication since API arrays map strictly to singular variants currently
  const gallery = [product.image, product.image, product.image, product.image];

  const handleNext = () => setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));

  return (
    <div className="max-w-7xl mx-auto px-0 md:px-12 xl:px-24 py-0 md:py-16 w-full mb-20 md:mb-0">
      <div className="flex flex-col md:grid md:grid-cols-12 gap-0 md:gap-12 lg:gap-16">
        
        {/* Left Column: Native Hybrid Carousel Logic */}
        <div className="md:col-span-7 flex flex-col">
          
          {/* MOBILE EXCLUSIVE: CSS Snap Scroller architecture */}
          <div className="md:hidden relative w-full mb-4">
             <div 
               ref={scrollRef}
               className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar w-full"
             >
                {gallery.map((img, idx) => (
                   <div key={idx} className="relative w-full shrink-0 aspect-3/4 snap-center bg-gray-50 border-r border-white/10">
                     <Image 
                        src={img} 
                        alt={`${product.name} mobile view ${idx + 1}`} 
                        fill 
                        sizes="100vw"
                        className="object-cover"
                     />
                   </div>
                ))}
             </div>
             
             {/* Mobile Native Navigation Array Indicators */}
             <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                {gallery.map((_, idx) => (
                   <div 
                     key={idx} 
                     className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-white w-4' : 'bg-white/50'}`} 
                   />
                ))}
             </div>
          </div>


          {/* DESKTOP EXCLUSIVE: React State Frame Layout mapping fading animations */}
          <div className="hidden md:block relative w-full aspect-3/4 max-h-[70vh] mb-4 bg-gray-50 group overflow-hidden cursor-zoom-in" onClick={() => setIsLightboxOpen(true)}>
             <AnimatePresence mode="wait">
                <motion.div
                   key={currentIndex}
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.4 }}
                   className="absolute inset-0"
                >
                   <Image 
                      src={gallery[currentIndex]} 
                      alt={`${product.name} desktop view`} 
                      fill 
                      priority
                      sizes="50vw" 
                      className="object-cover" 
                   />
                </motion.div>
             </AnimatePresence>

             {/* Desktop Minimalist Floating Controls */}
             <button 
               onClick={(e) => { e.stopPropagation(); handlePrev(); }} 
               className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/70 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white z-10"
             >
                <ChevronLeft className="w-5 h-5" />
             </button>
             <button 
               onClick={(e) => { e.stopPropagation(); handleNext(); }} 
               className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/70 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white z-10"
             >
                <ChevronRight className="w-5 h-5" />
             </button>
          </div>

          {/* Desktop Exclusive Thumbnail Logic */}
          <div className="hidden md:flex gap-3">
             {gallery.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-24 aspect-3/4 transition-colors ${currentIndex === idx ? 'border-2 border-black' : 'border border-transparent opacity-60 hover:opacity-100'}`}
                >
                   <Image src={img} alt="thumb" fill sizes="100px" className="object-cover p-1" />
                </button>
             ))}
          </div>

        </div>

        {/* Right Column: Information Flow Matrix */}
        <div className="md:col-span-5 px-6 md:px-0 mt-8 md:mt-0">
          <div className="md:sticky md:top-24 space-y-8">
            <div className="flex flex-col gap-2">
              <nav className="flex items-center text-xs text-gray-500 uppercase tracking-widest mb-4">
                <Link href="/" className="hover:text-black">Home</Link>
                <ChevronRight className="w-3 h-3 mx-2" />
                <Link href="/products" className="hover:text-black">Shop</Link>
                <ChevronRight className="w-3 h-3 mx-2" />
                <span className="text-gray-900">{product.category}</span>
              </nav>
              <h1 className="font-serif text-[clamp(2.5rem,4vw,3.5rem)] leading-none">{product.name}</h1>
              <p className="text-2xl font-medium tracking-tight mt-2">${product.price.toFixed(2)}</p>
            </div>

            <p className="text-gray-600 leading-relaxed text-sm">
               Experience unparalleled elegance with our signature {product.name.toLowerCase()}. 
               Crafted thoughtfully to elevate your wardrobe with an enduring silhouette that transcends seasonal trends.
            </p>

            <AddToCartForm product={product} />

            {/* General Description Contexts mapping strictly */}
            <div className="border-t border-gray-200 divide-y divide-gray-200 mt-12">
              <details className="group py-4">
                 <summary className="flex justify-between items-center cursor-pointer list-none text-sm font-medium uppercase tracking-widest">
                   <span>Details & Care</span>
                   <span className="transition group-open:rotate-45">+</span>
                 </summary>
                 <div className="text-sm text-gray-500 mt-4 leading-relaxed">
                   Dry clean only. Handle with care. Avoid contact with rough surfaces to prevent snagging.
                 </div>
              </details>
              <details className="group py-4">
                 <summary className="flex justify-between items-center cursor-pointer list-none text-sm font-medium uppercase tracking-widest">
                   <span>Shipping & Returns</span>
                   <span className="transition group-open:rotate-45">+</span>
                 </summary>
                 <div className="text-sm text-gray-500 mt-4 leading-relaxed">
                   Complimentary express shipping on all orders. Free returns within 30 days of delivery.
                 </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      {/* Frame Native Lightbox Application */}
      <AnimatePresence>
        {isLightboxOpen && (
           <div className="fixed inset-0 z-200 flex items-center justify-center bg-white/95 backdrop-blur-md">
             {/* Outside Overlay Clicks capturing exit tracking */}
             <div className="absolute inset-0 cursor-zoom-out" onClick={() => setIsLightboxOpen(false)} />
             
             <button 
               className="absolute top-6 right-6 p-3 rounded-full hover:bg-gray-100 transition-colors z-10"
               onClick={() => setIsLightboxOpen(false)}
             >
                <X className="w-8 h-8 text-black" />
             </button>

             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               transition={{ duration: 0.3 }}
               className="relative w-full max-w-5xl h-[85vh] m-6 pointer-events-none"
             >
                <Image 
                   src={gallery[currentIndex]} 
                   alt="HD Lightbox Zoom" 
                   fill 
                   className="object-contain" 
                   sizes="100vw"
                />
             </motion.div>
           </div>
        )}
      </AnimatePresence>
    </div>
  );
}
