'use client';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/Button';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParams = searchParams.get('redirect');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@boutique.com' && password === 'password123') {
      login(email);
      router.push(redirectParams || '/admin');
    } else if (email && password) {
      // Mock any realistic user
      login(email);
      router.push(redirectParams || '/profile');
    } else {
      setError('Please provide valid credentials.');
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
          <h1 className="font-serif text-4xl mb-3">Welcome Back</h1>
          <p className="text-gray-500 text-sm">Sign in to your Boutique account.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-3 bg-red-50 text-red-600 text-sm">{error}</div>}
          
          <div>
            <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors"
              placeholder="admin@boutique.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full" size="lg">
              Sign In
            </Button>
          </div>
        </form>
      </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex-1 flex items-center justify-center py-20 px-6">
      <Suspense fallback={<div className="text-sm font-medium tracking-widest uppercase">Loading...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
