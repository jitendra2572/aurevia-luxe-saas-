"use client";
import { usePathname } from 'next/navigation';
import SellerSidebar from '@/components/seller/SellerSidebar';

export default function LayoutContent({ children }) {
  const pathname = usePathname();
  const isAuthPage = ['/login', '/register', '/forgot-password', '/reset-password'].some(path => pathname.startsWith(path));
  const { Toaster } = require('sonner');

  if (isAuthPage) {
    return (
      <>
        {children}
        <Toaster position="top-right" richColors theme="dark" />
      </>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans relative">
      <SellerSidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto custom-scrollbar">
        <div className="max-w-7xl mx-auto space-y-10 py-6">
          {children}
        </div>
      </main>
      <Toaster position="top-right" richColors theme="dark" />
    </div>
  );
}
