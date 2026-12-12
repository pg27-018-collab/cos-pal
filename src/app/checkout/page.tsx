'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { CheckCircle2, ShieldCheck, Tag, Truck, CreditCard } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, subtotal, clearCart, user, showToast } = useStore();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+91 98200 11223');
  const [line1, setLine1] = useState('402, Atelier Residences, Bandra West');
  const [city, setCity] = useState('Mumbai');
  const [state, setState] = useState('Maharashtra');
  const [postalCode, setPostalCode] = useState('400050');

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState('UPI Sandbox');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountAmount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  const [placingOrder, setPlacingOrder] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    trackingNumber: string;
    totalAmount: number;
    transactionId: string;
  } | null>(null);

  const shippingCost = shippingMethod === 'express' ? 499 : subtotal >= 5000 ? 0 : 199;
  const discountAmount = appliedCoupon?.discountAmount || 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = async () => {
    setCouponError('');
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponInput, subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(data.error || 'Invalid coupon');
        setAppliedCoupon(null);
      } else {
        setAppliedCoupon({ code: data.code, discountAmount: data.discountAmount });
        showToast(`Coupon ${data.code} applied!`);
      }
    } catch {
      setCouponError('Failed to validate coupon');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setPlacingOrder(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress: { line1, city, state, postalCode, country: 'India' },
          items: cart,
          couponCode: appliedCoupon?.code || null,
          shippingMethod,
          paymentMethod,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setConfirmedOrder({
          orderNumber: data.order.orderNumber,
          trackingNumber: data.order.trackingNumber,
          totalAmount: data.order.totalAmount,
          transactionId: data.transactionId,
        });
        clearCart();
      } else {
        showToast(data.error || 'Checkout failed');
      }
    } finally {
      setPlacingOrder(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="pt-32 pb-24 px-6 max-w-2xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Sandbox Order Confirmed</p>
        <h1 className="text-4xl font-bold text-zinc-950">Thank You, {customerName || 'Client'}.</h1>
        <p className="text-sm text-zinc-600">
          Your test order has been recorded in the COS PAL database. No real payment was charged.
        </p>

        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200 text-left space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-500">Order Number</span>
            <span className="font-bold text-zinc-950">{confirmedOrder.orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Tracking ID</span>
            <span className="font-medium text-zinc-950">{confirmedOrder.trackingNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Sandbox Transaction</span>
            <span className="font-mono text-xs text-zinc-700">{confirmedOrder.transactionId}</span>
          </div>
          <div className="flex justify-between pt-3 border-t border-zinc-200">
            <span className="font-semibold">Total Paid (Sandbox)</span>
            <span className="font-bold text-lg">{formatINR(confirmedOrder.totalAmount)}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/account" className="px-7 py-3.5 rounded-full bg-zinc-950 text-white text-xs uppercase tracking-wider font-semibold">
            View Order History
          </Link>
          <Link href="/shop" className="px-7 py-3.5 rounded-full border border-zinc-300 text-xs uppercase tracking-wider font-semibold">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mb-8">Checkout</h1>

      {cart.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white/60 border border-zinc-200 text-center">
          <p className="text-zinc-600 mb-4">Your bag is empty.</p>
          <Link href="/shop" className="px-6 py-3 rounded-full bg-zinc-950 text-white text-xs uppercase tracking-wider">
            Explore Collection
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-white/75 border border-zinc-200 space-y-4">
              <h2 className="text-lg font-bold text-zinc-950">1. Contact &amp; Delivery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name"
                  className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
                />
                <input
                  required
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Email Address"
                  className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
                />
              </div>
              <input
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
              <input
                required
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                placeholder="Street Address / Apartment"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
                />
                <input
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="State"
                  className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
                />
                <input
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="PIN Code"
                  className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
                />
              </div>
            </div>

            {/* Shipping */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white/75 border border-zinc-200 space-y-4">
              <h2 className="text-lg font-bold text-zinc-950 flex items-center gap-2">
                <Truck className="w-4 h-4" /> 2. Shipping Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setShippingMethod('standard')}
                  className={`p-4 rounded-2xl border text-left cursor-pointer ${
                    shippingMethod === 'standard' ? 'border-zinc-950 bg-zinc-950/5' : 'border-zinc-200 bg-white'
                  }`}
                >
                  <p className="font-semibold text-sm">Standard Atelier Delivery</p>
                  <p className="text-xs text-zinc-500 mt-1">3–5 business days • {subtotal >= 5000 ? 'Free' : '₹199'}</p>
                </button>
                <button
                  type="button"
                  onClick={() => setShippingMethod('express')}
                  className={`p-4 rounded-2xl border text-left cursor-pointer ${
                    shippingMethod === 'express' ? 'border-zinc-950 bg-zinc-950/5' : 'border-zinc-200 bg-white'
                  }`}
                >
                  <p className="font-semibold text-sm">Express Air Courier</p>
                  <p className="text-xs text-zinc-500 mt-1">1–2 business days • ₹499</p>
                </button>
              </div>
            </div>

            {/* Sandbox Payment */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white/75 border border-zinc-200 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-zinc-950 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" /> 3. Sandbox Payment
                </h2>
                <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                  Test Mode
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['UPI Sandbox', 'Card Sandbox', 'NetBanking Sandbox'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-3 px-4 rounded-xl border text-xs font-semibold cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white border-zinc-300 text-zinc-800'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
              <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Simulated sandbox checkout — no real money will be charged.
              </p>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-white/85 border border-zinc-200 sticky top-28 space-y-6">
              <h2 className="text-lg font-bold text-zinc-950">Order Summary</h2>

              <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3 text-sm">
                    <img src={item.image} alt={item.name} className="w-14 h-16 object-cover rounded-xl bg-zinc-200" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-zinc-950 truncate">{item.name}</p>
                      <p className="text-xs text-zinc-500">
                        {item.size} • {item.color} • Qty {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold">{formatINR(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="pt-4 border-t border-zinc-200 space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon (try COSPAL10)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-300 text-xs bg-white uppercase"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-semibold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-xs text-red-600">{couponError}</p>}
                {appliedCoupon && (
                  <p className="text-xs text-emerald-700 font-medium">
                    ✓ {appliedCoupon.code} applied (-{formatINR(appliedCoupon.discountAmount)})
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-zinc-200 space-y-2 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'Free' : formatINR(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-zinc-950 pt-3 border-t border-zinc-200">
                  <span>Total</span>
                  <span>{formatINR(finalTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={placingOrder}
                className="w-full py-4 rounded-full bg-zinc-950 text-[#F5F2EB] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-50"
              >
                {placingOrder ? 'Processing Sandbox Order...' : `Pay ${formatINR(finalTotal)} (Sandbox)`}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
