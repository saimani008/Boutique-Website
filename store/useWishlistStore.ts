import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/data';

interface WishlistStore {
  items: Product[];
  toggleWishlist: (product: Product) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      items: [],
      toggleWishlist: (product) => set((state) => {
        const exists = state.items.some(p => p.id === product.id);
        if (exists) {
          return { items: state.items.filter(p => p.id !== product.id) };
        }
        return { items: [...state.items, product] };
      })
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
