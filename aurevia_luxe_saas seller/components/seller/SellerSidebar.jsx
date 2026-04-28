"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Settings, 
  LogOut, 
  Store,
  IndianRupee,
  Star,
  User,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SellerSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'My Account', icon: User, path: '/profile' },
    { name: 'My Products', icon: Package, path: '/products' },
    { name: 'My Orders', icon: ShoppingBag, path: '/orders' },
    { name: 'Payments', icon: IndianRupee, path: '/payouts' },
    { name: 'Reviews', icon: Star, path: '/reviews' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleLogout = async () => {
    try {
       document.cookie = "aurevia_seller_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
       window.location.href = '/login';
    } catch (error) {
       console.error('Logout failed');
    }
  };

  const [time, setTime] = React.useState(new Date());
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
        <div className="w-72 h-full bg-white dark:bg-black text-slate-900 dark:text-white flex flex-col fixed left-0 top-0 border-r border-slate-50 dark:border-slate-900 transition-all">
            <div className="flex-1"></div>
        </div>
    );
  }

  const istTime = time.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  return (
    <div className="w-72 h-full bg-white dark:bg-black text-slate-900 dark:text-white flex flex-col fixed left-0 top-0 border-r border-slate-50 dark:border-slate-900 transition-all">
      <div className="px-10 py-12 border-b border-slate-50 dark:border-slate-900">
        <h1 className="text-sm font-black flex items-center gap-3 tracking-[0.3em] uppercase">
          <div className="h-10 w-10 flex items-center justify-center bg-amber-500 rounded-2xl shadow-xl shadow-amber-500/20">
             <Store className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span>AUREVIA</span>
            <span className="text-amber-500 text-[10px] -mt-1 opacity-60">BOUTIQUE</span>
          </div>
        </h1>
      </div>

      <nav className="flex-1 p-6 space-y-3 overflow-y-auto mt-6 custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group text-[10px] font-black uppercase tracking-[0.25em]",
                isActive 
                  ? "bg-slate-900 text-white dark:bg-amber-600 shadow-2xl shadow-slate-900/10 dark:shadow-amber-500/10" 
                  : "text-slate-400 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-900/40 dark:hover:text-white"
              )}
            >
              <Icon size={16} className={cn(isActive ? "text-amber-400" : "text-slate-300 group-hover:text-amber-500")} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-8 border-t border-slate-50 dark:border-slate-900 space-y-6">
        {/* IST Clock */}
        <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
           <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Clock size={16} className="animate-pulse" />
           </div>
           <div>
              <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Indian Standard Time</p>
              <p className="text-xs font-black text-slate-900 dark:text-white tabular-nums">{istTime}</p>
           </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-4 w-full px-6 py-4 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all duration-300 dark:hover:bg-red-950/20"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}


export default SellerSidebar;
