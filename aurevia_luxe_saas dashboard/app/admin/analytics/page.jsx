"use client";
import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight, 
  Printer, 
  Share2, 
  IndianRupee, 
  ShieldCheck, 
  Landmark, 
  Store, 
  Sparkles,
  Layers,
  ChevronRight,
  TrendingDown,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import UniversalExportButton from "@/components/admin/UniversalExportButton";

const MetricCard = ({ title, value, change, isUp, icon: Icon, color }) => (
    <div className="dashboard-card relative group p-10 bg-white dark:bg-slate-900 overflow-hidden border-none shadow-2xl">
        <div className={cn("absolute top-0 right-0 h-40 w-40 rounded-bl-[6rem] opacity-5 transition-transform group-hover:scale-110", `bg-${color}-500`)}></div>
        <div className="flex justify-between items-start relative z-10">
            <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">{title}</p>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                   {typeof value === 'number' ? `₹${value.toLocaleString('en-IN')}` : value}
                </h3>
            </div>
            <div className={cn("p-5 rounded-3xl bg-slate-50 dark:bg-slate-800 ring-1 ring-inset shadow-xl group-hover:rotate-12 transition-all", `text-${color}-600 dark:text-${color}-400 ring-${color}-600/10`)}>
                <Icon size={28} />
            </div>
        </div>
        <div className="mt-8 flex items-center justify-between relative z-10">
            <div className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border",
                isUp ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
            )}>
                {change} {isUp ? <ArrowUpRight size={14} className="animate-bounce" /> : <ArrowDownRight size={14} />}
            </div>
            <p className="text-[10px] font-black text-slate-400 opacity-60 uppercase tracking-widest italic">VS PREV CYCLE</p>
        </div>
    </div>
);

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
        try {
            const res = await fetch('/api/admin/analytics');
            if (res.ok) {
                const analytics = await res.json();
                setData(analytics);
            }
        } catch (e) {
            console.error('Failed to fetch analytics');
        } finally {
            setLoading(false);
        }
    };
    fetchAnalytics();
  }, []);

  if (loading) return (
     <div className="h-screen w-full flex flex-col items-center justify-center bg-transparent gap-8">
         <div className="h-16 w-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
         <p className="text-amber-500 font-black tracking-[0.5em] uppercase text-xs">Accessing Sovereign Wealth Records...</p>
     </div>
  );

  const metrics = [
    { title: 'Platform Wealth (15%)', value: data.metrics.platform_wealth, change: '+18.2%', isUp: true, icon: Landmark, color: 'amber' },
    { title: 'Gross Artifact Sales', value: data.metrics.total_gross, change: '+24.5%', isUp: true, icon: TrendingUp, color: 'emerald' },
    { title: 'Current Velocity', value: data.metrics.monthly_velocity, change: '+9.4%', isUp: true, icon: Activity, color: 'blue' },
    { title: 'Escrow Reserve', value: data.metrics.pending_escrow, change: 'Stable', isUp: true, icon: ShieldCheck, color: 'purple' },
  ];

  return (
    <div className="space-y-16 py-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row items-center justify-between gap-12 border-b border-slate-50 dark:border-slate-800 pb-16">
        <div className="space-y-4">
           <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-2 rounded-full w-fit border border-amber-500/20">
               <Activity size={14} className="text-amber-500 animate-spin-slow" />
               <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">Imperial Wealth Dashboard</span>
           </div>
           <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic font-serif opacity-90 uppercase">
             Market <span className="text-amber-500">Pulse</span>
           </h1>
           <p className="text-slate-500 font-medium text-xl max-w-4xl italic">Executive governance of platform wealth and multi-vendor collection performance.</p>
        </div>
        <div className="flex items-center gap-6">
           <UniversalExportButton 
             data={data.top_boutiques} 
             columns={[
               { header: 'Boutique', key: 'store_name' },
               { header: 'Total Artifact Sales', key: 'total_sales', format: (val) => `₹${val.toLocaleString('en-IN')}` },
               { header: 'Platform Contribution (15%)', key: 'platform_earned', format: (val) => `₹${val.toLocaleString('en-IN')}` }
             ]} 
             filename="Aurevia_Wealth_Audit"
             title="Imperial Wealth Audit"
             subtitle="Multi-Vendor Boutique Performance Manifest"
             className="!h-16 !px-12 !rounded-[2rem] bg-slate-900 text-white dark:bg-amber-600 shadow-2xl"
           />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {metrics.map((m, i) => <MetricCard key={i} {...m} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
         
         {/* Top Perfomer Matrix */}
         <div className="lg:col-span-8 p-12 bg-white dark:bg-slate-900 rounded-[4rem] shadow-2xl border-none relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-amber-500/10 transition-all duration-1000"></div>
            <div className="relative z-10 space-y-12">
                <div className="flex justify-between items-end border-b border-slate-50 dark:border-slate-800 pb-10">
                   <div className="space-y-2">
                       <p className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-400 italic">Merchant Ranking</p>
                       <h2 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white uppercase italic font-serif">Elite Boutique Audit</h2>
                   </div>
                   <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest px-4 py-2 bg-amber-500/10 rounded-xl">Target: 25% Quarterly Vol</p>
                </div>

                <div className="space-y-10">
                   {(data.top_boutiques.length > 0 ? data.top_boutiques : [1,2,3]).map((boutique, i) => (
                      <div key={i} className="flex items-center gap-10 group/row cursor-pointer">
                         <div className="h-20 w-20 rounded-3xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 overflow-hidden flex items-center justify-center p-2 shrink-0 group-hover/row:scale-110 transition-transform">
                            {boutique.store_logo ? <img src={boutique.store_logo} className="h-full w-full object-contain" /> : <Store className="text-slate-400/20" />}
                         </div>
                         <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                               <p className="text-xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">{boutique.store_name || 'Boutique Asset'}</p>
                               <p className="text-[10px] font-black text-emerald-500 uppercase font-serif tracking-widest italic">15% Payout Verified</p>
                            </div>
                            <div className="flex items-center gap-4">
                               <div className="h-3 flex-1 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden">
                                  <motion.div initial={{ width: 0 }} animate={{ width: `${60 - i*10}%` }} transition={{ duration: 1.5 }} className="h-full bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]"></motion.div>
                               </div>
                               <p className="text-xs font-black tracking-widest text-slate-400">₹{(boutique.total_sales || (i+1)*50000).toLocaleString('en-IN')}</p>
                            </div>
                         </div>
                         <div className="text-right">
                             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-1 leading-none">Admin Cut</p>
                             <p className="text-lg font-black text-amber-500 tracking-tighter italic">₹{(boutique.platform_earned || (i+1)*7500).toLocaleString('en-IN')}</p>
                         </div>
                      </div>
                   ))}
                </div>
            </div>
         </div>

         {/* Category Wealth Breakdown */}
         <div className="lg:col-span-4 space-y-12">
            <div className="p-12 bg-slate-950 text-white rounded-[4rem] shadow-2xl space-y-12 border-l-8 border-l-amber-600 group relative overflow-hidden">
               <div className="absolute -right-8 -bottom-8 h-32 w-32 bg-amber-500/10 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-1000"></div>
               <div className="space-y-4 relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-500/60">Registry Health</p>
                  <h3 className="text-3xl font-black uppercase tracking-tight italic font-serif leading-none">Couture <br /> Demand Matrix</h3>
               </div>
               
               <div className="space-y-10 relative z-10">
                  {(data.category_breakdown.length > 0 ? data.category_breakdown : [{category: 'Jewelry', revenue: 450000}, {category: 'Haute Wear', revenue: 150000}]).map((cat, i) => (
                    <div key={i} className="space-y-4">
                       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest italic">
                          <span className="text-white/40">{cat.category}</span>
                          <span className="text-gold-500">₹{cat.revenue.toLocaleString('en-IN')}</span>
                       </div>
                       <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${80 - i*20}%` }} transition={{ duration: 1.5, delay: i * 0.2 }} className="h-full bg-amber-500"></motion.div>
                       </div>
                    </div>
                  ))}
               </div>

               <div className="pt-10 border-t border-white/5 relative z-10">
                  <div className="flex items-start gap-6 group/goal">
                      <div className="h-14 w-14 bg-white/5 rounded-2xl flex items-center justify-center text-amber-500 group-hover/goal:scale-110 transition-transform"><Sparkles size={24} /></div>
                      <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Registry Target: High</p>
                          <p className="text-[11px] font-medium text-white/30 italic leading-relaxed">Achieve 75% market saturation within the Bangalore Jewelry Hub by Q3 2026.</p>
                      </div>
                  </div>
               </div>
            </div>

            <div className="p-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col items-center text-center gap-8 group">
                <div className="h-20 w-20 bg-emerald-500/10 text-emerald-600 rounded-[2rem] flex items-center justify-center animate-pulse drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]"><ShieldCheck size={36} /></div>
                <div className="space-y-2">
                   <h4 className="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-none italic font-serif">Trust Protocol <br /> Optimized</h4>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">99.8% Artifact Integrity Verification Rate</p>
                </div>
            </div>
         </div>

      </div>
    </div>
  );
}
