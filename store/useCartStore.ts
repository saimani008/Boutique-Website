import { create } from 'zustand';
import { Product } from '@/lib/data';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

interface CartStore {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: Product, quantity: number, selectedColor: string, selectedSize: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  toggleCart: () => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  isCartOpen: false,
  
  addItem: (product, quantity, selectedColor, selectedSize) => set((state) => {
    // Determine unique id for the line item
    const itemId = `${product.id}-${selectedColor}-${selectedSize}`;
    
    const existingItem = state.items.find(item => item.id === itemId);
    
    if (existingItem) {
      return {
        items: state.items.map(item => 
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        ),
        isCartOpen: true
      };
    }
    
    return {
      items: [...state.items, { id: itemId, product, quantity, selectedColor, selectedSize }],
      isCartOpen: true
    };
  }),
  
  removeItem: (itemId) => set((state) => ({
    items: state.items.filter(item => item.id !== itemId)
  })),
  
  updateQuantity: (itemId, quantity) => set((state) => ({
    items: state.items.map(item => 
      item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
    )
  })),
  
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  
  clearCart: () => set({ items: [] })
}));
