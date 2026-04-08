'use client';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useProductStore } from '@/store/useProductStore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { X, Plus, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuthStore();
  const { products, addProduct, deleteProduct } = useProductStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New product form states
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && (!isAuthenticated || user?.role !== 'admin')) {
      router.push('/login');
    }
  }, [mounted, isAuthenticated, user, router]);

  if (!mounted || !isAuthenticated || user?.role !== 'admin') return null;

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      id: `p-${Date.now()}`,
      name,
      price: Number(price),
      category,
      image,
      hoverImage: image, // simplified mock
      description: 'A new luxury item added to our collection.',
      colors: ['Black'],
      sizes: ['One Size']
    };
    addProduct(newProduct);
    setIsModalOpen(false);
    // Reset form
    setName(''); setPrice(''); setCategory(''); setImage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-20 w-full flex-1 relative">
      <div className="flex justify-between items-center mb-12">
        <h1 className="font-serif text-4xl">Inventory Dashboard</h1>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Dress
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-4 px-4 font-medium text-xs uppercase tracking-widest text-gray-500">Product</th>
              <th className="py-4 px-4 font-medium text-xs uppercase tracking-widest text-gray-500">Category</th>
              <th className="py-4 px-4 font-medium text-xs uppercase tracking-widest text-gray-500">Price</th>
              <th className="py-4 px-4 font-medium text-xs uppercase tracking-widest text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-4 font-medium">{product.name}</td>
                <td className="py-4 px-4 text-gray-600">{product.category}</td>
                <td className="py-4 px-4 text-gray-600">${product.price}</td>
                <td className="py-4 px-4 text-right">
                  <button onClick={() => deleteProduct(product.id)} className="text-gray-400 hover:text-red-600 transition-colors p-2">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-over Modal for Add New Dress */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-2xl">Add New Item</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <form id="add-form" onSubmit={handleAddProduct} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Category</label>
                  <input type="text" required value={category} onChange={e => setCategory(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Price ($)</label>
                  <input type="number" required value={price} onChange={e => setPrice(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Image URL (Unsplash)</label>
                  <input type="url" required value={image} onChange={e => setImage(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" placeholder="https://images.unsplash.com/..." />
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <Button type="submit" form="add-form" className="w-full">Save Item</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
