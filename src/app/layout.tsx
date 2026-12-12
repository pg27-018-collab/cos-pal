import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'COS PAL — Wear Your World | 3D Luxury Fashion & Smart Wearables',
  description:
    'Fashion beyond boundaries. Discover your next identity with COS PAL: architectural apparel, 3D-engineered footwear, and biometric wearables.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F5F2EB] text-zinc-950 antialiased selection:bg-[#B4A7D6]/40 selection:text-zinc-950 font-sans">
        <StoreProvider>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <CartDrawer />
          <SearchOverlay />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
