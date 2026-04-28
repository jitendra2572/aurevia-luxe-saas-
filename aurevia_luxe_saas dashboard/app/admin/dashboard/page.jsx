"use client";
import { 
  Users as UsersIcon, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  ArrowUpRight, 
  TrendingUp,
  Clock,
  Loader2,
  ShieldCheck
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
      <div className="h-96 flex flex-col items-center justify-center gap-4 text-gray-500">
          <Loader2 className="h-10 w-10 animate-spin text-gold" />
          <p className="font-bold tracking-widest text-xs uppercase opacity-60">Architecting Intelligence...</p>
      </div>
  );

  const stats = [
    { name: 'Total Revenue', value: data?.revenue || 0, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Total Orders', value: data?.orders || 0, icon: ShoppingCart, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Total Products', value: data?.products || 0, icon: Package, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { name: 'Total Members', value: data?.users || 0, icon: UsersIcon, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  ];

  const recentOrders = data?.recentOrders || [];
  const topProducts = data?.topProducts || [];

  return (
    <div className="space-y-12 animate-in py-10">
      {/* Header */}
      <header className="flex justify-between items-end border-b border-slate-50 dark:border-slate-900 pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-amber-500/10 px-4 py-2 rounded-full w-fit">
             <div className="h-2 w-2 bg-amber-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Global Status: Optimal</span>
          </div>
          <h1 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">
             Executive <span className="text-amber-500">Suite</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg max-w-xl">
            Real-time intelligence from the Aurevia Luxe global marketplace ecosystem.
          </p>
        </div>
        <button onClick={() => window.location.reload()} className="h-16 w-16 rounded-[2rem] bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 hover:scale-105 transition-transform active:scale-95">
           <Clock size={24} className="text-slate-400" />
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="dashboard-card group relative overflow-hidden">
            <div className="absolute top-0 right-0 h-24 w-24 bg-slate-50 dark:bg-slate-900 rounded-bl-[4rem] transition-transform group-hover:scale-110 duration-500"></div>
            <div className="flex items-center justify-between relative z-10 mb-8">
              <div className={cn(stat.bg, "p-4 rounded-3xl")}>
                <stat.icon className={cn(stat.color, "h-8 w-8")} />
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-2">{stat.name}</p>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                {stat.name.includes('Revenue') ? formatCurrency(stat.value || 0) : (stat.value || 0).toLocaleString()}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="dashboard-card h-[450px] flex flex-col items-center justify-center border-2 border-dashed border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/10 group hover:border-amber-500/20 transition-all duration-700">
            <TrendingUp className="h-20 w-20 text-amber-500 opacity-5 mb-8 transition-opacity group-hover:opacity-20 duration-1000" />
            <h4 className="text-xl font-black text-slate-400 uppercase tracking-[0.3em]">Revenue Analytics Engine</h4>
            <p className="text-xs text-slate-400 mt-4 italic font-serif opacity-60">Synchronizing decentralized ledger nodes across 4 regions...</p>
          </div>

          <div className="dashboard-card !p-0 overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-900 flex items-center justify-between">
              <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-xs flex items-center gap-3">
                 <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                 Recent Ledger Entries
              </h3>
              <Link href="/admin/orders" className="text-[10px] font-black text-amber-600 hover:text-amber-700 uppercase tracking-[0.2em] transition-all flex items-center gap-2">
                 Audit Records <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto min-h-[400px]">
              <table className="w-full text-left">
                <thead>
                  <tr>
                    <th className="table-th">Archive ID</th>
                    <th className="table-th">Merchant/Member</th>
                    <th className="table-th">Total Tender</th>
                    <th className="table-th">Disposition</th>
                    <th className="table-th text-right">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-900/50">
                  {recentOrders.length === 0 ? (
                      <tr><td colSpan="5" className="p-20 text-center text-[10px] font-black uppercase tracking-widest text-slate-300">No historical transients detected.</td></tr>
                  ) : recentOrders.map((order) => (
                    <tr key={order.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors">
                      <td className="table-td text-amber-600 font-black">#ORD-{order.id}</td>
                      <td className="table-td">{order.user_name}</td>
                      <td className="table-td text-slate-900 dark:text-white">{formatCurrency(order.final_amount)}</td>
                      <td className="table-td">
                        <span className={cn(
                          "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border",
                          order.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-100' :
                          order.status === 'cancelled' ? 'bg-red-500/10 text-red-600 border-red-100' :
                          'bg-amber-500/10 text-amber-600 border-amber-100'
                        )}>
                          {order.status}
                        </span>
                      </td>
                      <td className="table-td text-right text-slate-400">{new Date(order.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="dashboard-card">
            <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-[0.2em] text-xs mb-10 border-b border-slate-50 dark:border-slate-900 pb-8 flex items-center justify-between">
               High Velocity Assets
            </h3>
            <div className="space-y-10">
              {topProducts.length === 0 ? (
                  <p className="text-center py-20 text-[10px] font-black text-slate-300 uppercase tracking-widest">Inventory Static.</p>
              ) : topProducts.map((p) => (
                <div key={p.id} className="flex items-center gap-8 group cursor-pointer">
                  <div className="h-24 w-20 flex-shrink-0 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 overflow-hidden relative shadow-lg group-hover:scale-110 transition-transform duration-500">
                    {p.image_url ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" /> : (
                         <div className="h-full w-full flex items-center justify-center opacity-20">
                            <Package className="h-8 w-8" />
                         </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-tight truncate group-hover:text-amber-500 transition-colors uppercase">{p.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-2 uppercase font-black tracking-widest italic">{p.sales_count} DISPATCHES</p>
                    <p className="text-sm font-black text-emerald-500 mt-3">{formatCurrency(p.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/admin/products" className="btn-secondary w-full mt-12">
               Inspect Collections
            </Link>
          </div>

          <div className="dashboard-card bg-slate-900 dark:bg-amber-600 text-white flex flex-col items-center gap-8 text-center p-12 relative overflow-hidden group border-none shadow-2xl">
             <div className="absolute top-0 right-0 h-32 w-32 bg-white/5 rounded-bl-[6rem] -mr-8 -mt-8 rotate-12 transition-transform group-hover:rotate-45 duration-700"></div>
             <div className="h-20 w-20 rounded-[2.5rem] bg-white text-slate-900 flex items-center justify-center shadow-2xl relative z-10 transition-transform group-hover:scale-110">
                <ShieldCheck className="h-10 w-10 text-amber-600" />
             </div>
             <div className="relative z-10 space-y-2">
               <h4 className="font-black uppercase tracking-[0.25em] text-xs">Security Protocol <span className="text-amber-400 opacity-60">v4.0</span></h4>
               <p className="text-[10px] opacity-60 uppercase tracking-widest font-black">AI Orchestration Active</p>
             </div>
             <button className="w-full bg-white text-slate-900 py-5 rounded-[1.5rem] font-black text-[10px] tracking-[0.3em] uppercase relative z-10 hover:shadow-2xl transition-all active:scale-95 shadow-xl shadow-black/20">
                Verify System
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
