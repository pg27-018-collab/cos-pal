'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { BarChart3, Package, ShoppingCart, Users, Tag, Trash2, Plus, ShieldAlert } from 'lucide-react';

interface AdminStats {
  analytics: {
    totalRevenue: number;
    totalOrders: number;
    totalProducts: number;
    totalUsers: number;
    lowStockCount: number;
    monthlyRevenue: { month: string; revenue: number }[];
  };
  orders: { id: string; orderNumber: string; customerName: string; status: string; totalAmount: number; createdAt: string }[];
  products: { id: string; name: string; price: number; stock: number; category: { id: string; name: string }; brand: { id: string; name: string } }[];
  coupons: { id: string; code: string; description: string; discountType: string; discountValue: number }[];
  categories: { id: string; name: string }[];
}

export default function AdminPage() {
  const { user, showToast } = useStore();
  const [data, setData] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'overview' | 'products' | 'orders' | 'coupons'>('overview');

  // New Product Form
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('9999');
  const [newProdStock, setNewProdStock] = useState('25');

  // New Coupon Form
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponVal, setNewCouponVal] = useState('15');

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      fetchStats();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="pt-36 pb-24 px-6 max-w-lg mx-auto text-center space-y-4">
        <ShieldAlert className="w-12 h-12 text-amber-600 mx-auto" />
        <h1 className="text-2xl font-bold">Admin Access Required</h1>
        <p className="text-sm text-zinc-600">
          Please sign in with an Administrator account (`admin@cospal.in`) on the Account page.
        </p>
        <Link href="/account" className="inline-block px-6 py-3 rounded-full bg-zinc-950 text-white text-xs uppercase tracking-wider font-semibold">
          Go to Sign In
        </Link>
      </div>
    );
  }

  if (loading || !data) {
    return <div className="pt-36 text-center text-zinc-500">Loading COS PAL Command Center...</div>;
  }

  const maxRev = Math.max(...data.analytics.monthlyRevenue.map((m) => m.revenue), 1);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !data.categories[0] || !data.products[0]) return;
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newProdName,
        price: Number(newProdPrice),
        stock: Number(newProdStock),
        categoryId: data.categories[0].id,
        brandId: data.products[0].brand.id,
      }),
    });
    if (res.ok) {
      setNewProdName('');
      showToast('Product created');
      fetchStats();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Product deleted');
      fetchStats();
    }
  };

  const handleOrderStatus = async (orderId: string, status: string) => {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast(`Order updated to ${status}`);
      fetchStats();
    }
  };

  const handleAddCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    const res = await fetch('/api/admin/coupons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: newCouponCode,
        discountType: 'PERCENT',
        discountValue: Number(newCouponVal),
        description: `${newCouponVal}% off promotional code`,
      }),
    });
    if (res.ok) {
      setNewCouponCode('');
      showToast('Coupon created');
      fetchStats();
    }
  };

  const handleDeleteCoupon = async (id: string) => {
    const res = await fetch(`/api/admin/coupons?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Coupon deleted');
      fetchStats();
    }
  };

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-zinc-200">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#2563EB] font-semibold">COS PAL Command Center</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">Admin Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['overview', 'products', 'orders', 'coupons'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold cursor-pointer ${
                tab === t ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200 text-zinc-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-8">
        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs uppercase tracking-wider">
            <span>Total Revenue</span>
            <BarChart3 className="w-4 h-4 text-[#2563EB]" />
          </div>
          <p className="text-2xl font-bold text-zinc-950 mt-2">{formatINR(data.analytics.totalRevenue)}</p>
        </div>
        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs uppercase tracking-wider">
            <span>Total Orders</span>
            <ShoppingCart className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-zinc-950 mt-2">{data.analytics.totalOrders}</p>
        </div>
        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs uppercase tracking-wider">
            <span>Active Products</span>
            <Package className="w-4 h-4 text-[#B4A7D6]" />
          </div>
          <p className="text-2xl font-bold text-zinc-950 mt-2">{data.analytics.totalProducts}</p>
        </div>
        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs uppercase tracking-wider">
            <span>Registered Users</span>
            <Users className="w-4 h-4 text-zinc-800" />
          </div>
          <p className="text-2xl font-bold text-zinc-950 mt-2">{data.analytics.totalUsers}</p>
        </div>
      </div>

      {tab === 'overview' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 border border-zinc-200">
          <h2 className="text-lg font-bold text-zinc-950 mb-6">Monthly Revenue Overview (INR)</h2>
          <div className="flex items-end gap-4 h-64 pt-6">
            {data.analytics.monthlyRevenue.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-semibold text-zinc-600">{formatINR(m.revenue)}</span>
                <div
                  className="w-full max-w-[56px] rounded-t-xl bg-gradient-to-t from-zinc-950 to-[#2563EB] transition-all"
                  style={{ height: `${Math.max(12, (m.revenue / maxRev) * 100)}%` }}
                />
                <span className="text-xs font-medium text-zinc-700">{m.month}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="space-y-6">
          <form onSubmit={handleAddProduct} className="p-6 rounded-3xl bg-white/80 border border-zinc-200 flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[11px] uppercase text-zinc-500 font-semibold mb-1">Product Name</label>
              <input
                required
                value={newProdName}
                onChange={(e) => setNewProdName(e.target.value)}
                placeholder="e.g. Atelier Wool Coat"
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm bg-white"
              />
            </div>
            <div className="w-36">
              <label className="block text-[11px] uppercase text-zinc-500 font-semibold mb-1">Price (INR)</label>
              <input
                required
                type="number"
                value={newProdPrice}
                onChange={(e) => setNewProdPrice(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm bg-white"
              />
            </div>
            <div className="w-28">
              <label className="block text-[11px] uppercase text-zinc-500 font-semibold mb-1">Stock</label>
              <input
                required
                type="number"
                value={newProdStock}
                onChange={(e) => setNewProdStock(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm bg-white"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </form>

          <div className="rounded-3xl bg-white/80 border border-zinc-200 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-zinc-200 text-xs uppercase text-zinc-500">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {data.products.slice(0, 20).map((p) => (
                  <tr key={p.id}>
                    <td className="p-4 font-medium">{p.name}</td>
                    <td className="p-4 text-zinc-600">{p.category.name}</td>
                    <td className="p-4 font-semibold">{formatINR(p.price)}</td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleDeleteProduct(p.id)} className="text-red-600 hover:underline p-1 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="rounded-3xl bg-white/80 border border-zinc-200 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-zinc-200 text-xs uppercase text-zinc-500">
              <tr>
                <th className="p-4">Order #</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {data.orders.map((o) => (
                <tr key={o.id}>
                  <td className="p-4 font-bold">{o.orderNumber}</td>
                  <td className="p-4">{o.customerName}</td>
                  <td className="p-4 font-semibold">{formatINR(o.totalAmount)}</td>
                  <td className="p-4">
                    <select
                      value={o.status}
                      onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                      className="rounded-lg border border-zinc-300 px-2.5 py-1.5 text-xs bg-white"
                    >
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="PROCESSING">PROCESSING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'coupons' && (
        <div className="space-y-6">
          <form onSubmit={handleAddCoupon} className="p-6 rounded-3xl bg-white/80 border border-zinc-200 flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[180px]">
              <label className="block text-[11px] uppercase text-zinc-500 font-semibold mb-1">Coupon Code</label>
              <input
                required
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value)}
                placeholder="e.g. WINTER25"
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm bg-white uppercase"
              />
            </div>
            <div className="w-32">
              <label className="block text-[11px] uppercase text-zinc-500 font-semibold mb-1">Discount %</label>
              <input
                required
                type="number"
                value={newCouponVal}
                onChange={(e) => setNewCouponVal(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm bg-white"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
              <Tag className="w-4 h-4" /> Create Coupon
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.coupons.map((c) => (
              <div key={c.id} className="p-5 rounded-2xl bg-white/80 border border-zinc-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-zinc-950">{c.code}</p>
                  <p className="text-xs text-zinc-500">{c.description}</p>
                </div>
                <button onClick={() => handleDeleteCoupon(c.id)} className="text-red-600 p-1 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
