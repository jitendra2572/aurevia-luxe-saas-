"use client";
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings, 
  Tag, 
  MessageSquare, 
  Bell, 
  LogOut,
  Layers,
  Star,
  ShieldCheck,
  ShieldAlert,
  History,
  Truck,
  IndianRupee
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarLinks = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Products', href: '/admin/products', icon: Package },
  { name: 'Categories', href: '/admin/categories', icon: Layers },
  { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Merchants', href: '/admin/sellers', icon: Users },
  { name: 'Fleet', href: '/admin/fleet', icon: Truck },
  { name: 'Payouts', href: '/admin/payouts', icon: IndianRupee },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { name: 'Fraud Control', href: '/admin/fraud', icon: ShieldAlert },
  { name: 'Coupons', href: '/admin/coupons', icon: Tag },
  { name: 'Reviews', href: '/admin/reviews', icon: Star },
  { name: 'Messages', href: '/admin/messages', icon: MessageSquare },
  { name: 'Notifications', href: '/admin/notifications', icon: Bell },
  { name: 'Logs', href: '/admin/logs', icon: History },
  { name: 'FAQ', href: '/admin/faq', icon: MessageSquare },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      if (response.ok) {
        // Redirtect to login page after successful logout
        router.push('/login');
        router.refresh(); // Refresh the router state to clear any cached auth data
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-72 border-r border-slate-50 dark:border-slate-900 bg-white dark:bg-black transition-all">
      <div className="flex flex-col h-full">
        {/* Logo Section */}
        <div className="flex h-28 items-center border-b border-slate-50 dark:border-slate-900 px-10">
          <Link href="/admin/dashboard" className="flex items-center gap-4 group">
            <div className="h-12 w-12 rounded-[1.25rem] bg-slate-900 dark:bg-amber-600 flex items-center justify-center shadow-xl shadow-slate-900/10 group-hover:scale-110 transition-transform">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-[0.3em]">Aurevia</span>
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.5em] -mt-1 opacity-60">Luxe Suite</span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar mt-6">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group text-[10px] items-center font-black uppercase tracking-[0.25em]",
                  isActive 
                    ? "bg-slate-900 text-white dark:bg-amber-600 shadow-xl shadow-slate-900/10 dark:shadow-amber-500/10" 
                    : "text-slate-400 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-900/40 dark:hover:text-white"
                )}
              >
                <Icon className={cn("h-4 w-4", isActive ? "text-amber-400" : "text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white")} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-slate-50 dark:border-slate-900 p-8">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-2xl px-6 py-4 text-[10px] font-black uppercase tracking-[0.25em] text-red-500 hover:bg-red-50 transition-all duration-300 dark:hover:bg-red-950/20"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}

