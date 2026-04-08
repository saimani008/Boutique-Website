import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Address {
  id: string;
  label: string;
  value: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  items: any[];
}

export interface User {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  role: 'user' | 'admin';
  addresses: Address[];
  orders: Order[];
}

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  updateProfile: (updates: { name?: string; phone?: string; email?: string }) => void;
  addAddress: (address: Address) => void;
  setDefaultAddress: (id: string) => void;
  deleteAddress: (id: string) => void;
  addOrder: (order: Order) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email: string) => set({ 
        user: { 
          id: 'user-1', 
          email, 
          role: email === 'admin@boutique.com' ? 'admin' : 'user',
          addresses: [],
          orders: []
        },
        isAuthenticated: true 
      }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateProfile: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
      addAddress: (address) => set((state) => ({
        user: state.user ? { ...state.user, addresses: [...state.user.addresses, address] } : null
      })),
      setDefaultAddress: (id) => set((state) => ({
        user: state.user ? { 
          ...state.user, 
          addresses: state.user.addresses.map(a => ({ ...a, isDefault: a.id === id }))
        } : null
      })),
      deleteAddress: (id) => set((state) => ({
        user: state.user ? { ...state.user, addresses: state.user.addresses.filter(a => a.id !== id) } : null
      })),
      addOrder: (order) => set((state) => ({
        user: state.user ? { ...state.user, orders: [order, ...state.user.orders] } : null
      }))
    }),
    {
      name: 'auth-storage',
    }
  )
);
