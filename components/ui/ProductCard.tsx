'use client';
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data";
import { Button } from "./Button";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useState, useEffect } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { items, toggleWishlist } = useWishlistStore();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const isSaved = mounted && items.some(p => p.id === product.id);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link href={`/products/${product.id}`} className="group block w-full outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4">
      <div className="relative aspect-3/4 w-full overflow-hidden bg-gray-100 mb-4 transition-all">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 md:group-hover:scale-110"
        />
        {/* We disable overlay on mobile relying solely on page navigation, while desktop gets a sleek quick view feel */}
        <div className="absolute inset-0 bg-black/5 opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Wishlist Heart Overlay */}
        <button
          onClick={handleHeartClick}
          className="absolute top-4 right-4 z-20 p-2 bg-white/70 backdrop-blur-sm rounded-full opacity-0 md:group-hover:opacity-100 transition-all hover:bg-white md:hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart className={`w-4 h-4 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} />
        </button>

        <div className="absolute bottom-0 w-full p-4 translate-y-full opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300 hidden md:block">
          <Button variant="secondary" className="w-full">
            View Details
          </Button>
        </div>
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{product.category}</p>
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-lg">{product.name}</h3>
          <p className="text-sm font-medium">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}
