import React from 'react';

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-4xl mx-auto space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-semibold">Legal Documentation</p>
        <h1 className="text-4xl font-bold text-zinc-950 mt-2">Terms &amp; Conditions</h1>
        <p className="text-xs text-zinc-500 mt-1">Last Updated: December 2026 • COS PAL Atelier</p>
      </div>

      <div className="space-y-6 text-sm text-zinc-700 leading-relaxed bg-white/75 p-8 rounded-3xl border border-zinc-200">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">1. Acceptance of Terms</h2>
          <p>
            By accessing or purchasing from COS PAL, you agree to be bound by these Terms &amp;
            Conditions. All prices are listed in Indian Rupees (₹) and include applicable taxes
            unless stated otherwise.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">2. Sandbox Checkout Notice</h2>
          <p>
            This storefront operates in Sandbox/Demo mode for testing and showcase purposes. No real
            financial transactions or charges are processed during checkout.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">3. Bespoke &amp; Custom Cosplay Orders</h2>
          <p>
            Customisable cosplay dresses are crafted to individual measurements. Production timelines
            typically range from 2 to 4 weeks depending on embroidery and wing/prop complexity.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">4. Returns &amp; Exchanges</h2>
          <p>
            Ready-to-wear items are eligible for 14-day effortless returns or size exchanges in
            unworn condition with original tags intact.
          </p>
        </section>
      </div>
    </div>
  );
}
