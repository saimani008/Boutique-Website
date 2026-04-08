'use client';

import { useProductStore } from "@/store/useProductStore";
import { ProductCard } from "@/components/ui/ProductCard";
import { useEffect, useState } from "react";

export default function ProductsPage() {
  const productsStore = useProductStore((state) => state.products);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const products = mounted ? productsStore : [];

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 xl:px-24 py-10 md:py-16 w-full flex flex-col md:flex-row gap-8 lg:gap-12">
      {/* Filters (Desktop Sidebar / Mobile Drawer mock) */}
      <div className="w-full md:w-64 shrink-0 mt-2">
        <div className="md:sticky md:top-24">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest border-b border-black pb-1 inline-block">Filter & Sort</h2>
            <button className="md:hidden text-xs underline underline-offset-2">Options</button>
          </div>
          <div className="hidden md:block space-y-8">
            <div>
              <h3 className="font-serif text-xl mb-4">Categories</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><button className="hover:text-black hover:underline underline-offset-4">All Ready-to-Wear</button></li>
                <li><button className="hover:text-black hover:underline underline-offset-4">Evening Gowns</button></li>
                <li><button className="hover:text-black hover:underline underline-offset-4">Resort Collection</button></li>
                <li><button className="hover:text-black hover:underline underline-offset-4">Accessories</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-4">Availability</h3>
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                 <input type="checkbox" defaultChecked className="checked:bg-black w-4 h-4 rounded-sm border-gray-300" />
                 In Stock Only
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1">
        <div className="flex justify-between items-end mb-8 md:mb-12">
          <h1 className="font-serif text-[clamp(2rem,5vw,3rem)]">The Collection</h1>
          <span className="text-xs text-gray-500 uppercase tracking-widest hidden sm:block">{products.length} Results</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-x-6 md:gap-y-10 lg:gap-x-8 lg:gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
