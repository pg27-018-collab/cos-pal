'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import ProductCard, { ProductCardData } from '@/components/ProductCard';
import { LogOut, Package, Heart, MapPin, ShieldCheck, KeyRound } from 'lucide-react';

interface OrderItem {
  id: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
}

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  totalAmount: number;
  trackingNumber: string | null;
  createdAt: string;
  items: OrderItem[];
}

interface AccountData {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  addresses: { id: string; line1: string; city: string; state: string; postalCode: string }[];
  orders: Order[];
  wishlist: { product: ProductCardData }[];
}

export default function AccountPage() {
  const { user, refreshUser, logout, showToast } = useStore();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [accountData, setAccountData] = useState<AccountData | null>(null);
  const [tab, setTab] = useState<'orders' | 'wishlist' | 'addresses'>('orders');

  const fetchAccount = async () => {
    const res = await fetch('/api/auth/me');
    if (res.ok) {
      const data = await res.json();
      setAccountData(data.user || null);
    }
  };

  useEffect(() => {
    if (user) fetchAccount();
  }, [user]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'forgot') {
      showToast('Password reset link sent (Demo Mode)');
      setMode('login');
      return;
    }

    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed');
      } else {
        await refreshUser();
        await fetchAccount();
        showToast(`Welcome, ${data.user.name}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (demoEmail: string, demoPass: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: demoEmail, password: demoPass }),
      });
      if (res.ok) {
        await refreshUser();
        await fetchAccount();
        showToast('Signed in with demo account');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="pt-32 pb-24 px-6 max-w-md mx-auto">
        <div className="p-8 rounded-3xl bg-white/80 backdrop-blur-md border border-zinc-200 shadow-xl space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">COS PAL Atelier</p>
            <h1 className="text-3xl font-bold text-zinc-950 mt-1">
              {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Reset Password'}
            </h1>
          </div>

          {error && <p className="text-xs text-red-600 bg-red-50 p-3 rounded-xl">{error}</p>}

          <form onSubmit={handleAuth} className="space-y-4">
            {mode === 'register' && (
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
            )}
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
            />
            {mode !== 'forgot' && (
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-zinc-950 text-white text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Send Reset Link'}
            </button>
          </form>

          <div className="flex justify-between text-xs text-zinc-600">
            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="underline cursor-pointer">
              {mode === 'login' ? 'Need an account? Sign Up' : 'Already have an account? Sign In'}
            </button>
            {mode === 'login' && (
              <button onClick={() => setMode('forgot')} className="underline cursor-pointer flex items-center gap-1">
                <KeyRound className="w-3 h-3" /> Forgot?
              </button>
            )}
          </div>

          {/* Quick Demo Logins */}
          <div className="pt-4 border-t border-zinc-200 space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">Instant Demo Access</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickLogin('aranya@cospal.in', 'Customer@123')}
                className="py-2.5 px-3 rounded-xl bg-[#EAE4DC] text-zinc-950 text-xs font-semibold hover:bg-[#D6C7B2] cursor-pointer"
              >
                Demo Customer
              </button>
              <button
                type="button"
                onClick={() => quickLogin('admin@cospal.in', 'Admin@123')}
                className="py-2.5 px-3 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
              >
                Demo Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-zinc-200">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Client Atelier</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">{user.name}</h1>
          <p className="text-sm text-zinc-600">{user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {user.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Panel
            </Link>
          )}
          <button
            onClick={logout}
            className="px-5 py-2.5 rounded-full border border-zinc-300 text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 hover:bg-zinc-100 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 my-8">
        <button
          onClick={() => setTab('orders')}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-2 cursor-pointer ${
            tab === 'orders' ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200'
          }`}
        >
          <Package className="w-3.5 h-3.5" /> Orders ({accountData?.orders.length || 0})
        </button>
        <button
          onClick={() => setTab('wishlist')}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-2 cursor-pointer ${
            tab === 'wishlist' ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200'
          }`}
        >
          <Heart className="w-3.5 h-3.5" /> Wishlist ({accountData?.wishlist.length || 0})
        </button>
        <button
          onClick={() => setTab('addresses')}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-2 cursor-pointer ${
            tab === 'addresses' ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" /> Addresses ({accountData?.addresses.length || 0})
        </button>
      </div>

      {tab === 'orders' && (
        <div className="space-y-4">
          {!accountData?.orders.length ? (
            <p className="text-zinc-500 text-sm">No orders placed yet.</p>
          ) : (
            accountData.orders.map((order) => (
              <div key={order.id} className="p-6 rounded-3xl bg-white/75 border border-zinc-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200">
                  <div>
                    <p className="text-sm font-bold text-zinc-950">{order.orderNumber}</p>
                    <p className="text-xs text-zinc-500">
                      Tracking: {order.trackingNumber || 'Pending'} • {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#DCEFE3] text-emerald-900 text-xs font-semibold">
                      {order.status}
                    </span>
                    <span className="text-base font-bold">{formatINR(order.totalAmount)}</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 text-xs">
                      <img src={item.productImage} alt={item.productName} className="w-12 h-14 object-cover rounded-lg" />
                      <div>
                        <p className="font-semibold text-zinc-950">{item.productName}</p>
                        <p className="text-zinc-500">
                          {item.size} • {item.color} • Qty {item.quantity} • {formatINR(item.unitPrice)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'wishlist' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {!accountData?.wishlist.length ? (
            <p className="text-zinc-500 text-sm">Your wishlist is empty.</p>
          ) : (
            accountData.wishlist.map((w) => <ProductCard key={w.product.id} product={w.product} />)
          )}
        </div>
      )}

      {tab === 'addresses' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {!accountData?.addresses.length ? (
            <p className="text-zinc-500 text-sm">No saved addresses yet.</p>
          ) : (
            accountData.addresses.map((addr) => (
              <div key={addr.id} className="p-6 rounded-3xl bg-white/75 border border-zinc-200 text-sm">
                <p className="font-semibold text-zinc-950">{addr.line1}</p>
                <p className="text-zinc-600 mt-1">
                  {addr.city}, {addr.state} — {addr.postalCode}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
