'use client';

import { useState } from 'react';
import { Product } from '@/lib/data';
import { useCartStore } from '@/store/useCartStore';
import { Button } from './Button';
import { Ruler } from 'lucide-react';

interface AddToCartFormProps {
  product: Product;
}

export function AddToCartForm({ product }: AddToCartFormProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product, 1, selectedColor, selectedSize);
  };

  return (
    <div className="space-y-8 mt-10">
      {/* Color Selection */}
      <div>
        <h3 className="text-sm font-medium uppercase tracking-widest mb-3">Color: {selectedColor}</h3>
        <div className="flex gap-3">
          {product.colors.map(color => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-8 h-8 rounded-full border-2 focus:outline-none transition-all ${
                selectedColor === color ? 'border-black scale-110' : 'border-transparent hover:scale-110'
              }`}
              style={{ backgroundColor: color.toLowerCase().replace(' ', '') === 'white' ? '#f8f8f8' : color.toLowerCase().replace('midnight blue', '#191970').replace('emerald', '#50c878').replace('camel', '#c19a6b') }}
              title={color}
              aria-label={`Select ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-medium uppercase tracking-widest">Size: {selectedSize}</h3>
          <button className="text-xs text-gray-500 underline flex items-center gap-1 hover:text-black transition-colors">
            <Ruler className="w-3 h-3" /> Size Guide
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {product.sizes.map(size => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`h-12 px-6 flex items-center justify-center border text-sm transition-colors ${
                selectedSize === size 
                  ? 'border-black bg-black text-white' 
                  : 'border-gray-200 text-gray-700 hover:border-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="pt-6">
        <Button size="lg" className="w-full text-base" onClick={handleAddToCart}>
          Add to Cart
        </Button>
      </div>

      <div className="pt-8 border-t border-gray-100 flex flex-col gap-4 text-sm text-gray-500 line-height-loose">
        <p>Free standard shipping on orders over $200.</p>
        <p>Returns accepted within 30 days of delivery.</p>
      </div>
    </div>
  );
}
