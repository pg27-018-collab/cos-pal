import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-4xl mx-auto space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-semibold">Legal Documentation</p>
        <h1 className="text-4xl font-bold text-zinc-950 mt-2">Privacy Policy</h1>
        <p className="text-xs text-zinc-500 mt-1">Last Updated: December 2026 • COS PAL Atelier</p>
      </div>

      <div className="space-y-6 text-sm text-zinc-700 leading-relaxed bg-white/75 p-8 rounded-3xl border border-zinc-200">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">1. Information We Collect</h2>
          <p>
            When you browse COS PAL, create an account, place a sandbox order, or submit a custom
            cosplay commission, we collect only the details necessary to fulfill your request—such as
            your name, email address, delivery address, and sizing preferences.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">2. How We Use Your Data</h2>
          <p>
            Your information is used strictly to process orders, tailor bespoke garments, provide
            order tracking updates, and improve your shopping experience. We never sell or rent your
            personal data to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">3. Cookies &amp; Local Storage</h2>
          <p>
            We use essential session cookies for authentication and browser local storage to preserve
            your shopping bag, wishlist, and Warm/Night theme preference between visits.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-950">4. Contact Us</h2>
          <p>
            For any privacy-related inquiries, contact our Client Services team at{' '}
            <span className="font-semibold text-zinc-950">atelier@cospal.in</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
