'use client';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { ProductCard } from '@/components/ui/ProductCard';

export default function ProfilePage() {
  const { user, isAuthenticated, updateProfile, addAddress, deleteAddress, setDefaultAddress } = useAuthStore();
  const { items: wishlistItems } = useWishlistStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'wishlist' | 'addresses' | 'settings'>('overview');

  // Address form states
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newValue, setNewValue] = useState('');

  // Profile forms
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');

  useEffect(() => {
    setMounted(true);
    if (user) {
      setEditName(user.name || '');
      setEditEmail(user.email || '');
      setEditPhone(user.phone || '');
    }
  }, [user]);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/login');
    }
  }, [mounted, isAuthenticated, router]);

  if (!mounted || !isAuthenticated || !user) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: editName, email: editEmail, phone: editPhone });
    alert('Profile updated successfully.');
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({ id: `addr-${Date.now()}`, label: newLabel, value: newValue });
    setIsAddingAddress(false);
    setNewLabel(''); setNewValue('');
  };

  const safeAddresses = user.addresses || [];
  const safeOrders = user.orders || [];

  const defaultAddress = safeAddresses.find(a => a.isDefault) || safeAddresses[0];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 xl:px-24 py-10 md:py-20 w-full flex-1">
      <h1 className="font-serif text-[clamp(2rem,5vw,3rem)] mb-8 md:mb-12">My Account</h1>
      
      <div className="flex flex-col md:flex-row gap-8 lg:gap-16 border-t border-gray-100 pt-8 md:pt-10">
        <aside className="w-full md:w-56 shrink-0 md:sticky md:top-24 self-start">
          <ul className="flex overflow-x-auto md:flex-col gap-6 md:gap-4 pb-4 md:pb-0 hide-scrollbar border-b md:border-b-0 border-gray-100/50 mb-6 md:mb-0">
            {['overview', 'orders', 'wishlist', 'addresses', 'settings'].map(tab => (
              <li key={tab} className="shrink-0">
                <button 
                  onClick={() => setActiveTab(tab as any)}
                  className={`text-sm uppercase tracking-widest font-medium transition-colors ${activeTab === tab ? 'text-black' : 'text-gray-400 hover:text-black'}`}
                >
                  {tab.replace('settings', 'Profile Settings')}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex-1">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-12">
              <h2 className="font-serif text-3xl">Welcome back, {user.name || 'Friend'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-100 p-8 space-y-4">
                  <h3 className="font-serif text-xl border-b border-gray-100 pb-2">Default Address</h3>
                  {defaultAddress ? (
                    <div>
                      <p className="font-medium text-sm mb-1">{defaultAddress.label}</p>
                      <p className="text-gray-500 text-sm whitespace-pre-wrap">{defaultAddress.value}</p>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No addresses saved yet.</p>
                  )}
                  <button onClick={() => setActiveTab('addresses')} className="text-xs uppercase tracking-widest font-medium underline underline-offset-4 mt-4 block">Manage Addresses</button>
                </div>
                <div className="border border-gray-100 p-8 space-y-4">
                  <h3 className="font-serif text-xl border-b border-gray-100 pb-2">Recent Order</h3>
                  {safeOrders[0] ? (
                    <div>
                      <p className="font-medium text-sm mb-1">Order #{safeOrders[0].id}</p>
                      <p className="text-emerald-600 text-sm mb-1">{safeOrders[0].status}</p>
                      <p className="text-gray-500 text-sm">{safeOrders[0].date}</p>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No recent orders.</p>
                  )}
                  <button onClick={() => setActiveTab('orders')} className="text-xs uppercase tracking-widest font-medium underline underline-offset-4 mt-4 block">View History</button>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="font-serif text-2xl mb-8">Order History</h2>
              {safeOrders.length > 0 ? (
                <div className="space-y-6">
                  {safeOrders.map((order) => (
                    <div key={order.id} className="border border-gray-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-medium mb-1">Order #{order.id}</p>
                            <p className="text-sm text-gray-500">{order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${order.total.toFixed(2)}</p>
                            <p className="text-sm text-emerald-600 font-medium tracking-widest uppercase mt-1">{order.status}</p>
                          </div>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="relative w-16 h-20 bg-gray-50 shrink-0">
                               <Image src={item.image} alt={item.name} fill className="object-cover" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 px-6 border border-gray-100 bg-gray-50 flex flex-col items-center">
                  <div className="relative w-full max-w-sm aspect-2/1 mb-8 overflow-hidden grayscale opacity-80">
                    <Image src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800" fill alt="Empty state" className="object-cover" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">No Previous Orders</h3>
                  <p className="text-gray-500 mb-8 max-w-md">You haven't placed any orders yet. Discover our latest collections and find your new signature look.</p>
                  <Button onClick={() => router.push('/products')}>Discover Our Collection</Button>
                </div>
              )}
            </div>
          )}

          {/* WISHLIST */}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="font-serif text-2xl mb-8">My Wishlist</h2>
              {wishlistItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {wishlistItems.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 px-6 border border-gray-100 flex flex-col items-center">
                  <h3 className="font-serif text-2xl mb-4">Your Wishlist is Empty</h3>
                  <p className="text-gray-500 mb-8">Save items you love by clicking the heart icon on any product.</p>
                  <Button onClick={() => router.push('/products')}>Start Exploring</Button>
                </div>
              )}
            </div>
          )}

          {/* ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl mb-8">Address Book</h2>
              <div className="space-y-6 mb-10">
                {safeAddresses.map(addr => (
                  <div key={addr.id} className="border border-gray-200 p-6 relative group text-left">
                    {addr.isDefault && <span className="absolute top-6 right-6 text-[10px] uppercase tracking-widest font-bold bg-black text-white px-2 py-1">Default</span>}
                    <h3 className="font-medium text-sm mb-2 pr-12">{addr.label}</h3>
                    <p className="text-gray-600 text-sm whitespace-pre-wrap mb-4">{addr.value}</p>
                    <div className="flex gap-4 text-xs font-medium uppercase tracking-widest">
                      <button onClick={() => deleteAddress(addr.id)} className="text-red-500 hover:text-red-700">Remove</button>
                      {!addr.isDefault && (
                        <button onClick={() => setDefaultAddress(addr.id)} className="text-gray-500 hover:text-black">Set as Default</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {!isAddingAddress ? (
                <Button variant="outline" onClick={() => setIsAddingAddress(true)}>Add New Address</Button>
              ) : (
                <form onSubmit={handleSaveAddress} className="space-y-6 border border-gray-100 p-6">
                  <h3 className="font-serif text-xl border-b border-gray-100 pb-4">New Address</h3>
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Label (e.g. Home, Office)</label>
                    <input type="text" required value={newLabel} onChange={e => setNewLabel(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Address Details</label>
                    <textarea 
                      value={newValue}
                      onChange={(e) => setNewValue(e.target.value)}
                      className="w-full border border-gray-300 p-4 focus:outline-none focus:border-black transition-colors min-h-[120px] resize-none"
                      required
                    />
                  </div>
                  <div className="flex gap-4">
                     <Button type="submit" className="flex-1">Save Address</Button>
                     <Button variant="outline" type="button" onClick={() => setIsAddingAddress(false)}>Cancel</Button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl mb-8">Profile Settings</h2>
              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black" />
                </div>
                <Button type="submit">Update Profile</Button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
