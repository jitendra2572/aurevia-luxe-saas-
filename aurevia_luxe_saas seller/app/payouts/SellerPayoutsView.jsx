"use client";
import React, { useEffect, useState } from 'react';
import { IndianRupee, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, Loader2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function SellerPayoutsView() {
  const [data, setData] = useState({
    balance: { current_balance: 0, total_earned: 0, total_withdrawn: 0 },
    payouts: [],
    totalSalesCount: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/earnings');
      const d = await res.json();
      setData(d);
    } catch (error) {
       console.error('Error fetching earnings');
       toast.error('Financial data sync failed');
    } finally {
       setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (!withdrawalAmount || parseFloat(withdrawalAmount) <= 0) return;
    if (parseFloat(withdrawalAmount) > (data?.balance?.current_balance || 0)) {
       toast.error('Insufficient Capital Balance');
       return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/earnings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parseFloat(withdrawalAmount) })
      });
      if (res.ok) {
        toast.success('Capital Deployment Request Sent Successfully');
        setWithdrawalAmount('');
        fetchData();
      } else {
        const err = await res.json();
        toast.error(err.error || 'Liquidity request failed');
      }
    } catch (error) {
       toast.error('Internal Treasury Error');
    } finally {
       setSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 py-10 animate-in">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 bg-white dark:bg-black p-12 rounded-[4rem] border border-slate-100 dark:border-slate-900 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-bl-[10rem] pointer-events-none" />
        <div className="space-y-6 relative z-10">
          <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-2 rounded-2xl w-fit border border-amber-500/20">
             <IndianRupee className="text-amber-500" size={18} />
             <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em]">Capital Portfolio</span>
          </div>
          <h1 className="text-8xl font-black tracking-tighter text-slate-900 dark:text-white leading-[0.8] uppercase">
             Revenue & <br/><span className="text-amber-500 italic font-serif normal-case">Capital</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg max-w-xl leading-relaxed">
            Monitor your boutique's liquid assets, audit cleared revenue, and initiate high-value distributions.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/40 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 lg:w-[480px] relative overflow-hidden group shadow-inner">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4 opacity-60">Liquid Capital Available</p>
           <h2 className="text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-10 flex items-center gap-2">
             <span className="text-4xl text-amber-500">₹</span>{parseFloat(data?.balance?.current_balance || 0).toLocaleString('en-IN')}
           </h2>
           <form onSubmit={handleWithdraw}>
              <div className="space-y-5">
                 <div className="relative group/input">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300 group-focus-within/input:text-amber-500 transition-colors">₹</span>
                    <input 
                       type="number" 
                       placeholder="Allocation Amount..."
                       className="w-full bg-white dark:bg-black py-7 pl-14 pr-7 rounded-[2rem] border border-slate-100 dark:border-slate-900 text-2xl font-black tracking-tight outline-none focus:ring-4 ring-amber-500/10 transition-all placeholder:text-slate-300 shadow-sm"
                       value={withdrawalAmount}
                       onChange={(e) => setWithdrawalAmount(e.target.value)}
                    />
                 </div>
                 <button 
                    disabled={submitting || !withdrawalAmount}
                    className="w-full bg-slate-900 dark:bg-amber-600 text-white py-7 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale disabled:scale-100 shadow-amber-500/10 border border-slate-950 dark:border-amber-700"
                 >
                    {submitting ? 'Authenticating Allocation...' : 'Initiate Distribution'}
                 </button>
              </div>
           </form>
           <p className="text-[8px] text-slate-400 font-black uppercase tracking-[0.5em] text-center mt-8 opacity-40">Aurevia Luxe Secure Settlement Protocol v4.0</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <div className="bg-white dark:bg-black/40 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-900 shadow-2xl group hover:border-amber-500/30 transition-all">
            <div className="flex justify-between items-center mb-8">
               <div className="p-5 bg-amber-500/10 rounded-2xl border border-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all shadow-xl shadow-amber-500/10">
                  <IndianRupee size={28} />
               </div>
               <span className="text-emerald-500 text-[9px] font-black tracking-[0.3em] bg-emerald-500/10 px-4 py-1.5 rounded-full uppercase border border-emerald-500/20 leading-none">Lifetime</span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 opacity-60">Gross Earnings (Net)</p>
            <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
               ₹{parseFloat(data?.balance?.total_earned || 0).toLocaleString('en-IN')}
            </h4>
         </div>

         <div className="bg-white dark:bg-black/40 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-900 shadow-2xl group">
            <div className="flex justify-between items-center mb-8">
               <div className="p-5 bg-emerald-500/10 rounded-2xl text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-xl shadow-emerald-500/10">
                  <ArrowUpRight size={28} />
               </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 opacity-60">Total Distrubutions</p>
            <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
               ₹{parseFloat(data?.balance?.total_withdrawn || 0).toLocaleString('en-IN')}
            </h4>
         </div>

         <div className="bg-white dark:bg-black/40 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-900 shadow-2xl group">
            <div className="flex justify-between items-center mb-8">
               <div className="p-5 bg-blue-500/10 rounded-2xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all shadow-xl shadow-blue-500/10">
                  <CheckCircle size={28} />
               </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 opacity-60">Successful Events</p>
            <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
               {data?.totalSalesCount || 0}
            </h4>
         </div>

         <div className="bg-white dark:bg-black/40 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-900 shadow-2xl group">
            <div className="flex justify-between items-center mb-8">
               <div className="p-5 bg-purple-500/10 rounded-2xl text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all shadow-xl shadow-purple-500/10">
                  <ArrowDownLeft size={28} />
               </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 opacity-60">Gross Valuation</p>
            <h4 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
               ₹{(data?.totalRevenue || 0).toLocaleString('en-IN')}
            </h4>
         </div>
      </div>

      <div className="bg-white dark:bg-black/40 rounded-[3.5rem] shadow-2xl border border-slate-100 dark:border-slate-900 overflow-hidden border-b-8 border-b-slate-100 dark:border-b-amber-500/10 backdrop-blur-xl">
         <div className="p-12 border-b border-slate-100 dark:border-slate-900 flex justify-between items-center">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-4 uppercase tracking-tighter">
               <Clock className="text-amber-500" /> Settlement Archive
            </h3>
            <button onClick={fetchData} className="w-14 h-14 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-slate-400 transition-all hover:scale-105 active:scale-95 shadow-lg border border-slate-100 dark:border-slate-800">
               <RefreshCw size={24} className={loading ? "animate-spin" : ""} />
            </button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
                     <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Public Archive ID</th>
                     <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Valuation (INR)</th>
                     <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Audit Status</th>
                     <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 text-right">Settlement Date</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                  {loading ? (
                    <tr><td colSpan="4" className="text-center py-24"><Loader2 className="animate-spin h-14 w-14 text-amber-500 mx-auto" /><p className="mt-6 text-[10px] font-black tracking-[0.5em] text-slate-400 uppercase">Synchronizing Ledger...</p></td></tr>
                  ) : data.payouts.length === 0 ? (
                    <tr><td colSpan="4" className="text-center py-24 text-slate-400 font-black text-xl uppercase tracking-[0.3em]">No historical transactions detected.</td></tr>
                  ) : (
                    data.payouts.map((p) => (
                      <tr key={p.id} className="group hover:bg-amber-500/5 transition-all">
                         <td className="px-12 py-8 text-xs font-black text-amber-600 uppercase tracking-widest">{p.public_order_id || `#PAY-${p.id}`}</td>
                         <td className="px-12 py-8">
                            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter italic">₹</span>
                            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{parseFloat(p.amount).toLocaleString('en-IN')}</span>
                         </td>
                         <td className="px-12 py-8">
                            <div className={cn(
                               "inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-black border shadow-md",
                               p.status === 'paid' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                               p.status === 'rejected' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                               "bg-amber-500/10 text-amber-500 border-amber-500/20"
                            )}>
                               {p.status === 'paid' ? <CheckCircle size={14} /> : <Clock size={14} />}
                               {p.status}
                            </div>
                         </td>
                         <td className="px-12 py-8 text-right text-xs text-slate-400 font-black tracking-widest uppercase">
                            {new Date(p.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                         </td>
                      </tr>
                    ))
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
