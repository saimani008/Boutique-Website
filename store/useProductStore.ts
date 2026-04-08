import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, MOCK_PRODUCTS } from '@/lib/data';

interface ProductStore {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updatedProduct: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetToDefault: () => void;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set) => ({
      products: MOCK_PRODUCTS, // Initialize with the original mocks
      addProduct: (product: Product) => set((state) => ({ 
        products: [product, ...state.products] 
      })),
      updateProduct: (id: string, updatedProduct: Partial<Product>) => set((state) => ({
        products: state.products.map(p => p.id === id ? { ...p, ...updatedProduct } : p)
      })),
      deleteProduct: (id: string) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),
      resetToDefault: () => set({ products: MOCK_PRODUCTS })
    }),
    {
      name: 'product-storage',
    }
  )
);
